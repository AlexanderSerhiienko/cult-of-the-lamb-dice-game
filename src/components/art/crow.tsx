/** A small crow silhouette with flapping wings. Decoration. */
export function Crow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 20" aria-hidden focusable="false" className={className}>
      <g className="fill-bone">
        {/* Body and head. */}
        <ellipse cx="24" cy="12" rx="5" ry="2.6" />
        <circle cx="29.5" cy="10.6" r="1.8" />
        <path d="M31 10.4 L34 11 L31 11.6 Z" />
      </g>
      <g
        fill="none"
        strokeWidth={2.2}
        strokeLinecap="round"
        className="animate-wing stroke-bone [transform-box:fill-box]"
      >
        <path d="M22 11 Q14 3 4 6" />
        <path d="M26 11 Q33 2 44 5" />
      </g>
    </svg>
  );
}
