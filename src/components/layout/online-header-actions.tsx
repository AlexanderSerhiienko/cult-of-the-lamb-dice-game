import { Button } from "@/components/ui/button";

type OnlineHeaderActionsProps = {
  onLeaveMatch: () => void;
  isLeaving: boolean;
};

export function OnlineHeaderActions({ onLeaveMatch, isLeaving }: OnlineHeaderActionsProps) {
  return (
    <Button size="sm" onClick={onLeaveMatch} disabled={isLeaving}>
      {isLeaving ? "Leaving..." : "Leave match"}
    </Button>
  );
}
