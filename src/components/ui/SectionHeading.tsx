
import type { ReactNode } from "react";

type SectionHeadingProps = {
  children: ReactNode;
};

export default function SectionHeading({
  children,
}: SectionHeadingProps) {
  return (
    <h2 className="text-sm font-semibold tracking-wide text-[#51443B]">
      {children}
    </h2>
  );
}
