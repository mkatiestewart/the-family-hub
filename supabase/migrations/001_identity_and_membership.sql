
-- ============================================================
-- THE FAMILY HUB
-- Migration 001: Identity and Membership
-- ============================================================

-- ------------------------------------------------------------
-- 1. PROFILES
-- One profile per authenticated user.
-- ------------------------------------------------------------

create table public.profiles (
  id uuid primary key
    references auth.users(id) on delete cascade,

  display_name text not null,
  username text,
  avatar_url text,
  bio text,
  birthday date,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint profiles_display_name_not_empty
    check (length(trim(display_name)) > 0),

  constraint profiles_username_format
    check (
      username is null
      or username ~ '^[a-zA-Z0-9_]{3,30}$'
    )
);

create unique index profiles_username_unique
  on public.profiles (lower(username))
  where username is not null;


-- ------------------------------------------------------------
-- 2. MEMBERSHIPS
-- Controls access and permissions.
-- ------------------------------------------------------------

create table public.memberships (
  user_id uuid primary key
    references auth.users(id) on delete cascade,

  role text not null default 'member',
  status text not null default 'invited',

  joined_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint memberships_role_valid
    check (
      role in ('member', 'moderator', 'admin', 'super_admin')
    ),

  constraint memberships_status_valid
    check (
      status in ('invited', 'active', 'suspended')
    )
);


-- ------------------------------------------------------------
-- 3. MEMBERSHIP REQUESTS
-- Tracks access requests and invitations.
-- ------------------------------------------------------------

create table public.membership_requests (
  id uuid primary key default gen_random_uuid(),

  full_name text not null,
  email text not null,
  relationship_to_family text not null,
  message text,

  status text not null default 'pending',

  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,

  invited_at timestamptz,
  account_user_id uuid unique
    references auth.users(id) on delete set null,
  accepted_at timestamptz,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint membership_requests_name_not_empty
    check (length(trim(full_name)) > 0),

  constraint membership_requests_email_normalized
    check (
      email = lower(trim(email))
      and length(email) <= 320
      and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
    ),

  constraint membership_requests_relationship_not_empty
    check (length(trim(relationship_to_family)) > 0),

  constraint membership_requests_status_valid
    check (
      status in (
        'pending',
        'approved',
        'rejected',
        'invited',
        'account_created',
        'accepted'
      )
    )
);

create unique index membership_requests_active_email_unique
  on public.membership_requests (lower(email))
  where status in (
    'pending',
    'approved',
    'invited',
    'account_created'
  );

create index membership_requests_status_idx
  on public.membership_requests (status);


-- ------------------------------------------------------------
-- 4. UPDATED_AT TRIGGER
-- Automatically updates timestamps when records change.
-- ------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.set_updated_at();

create trigger memberships_updated_at
  before update on public.memberships
  for each row
  execute function public.set_updated_at();

create trigger membership_requests_updated_at
  before update on public.membership_requests
  for each row
  execute function public.set_updated_at();


-- ------------------------------------------------------------
-- 5. ACCESS HELPER FUNCTIONS
-- Used by Row Level Security policies.
-- ------------------------------------------------------------

create or replace function public.is_active_member()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.memberships
    where user_id = (select auth.uid())
      and status = 'active'
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.memberships
    where user_id = (select auth.uid())
      and status = 'active'
      and role in ('admin', 'super_admin')
  );
$$;

revoke all on function public.is_active_member()
  from public, anon;

revoke all on function public.is_admin()
  from public, anon;

grant execute on function public.is_active_member()
  to authenticated;

grant execute on function public.is_admin()
  to authenticated;


-- ------------------------------------------------------------
-- 6. AUTHENTICATION USER CREATION
-- An invited account receives an invited membership.
-- It does NOT receive community access yet.
-- ------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  matching_request public.membership_requests%rowtype;
begin

  select *
  into matching_request
  from public.membership_requests
  where lower(email) = lower(new.email)
    and status = 'invited'
    and account_user_id is null
  order by created_at desc
  limit 1
  for update;

  if not found then
    raise exception
      'No valid family invitation exists for this account.';
  end if;

  insert into public.profiles (
    id,
    display_name
  )
  values (
    new.id,
    matching_request.full_name
  );

  insert into public.memberships (
    user_id,
    role,
    status,
    joined_at
  )
  values (
    new.id,
    'member',
    'invited',
    null
  );

  update public.membership_requests
  set
    status = 'account_created',
    account_user_id = new.id,
    updated_at = now()
  where id = matching_request.id;

  return new;
end;
$$;

revoke all on function public.handle_new_user()
  from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();


-- ------------------------------------------------------------
-- 7. INVITATION ACCEPTANCE
-- A verified invited user can activate their own membership.
-- ------------------------------------------------------------

create or replace function public.accept_family_invitation()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid;
  current_email text;
  email_verified_at timestamptz;
  matching_request_id uuid;
begin

  current_user_id := (select auth.uid());

  if current_user_id is null then
    raise exception 'Authentication is required.';
  end if;

  select email, email_confirmed_at
  into current_email, email_verified_at
  from auth.users
  where id = current_user_id;

  if not found or email_verified_at is null then
    raise exception 'Email verification is required.';
  end if;

  select id
  into matching_request_id
  from public.membership_requests
  where account_user_id = current_user_id
    and lower(email) = lower(current_email)
    and status = 'account_created'
  for update;

  if not found then
    raise exception 'No pending family invitation was found.';
  end if;

  update public.memberships
  set
    status = 'active',
    joined_at = now()
  where user_id = current_user_id
    and status = 'invited';

  if not found then
    raise exception 'No invited membership was found.';
  end if;

  update public.membership_requests
  set
    status = 'accepted',
    accepted_at = now(),
    updated_at = now()
  where id = matching_request_id;

end;
$$;

revoke all on function public.accept_family_invitation()
  from public, anon;

grant execute on function public.accept_family_invitation()
  to authenticated;


-- ------------------------------------------------------------
-- 8. ROW LEVEL SECURITY
-- ------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.memberships enable row level security;
alter table public.membership_requests enable row level security;


-- PROFILES

create policy "Members can view profiles"
  on public.profiles
  for select
  to authenticated
  using (
    id = (select auth.uid())
    or (select public.is_active_member())
  );

create policy "Users can update their own profile"
  on public.profiles
  for update
  to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

revoke all on public.profiles from anon, authenticated;

grant select on public.profiles to authenticated;

grant update (
  display_name,
  username,
  avatar_url,
  bio,
  birthday
)
on public.profiles to authenticated;


-- MEMBERSHIPS

create policy "Users can view their own membership"
  on public.memberships
  for select
  to authenticated
  using (
    user_id = (select auth.uid())
    or (select public.is_admin())
  );

revoke all on public.memberships from anon, authenticated;

grant select on public.memberships to authenticated;


-- MEMBERSHIP REQUESTS

create policy "Anyone can submit a membership request"
  on public.membership_requests
  for insert
  to anon, authenticated
  with check (
    status = 'pending'
    and reviewed_by is null
    and reviewed_at is null
    and invited_at is null
    and account_user_id is null
    and accepted_at is null
  );

create policy "Administrators can view membership requests"
  on public.membership_requests
  for select
  to authenticated
  using ((select public.is_admin()));

revoke all on public.membership_requests from anon, authenticated;

grant insert (
  full_name,
  email,
  relationship_to_family,
  message
)
on public.membership_requests to anon, authenticated;

grant select on public.membership_requests to authenticated;


-- ============================================================
-- END MIGRATION 001
-- ============================================================
