
import { posts } from "@/lib/demo-data";
import PostCard from "@/components/feed/PostCard";

export default function ActivityFeed() {
  return (
    <section>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Family activity</h2>
        <span className="text-xs text-[#8C8178]">Recent updates</span>
      </div>

      <div className="space-y-5">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
