import type { ReactNode } from "react";
import BottomNav from "./Navigation";

interface Props {
  children: ReactNode;
}

export default function Layout({
  children
}: Props) {
  return (
    <div className="mx-auto min-h-screen max-w-md">
      <main className="pb-28">
        {children}
      </main>

      <BottomNav />
    </div>
  );
}