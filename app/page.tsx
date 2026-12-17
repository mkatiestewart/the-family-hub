
import Sidebar from "@/components/layout/Sidebar";
import RightSidebar from "@/components/layout/RightSidebar";
import CreatePost from "@/components/feed/CreatePost";
import ActivityFeed from "@/components/feed/ActivityFeed";
import Avatar from "@/components/ui/Avatar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F4ED] text-[#3F352F]">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">

        <Sidebar />

        <section className="min-w-0 flex-1 px-5 py-7 sm:px-8 lg:px-10">

          <header className="mb-9 flex items-center justify-between">
            <div>
              <p className="mb-1 text-sm text-[#8C8178]">
                Sunday, December 13
              </p>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Welcome home. <span className="text-[#C58B70]">♡</span>
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Notifications"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8DED2] bg-white text-lg text-[#754C3A]"
              >
                ♧
              </button>

              <div className="lg:hidden">
                <Avatar initials="MK" color="bg-[#DCE4D8]" />
              </div>
            </div>
          </header>

          <div className="mb-8 rounded-2xl bg-[#754C3A] p-6 text-white shadow-sm sm:p-8">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#E9DCCB]">
              A place to stay connected
            </p>

            <h2 className="mb-3 text-2xl font-semibold sm:text-3xl">
              Every family has a story.
            </h2>

            <p className="max-w-lg text-sm leading-6 text-[#F2E8DF]">
              This is where ours comes together. Share life's little moments,
              revisit old memories, and keep up with the people who matter most.
            </p>
          </div>

          <CreatePost />

          <ActivityFeed />

        </section>

        <RightSidebar />

      </div>
    </main>
  );
}

