export type ModeView = {
  /** "vs Bot", "Local PvP", "Ranked 1v1", "Private room". */
  title: string;
  /** "Hard", "Bronze", the room code. */
  detail?: string;
};

/** The game mode: a bone plate on desktop, a plain line on phones. */
export function ModeLabel({ title, detail }: ModeView) {
  return (
    <div className="inline-flex h-[22px] items-center gap-[9px] text-[15px] leading-none tracking-[0.04em] whitespace-nowrap lg:h-10 lg:gap-3 lg:bg-bone lg:px-5 lg:font-disp lg:text-2xl lg:tracking-[0.06em] lg:text-soot">
      <span>{title}</span>
      {detail ? (
        <>
          <i aria-hidden className="size-1.5 shrink-0 rotate-45 bg-red lg:size-2" />
          <span>{detail}</span>
        </>
      ) : null}
    </div>
  );
}
