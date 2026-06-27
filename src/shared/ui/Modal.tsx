import type { ReactNode } from "react";

interface Props {
  open: boolean;

  onClose: () => void;

  children: ReactNode;
}

export default function Modal({
  open,
  onClose,
  children,
}: Props) {
  if (!open) return null;

  return (
    <div
      className="
      fixed inset-0 z-50
      flex items-end
      bg-black/30
      "
      onClick={onClose}
    >
      <div
        onClick={(e) =>
          e.stopPropagation()
        }
        className="
        w-full
        rounded-t-4xl
        bg-white
        p-6
        pb-20
        "
      >
        {children}
      </div>
    </div>
  );
}