import { Crow } from "@/components/art/crow";

/*
 * Quiet life behind every screen: warm candle light that flickers over the paper, and on desktop
 * a crow crossing the top of the page every half minute. Never interactive; stops with reduce motion
 * (the light then simply stays on).
 */
export function AmbientLife() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="animate-flicker absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_18%_12%,color-mix(in_srgb,var(--color-candle)_13%,transparent),transparent_70%),radial-gradient(ellipse_55%_50%_at_88%_92%,color-mix(in_srgb,var(--color-red)_9%,transparent),transparent_70%)]" />
      <div className="animate-crow absolute top-[9vh] left-0 hidden md:block">
        <Crow className="h-4 w-10 opacity-70" />
      </div>
    </div>
  );
}
