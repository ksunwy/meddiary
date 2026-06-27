import type {
  TextareaHTMLAttributes,
} from "react";

export default function Textarea(
  props: TextareaHTMLAttributes<HTMLTextAreaElement>
) {
  return (
    <textarea
      {...props}
      className="
      min-h-32
      w-full
      rounded-2xl
      border
      border-zinc-200
      p-4
      outline-none
      focus:border-pink-400
      "
    />
  );
}