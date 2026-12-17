
import Avatar from "@/components/ui/Avatar";
import { navigation } from "@/lib/demo-data";

export default function Sidebar() {
  return (
    <aside className="hidden w-[250px] shrink-0 flex-col border-r border-[#E8DED2] bg-[#FBF9F5] px-6 py-8 lg:flex">
      <div className="mb-12">
        <div className="mb-2 text-2xl font-semibold tracking-tight text-[#754C3A]">
          The Family Hub
        </div>
        <p className="text-xs tracking-wide text-[#8C8178]">
          OUR FAMILY. OUR STORIES. OUR HOME.
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A3978C]">
          Main Menu
        </p>

        {navigation.map((item) => (
          <a
            key={item.label}
            href="#"
            aria-current={item.active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors ${
              item.active
                ? "bg-[#E9DCCB] font-semibold text-[#754C3A]"
                : "text-[#756A61] hover:bg-[#F2ECE3]"
            }`}
          >
            <span className="w-5 text-center text-lg">
              {item.symbol}
            </span>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="border-t border-[#E8DED2] pt-6">
        <div className="flex items-center gap-3">
          <Avatar initials="MK" color="bg-[#DCE4D8]" />
          <div>
            <p className="text-sm font-semibold">My Profile</p>
            <p className="text-xs text-[#8C8178]">Family member</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
