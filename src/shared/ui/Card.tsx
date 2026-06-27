import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function Card({
  children
}: Props) {
  return (
    <div
      className="
      rounded-3xl
      bg-white
      p-5
      shadow-sm
      "
    >
      {children}
    </div>
  );
}