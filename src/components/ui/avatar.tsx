import { cx } from "@/lib/cx";

type AvatarProps = {
  name: string;
  /** Filled (bone) marks you, or the player whose turn it is in a local game. */
  filled?: boolean;
  size?: "sm" | "lg";
  className?: string;
};

const SIZE_CLASS = {
  sm: "size-[34px] border-[1.5px] text-[17px] md:size-10 md:border-2 md:text-xl",
  lg: "size-[34px] border-[1.5px] text-[17px] md:size-16 md:border-[3px] md:text-[30px]",
} as const;

const SHADOW_CLASS = {
  sm: "",
  lg: "md:shadow-offset-sm",
} as const;

/** A square badge with the first letter of a name. */
export function Avatar({ name, filled = false, size = "sm", className }: AvatarProps) {
  const initial = name.trim().charAt(0).toUpperCase() || "?";

  return (
    <span
      aria-hidden
      className={cx(
        "grid shrink-0 place-items-center border-bone font-disp leading-none",
        SIZE_CLASS[size],
        filled ? "bg-bone text-soot" : "bg-plate text-bone",
        filled && size === "lg" ? "md:shadow-offset-red" : SHADOW_CLASS[size],
        className,
      )}
    >
      {initial}
    </span>
  );
}
