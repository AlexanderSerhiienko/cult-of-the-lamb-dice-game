import { Button } from "@/components/ui/button";
import { DieInSun } from "@/features/game/components/die-in-sun";

type LeaderboardEmptyProps = {
  /** "Play a local match to appear here." */
  message: string;
  action: { label: string; href: string };
};

/** No games in this mode yet: an empty slot in the sun and a way to play one. */
export function LeaderboardEmpty({ message, action }: LeaderboardEmptyProps) {
  return (
    <div className="flex flex-col items-center gap-4 py-12 text-center md:py-14">
      <DieInSun value={null} />
      <h2 className="font-disp text-[32px] leading-none md:text-[40px]">No games yet</h2>
      <p className="text-[17px] text-bone-2 italic md:text-[19px]">{message}</p>
      <Button variant="primary" href={action.href}>
        {action.label}
      </Button>
    </div>
  );
}
