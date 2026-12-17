
import Avatar from "@/components/ui/Avatar";
import SectionHeading from "@/components/ui/SectionHeading";
import { birthdays, events } from "@/lib/demo-data";

export default function RightSidebar() {
  return (
    <aside className="hidden w-[290px] shrink-0 border-l border-[#E8DED2] bg-[#FBF9F5] px-6 py-8 xl:block">
      <section className="mb-9">
        <div className="mb-5 flex items-center justify-between">
          <SectionHeading>Upcoming birthdays</SectionHeading>
          <span className="text-lg text-[#C58B70]">♡</span>
        </div>

        <div className="space-y-5">
          {birthdays.map((person) => (
            <div key={person.name} className="flex items-center gap-3">
              <Avatar
                initials={person.initials}
                color="bg-[#E9DCCB]"
                size="h-10 w-10"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{person.name}</p>
                <p className="mt-1 text-xs text-[#8C8178]">
                  {person.date}
                </p>
              </div>
            </div>
          ))}
        </div>

        <a
          href="#"
          className="mt-5 block text-xs font-semibold text-[#71816C]"
        >
          View family calendar →
        </a>
      </section>

      <div className="mb-8 border-t border-[#E8DED2]" />

      <section className="mb-9">
        <div className="mb-5 flex items-center justify-between">
          <SectionHeading>Coming together</SectionHeading>
          <span className="text-lg text-[#71816C]">▦</span>
        </div>

        <div className="space-y-5">
          {events.map((event) => (
            <div key={event.name} className="flex gap-3">
              <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-[#E9DCCB] text-[#754C3A]">
                <span className="text-[9px] font-semibold">
                  {event.date.split(" ")[0]}
                </span>
                <span className="text-sm font-bold">
                  {event.date.split(" ")[1]}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium leading-5">
                  {event.name}
                </p>
                <p className="mt-1 text-xs text-[#8C8178]">
                  {event.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mb-8 border-t border-[#E8DED2]" />

      <section className="rounded-xl bg-[#E8EDE5] p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#71816C]">
          A little reminder
        </p>
        <p className="text-sm leading-6 text-[#53624F]">
          The best memories are the ones we make together. Don't forget to
          share yours.
        </p>
        <p className="mt-3 text-right text-lg text-[#71816C]">♡</p>
      </section>
    </aside>
  );
}
