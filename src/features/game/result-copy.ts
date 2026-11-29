import type { MatchOutcome } from "@/features/game/components/result-art";

type ResultCopyParams = {
  /** Who won, from the point of view of the person at this device (Player 1 locally). */
  result: MatchOutcome;
  /** Scores from the point of view of the person at this device (Player 1 in a local game). */
  myScore: number;
  opponentScore: number;
  /** "the bot", "Thornwick", "Player 2". */
  opponentName: string;
  /** Local games name both players instead of saying "you". */
  local?: { myName: string };
};

export type ResultCopy = {
  outcome: MatchOutcome;
  title: string;
  summary: string;
};

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Title and one-line summary for the result dialog. */
export function getResultCopy({
  result,
  myScore,
  opponentScore,
  opponentName,
  local,
}: ResultCopyParams): ResultCopy {
  const margin = Math.abs(myScore - opponentScore);

  if (result === "draw") {
    return { outcome: "draw", title: "Draw", summary: `Both boards scored ${myScore}.` };
  }

  const iWon = result === "win";

  if (local) {
    const [winner, loser] = iWon ? [local.myName, opponentName] : [opponentName, local.myName];
    return {
      outcome: "win",
      title: `${winner} wins`,
      summary: `${winner} outscored ${loser} by ${margin}.`,
    };
  }

  return iWon
    ? { outcome: "win", title: "Victory", summary: `You outscored ${opponentName} by ${margin}.` }
    : {
        outcome: "loss",
        title: "Defeat",
        summary: `${capitalize(opponentName)} outscored you by ${margin}.`,
      };
}
