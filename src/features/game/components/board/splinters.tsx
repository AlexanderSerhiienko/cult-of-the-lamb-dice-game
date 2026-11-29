import type { CSSProperties } from "react";

/* Where each splinter flies (offset from the slot centre) and how far it turns. */
const SPLINTERS = [
  { dx: "-120%", dy: "-90%", spin: "-140deg" },
  { dx: "110%", dy: "-100%", spin: "160deg" },
  { dx: "-140%", dy: "40%", spin: "-90deg" },
  { dx: "130%", dy: "60%", spin: "120deg" },
  { dx: "-30%", dy: "-140%", spin: "200deg" },
  { dx: "40%", dy: "130%", spin: "-180deg" },
] as const;

/** Bone and red chips thrown out of a destroyed die. Decoration only. */
export function Splinters() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      {SPLINTERS.map((splinter, index) => (
        <span
          key={splinter.spin}
          className={
            index % 2
              ? "animate-splinter absolute top-1/2 left-1/2 size-[14%] bg-red"
              : "animate-splinter absolute top-1/2 left-1/2 size-[11%] bg-bone"
          }
          style={
            { "--dx": splinter.dx, "--dy": splinter.dy, "--spin": splinter.spin } as CSSProperties
          }
        />
      ))}
    </span>
  );
}
