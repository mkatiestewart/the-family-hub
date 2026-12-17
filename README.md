# The Family Hub

**A private, invitation-based family community platform.**

The Family Hub is a full-stack web application designed to provide an organized, secure digital space for an extended family to connect, share information, and stay in touch.

The project is being developed with an emphasis on modular architecture, controlled membership, database security, and maintainable application design.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Backend / Database | Supabase, PostgreSQL |
| Authentication | Supabase Auth |
| Session Management | Supabase SSR |
| Development | Node.js, npm |
| Version Control | Git |

## Core Architecture

The application uses a modular Next.js architecture with Supabase providing authentication, database functionality, and server-side session management.

### Identity and Membership

The initial database architecture establishes:

- User profiles associated with authenticated accounts.
- Role-based membership permissions.
- Controlled membership statuses.
- Membership requests and invitation workflows.
- Email verification before invitation acceptance.
- Automatic timestamp management through database triggers.

### Database Security

The PostgreSQL schema incorporates:

- Row Level Security (RLS).
- Role-based authorization helpers.
- Explicit table and column permissions.
- Database constraints and validation.
- Controlled access to membership records.

## Development Status

**Current phase: Identity and Membership Foundation**

| Component | Status |
|---|---|
| Next.js application foundation | Implemented |
| Supabase client configuration | Implemented |
| Database identity schema | Implemented |
| Membership architecture | Implemented |
| Invitation workflow database logic | Implemented |
| Row Level Security policies | Implemented |
| Application authentication interface | In development |
| Administrative membership interface | Planned |
| Family community features | Planned |

## Local Development

### Prerequisites

- Node.js 22 or later
- npm
- A Supabase project

### Installation

```bash
git clone <repository-url>
cd the-family-hub
npm install
```

### Environment Configuration

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
```

Never commit environment files, private credentials, or service-role keys.

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
```

## Project Goals

The long-term goal is to build a secure, maintainable family platform with controlled access, user profiles, administrative tools, and shared community features.

This project serves as an ongoing exploration of full-stack application development, relational database architecture, authentication, authorization, and modern web technologies.

---

*The Family Hub is an independently developed personal software engineering project.*