import { BARE_TREE_BRANCHES } from "@/components/art/bare-tree-branches";

type BareTreeProps = {
  className?: string;
};

/** The leafless tree drawn behind the game tray and beside page content. Desktop decoration. */
export function BareTree({ className }: BareTreeProps) {
  return (
    <svg viewBox="0 0 260 344" aria-hidden focusable="false" className={className}>
      <g fill="none" strokeLinecap="round" className="stroke-bone">
        {BARE_TREE_BRANCHES.map(([path, width]) => (
          <path key={path} d={path} strokeWidth={width} />
        ))}
      </g>
    </svg>
  );
}
