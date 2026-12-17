
import Avatar from "@/components/ui/Avatar";

export default function CreatePost() {
  return (
    <div className="mb-7 rounded-2xl border border-[#E8DED2] bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <Avatar initials="MK" color="bg-[#DCE4D8]" />

        <div className="flex-1 rounded-xl bg-[#F8F4ED] px-4 py-3 text-sm text-[#A3978C]">
          Share something with your family...
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EAE2] pt-4">
        <div className="flex gap-4 text-xs text-[#8C8178]">
          <span>▧ Photo</span>
          <span>♡ Memory</span>
        </div>

        <button
          type="button"
          className="rounded-lg bg-[#71816C] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#5F705A]"
        >
          Create a post
        </button>
      </div>
    </div>
  );
}
