import { Avatar } from "@/components/ui/avatar";
import { Chip } from "@/components/ui/chip";

type LobbyPlayerRowProps =
  | { name: string; isYou: boolean; waiting?: false }
  | { waiting: true; name?: never; isYou?: never };

/** One line in the lobby's player list; an empty seat shows "Waiting for a player...". */
export function LobbyPlayerRow(props: LobbyPlayerRowProps) {
  return (
    <li className="flex min-h-[60px] items-center gap-3.5 border-b border-line">
      {props.waiting ? (
        <>
          <span
            aria-hidden
            className="size-[34px] shrink-0 border-[1.5px] border-dashed border-line md:size-10"
          />
          <span className="text-[19px] text-bone-2 italic">Waiting for a player...</span>
        </>
      ) : (
        <>
          <Avatar name={props.name} filled={props.isYou} />
          <span className="min-w-0 flex-1 truncate text-[19px]">{props.name}</span>
          {props.isYou ? <Chip variant="outline">You</Chip> : null}
        </>
      )}
    </li>
  );
}
