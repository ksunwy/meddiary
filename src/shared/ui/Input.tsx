import type {
  InputHTMLAttributes,
} from "react";

export default function Input(
  props: InputHTMLAttributes<HTMLInputElement>
) {
  return (
    <input
      {...props}
      className="
      h-12
      w-full
      rounded-2xl
      border
      border-zinc-200
      px-4
      outline-none
      focus:border-pink-400
      "
    />
  );
}