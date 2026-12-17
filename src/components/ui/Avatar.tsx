
type AvatarProps = {
  initials: string;
  color?: string;
  size?: string;
};

export default function Avatar({
  initials,
  color = "bg-[#E9DCCB]",
  size = "h-11 w-11",
}: AvatarProps) {
  return (
    <div
      className={`${size} ${color} flex shrink-0 items-center justify-center rounded-full text-sm font-semibold text-[#754C3A]`}
      aria-label={`Avatar for ${initials}`}
    >
      {initials}
    </div>
  );
}
