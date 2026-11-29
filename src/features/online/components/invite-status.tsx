import type { ReactNode } from "react";
import { Sunburst } from "@/components/art/sunburst";
import { Die } from "@/features/game/components/die";

type InviteStatusProps = {
  /** "invite" and "joining" show the die in the sun (spinning while joining); "problem" a burned die. */
  art: "invite" | "joining" | "problem";
  title: string;
  message: ReactNode;
  action?: ReactNode;
};

/*
 * The invite-link screen's single message. Desktop: a framed card. Phone: the message is
 * centred in the screen and the action sits at the bottom.
 */
export function InviteStatus({ art, title, message, action }: InviteStatusProps) {
  return (
    <div className="flex flex-1 flex-col items-center text-center md:w-[620px] md:flex-none md:border-2 md:border-bone md:bg-plate md:px-12 md:pt-[46px] md:pb-12 md:hatch-shadow">
      <div
        aria-live="polite"
        className="flex flex-1 flex-col items-center justify-center gap-4 md:gap-5"
      >
        <div aria-hidden className="grid h-[150px] place-items-center">
          {art === "problem" ? (
            <Die value={2} size="choice" tone="burned" />
          ) : (
            <span className="relative grid size-[150px] place-items-center">
              <Sunburst spinning={art === "joining"} />
              <span className="relative">
                <Die value={2} size="choice" />
              </span>
            </span>
          )}
        </div>
        <h2 className="font-disp text-[32px] leading-none md:text-[40px]">{title}</h2>
        <p className="text-[17px] leading-snug text-bone-2 italic md:text-[19px]">{message}</p>
      </div>
      {action ? (
        <div className="flex w-full flex-col pt-4 md:mt-5 md:w-auto md:pt-0">{action}</div>
      ) : null}
    </div>
  );
}
