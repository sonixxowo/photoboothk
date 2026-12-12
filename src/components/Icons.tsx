import type { CSSProperties } from "react";

/** A row of half circles, used as a scalloped paper edge. */
const BUMPS = (() => {
  let d = "";
  for (let x = 240; x > 0; x -= 20) d += ` A10 10 0 0 1 ${x - 20} 8`;
  return d;
})();
const SCALLOP_FILL = `M0 0 H240 V8${BUMPS} Z`;
const SCALLOP_EDGE = `M240 8${BUMPS}`;

export function ScallopEdge({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 240 18" preserveAspectRatio="none" aria-hidden="true">
      <path className="scallop-fill" d={SCALLOP_FILL} />
      <path className="scallop-edge" d={SCALLOP_EDGE} />
    </svg>
  );
}

type IconProps = { className?: string; style?: CSSProperties };

export function Heart({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 22" aria-hidden="true">
      <path
        d="M12 21C12 21 1 14.4 1 7.6 1 3.9 3.9 1 7.4 1c2 0 3.7 1 4.6 2.5C12.9 2 14.6 1 16.6 1 20.1 1 23 3.9 23 7.6 23 14.4 12 21 12 21Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Star({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 1.5c.6 4.7 2.3 6.4 7 7-4.7.6-6.4 2.3-7 7-.6-4.7-2.3-6.4-7-7 4.7-.6 6.4-2.3 7-7Z"
        fill="currentColor"
      />
    </svg>
  );
}
