import { cx } from "@/lib/cx";

type AvatarProps = {
  name: string;
  /** Shown instead of the name's first letter, e.g. "1" and "2" in a local game. */
  initial?: string;
  /** Filled (bone) marks you, or the player whose turn it is in a local game. */
  filled?: boolean;
  size?: "sm" | "lg";
  className?: string;
};

const SIZE_CLASS = {
  sm: "size-[34px] border-[1.5px] text-[17px] md:size-10 md:border-2 md:text-xl",
  /* Game player bar: grows with the side-by-side table layout (lg). */
  lg: "size-[34px] border-[1.5px] text-[17px] lg:size-16 lg:border-[3px] lg:text-[30px]",
} as const;

const SHADOW_CLASS = {
  sm: "",
  lg: "lg:shadow-offset-sm",
} as const;

/** A square badge with the first letter of a name. */
export function Avatar({ name, initial, filled = false, size = "sm", className }: AvatarProps) {
  const letter = initial ?? (name.trim().charAt(0).toUpperCase() || "?");

  return (
    <span
      aria-hidden
      className={cx(
        "grid shrink-0 place-items-center border-bone font-disp leading-none",
        SIZE_CLASS[size],
        filled ? "bg-bone text-soot" : "bg-plate text-bone",
        filled && size === "lg" ? "lg:shadow-offset-red" : SHADOW_CLASS[size],
        className,
      )}
    >
      {letter}
    </span>
  );
}
