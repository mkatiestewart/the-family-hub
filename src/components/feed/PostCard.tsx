
import type { FamilyPost } from "@/lib/demo-data";
import Avatar from "@/components/ui/Avatar";

type PostCardProps = {
  post: FamilyPost;
};

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="rounded-2xl border border-[#E8DED2] bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-start gap-3">
        <Avatar initials={post.initials} color={post.color} />

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{post.name}</p>
          <p className="mt-1 text-xs text-[#9A8F85]">
            {post.time} · {post.type}
          </p>
        </div>

        <button
          type="button"
          aria-label={`More options for ${post.name}'s post`}
          className="text-xl text-[#A3978C]"
        >
          ···
        </button>
      </div>

      <p className="text-sm leading-7 text-[#5F554D]">
        {post.message}
      </p>

      {post.photo && (
        <div className="mt-4 flex h-36 items-center justify-center rounded-xl bg-[#F2ECE3] text-sm text-[#9A8F85]">
          Photo preview
        </div>
      )}

      <div className="mt-5 flex items-center gap-6 border-t border-[#F0EAE2] pt-4 text-xs text-[#8C8178]">
        <span>♡ {post.likes} likes</span>
        <span>◯ {post.comments} comments</span>
      </div>
    </article>
  );
}
