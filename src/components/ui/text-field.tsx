import type { InputHTMLAttributes } from "react";

type TextFieldProps = {
  label: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "className">;

/** A labelled single-line input: italic label above a framed field. */
export function TextField({ label, ...inputProps }: TextFieldProps) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[15px] text-bone-2 italic">{label}</span>
      <input
        {...inputProps}
        className="h-[50px] border-[1.5px] border-line-calm bg-soot px-3.5 text-[19px] text-bone outline-none focus:border-red md:border-2 md:border-bone"
      />
    </label>
  );
}
