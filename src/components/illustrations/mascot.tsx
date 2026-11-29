import { palette } from "./shared";

/** Shared face for Baran's adult driver mascot — editorial flat style */
export function MascotFace({
  cx,
  cy,
  scale = 1,
  smile = "soft",
}: {
  cx: number;
  cy: number;
  scale?: number;
  smile?: "soft" | "open" | "calm";
}) {
  const s = scale;
  const smilePath =
    smile === "open"
      ? `M${cx - 10 * s} ${cy + 10 * s}c${6 * s} ${8 * s} ${14 * s} ${8 * s} ${20 * s} 0`
      : smile === "calm"
        ? `M${cx - 8 * s} ${cy + 10 * s}c${5 * s} ${4 * s} ${11 * s} ${4 * s} ${16 * s} 0`
        : `M${cx - 9 * s} ${cy + 9 * s}c${5 * s} ${7 * s} ${13 * s} ${7 * s} ${18 * s} 0`;

  return (
    <g>
      <ellipse
        cx={cx}
        cy={cy}
        rx={36 * s}
        ry={40 * s}
        fill={palette.skin}
      />
      <ellipse
        cx={cx - 12 * s}
        cy={cy + 4 * s}
        rx={10 * s}
        ry={7 * s}
        fill={palette.skinShadow}
        opacity="0.35"
      />
      {/* Hair — short wavy adult cut */}
      <path
        d={`M${cx - 34 * s} ${cy - 8 * s}
          c${-2 * s} ${-34 * s} ${28 * s} ${-48 * s} ${48 * s} ${-36 * s}
          c${18 * s} ${-10 * s} ${36 * s} ${4 * s} ${30 * s} ${28 * s}
          c${-10 * s} ${-8 * s} ${-22 * s} ${-10 * s} ${-34 * s} ${-4 * s}
          c${-8 * s} ${8 * s} ${-18 * s} ${12 * s} ${-44 * s} ${12 * s}z`}
        fill={palette.hair}
      />
      <path
        d={`M${cx - 30 * s} ${cy - 18 * s}c${8 * s} ${-6 * s} ${18 * s} ${-4 * s} ${24 * s} ${2 * s}`}
        stroke={palette.dark}
        strokeWidth={2 * s}
        strokeLinecap="round"
        opacity="0.25"
      />
      {/* Eyes */}
      <ellipse cx={cx - 12 * s} cy={cy - 2 * s} rx={3.2 * s} ry={3.6 * s} fill={palette.dark} />
      <ellipse cx={cx + 12 * s} cy={cy - 2 * s} rx={3.2 * s} ry={3.6 * s} fill={palette.dark} />
      <circle cx={cx - 11 * s} cy={cy - 3.2 * s} r={1.1 * s} fill={palette.white} />
      <circle cx={cx + 13 * s} cy={cy - 3.2 * s} r={1.1 * s} fill={palette.white} />
      {/* Brows */}
      <path
        d={`M${cx - 18 * s} ${cy - 12 * s}c${4 * s} ${-3 * s} ${10 * s} ${-3 * s} ${14 * s} 0`}
        stroke={palette.hair}
        strokeWidth={2.4 * s}
        strokeLinecap="round"
      />
      <path
        d={`M${cx + 4 * s} ${cy - 12 * s}c${4 * s} ${-3 * s} ${10 * s} ${-3 * s} ${14 * s} 0`}
        stroke={palette.hair}
        strokeWidth={2.4 * s}
        strokeLinecap="round"
      />
      {/* Nose */}
      <path
        d={`M${cx} ${cy + 1 * s}c${2 * s} ${4 * s} ${4 * s} ${6 * s} ${1 * s} ${8 * s}`}
        stroke={palette.skinShadow}
        strokeWidth={2 * s}
        strokeLinecap="round"
      />
      {/* Smile */}
      <path
        d={smilePath}
        stroke={palette.dark}
        strokeWidth={2.6 * s}
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

export function MascotTorso({
  cx,
  cy,
  scale = 1,
  arm = "rest",
}: {
  cx: number;
  cy: number;
  scale?: number;
  arm?: "rest" | "wave" | "phone" | "wheel";
}) {
  const s = scale;
  return (
    <g>
      <path
        d={`M${cx - 42 * s} ${cy}
          c${8 * s} ${-28 * s} ${76 * s} ${-28 * s} ${84 * s} 0
          c${6 * s} ${36 * s} ${-10 * s} ${78 * s} ${-42 * s} ${82 * s}
          c${-36 * s} ${2 * s} ${-54 * s} ${-34 * s} ${-42 * s} ${-82 * s}z`}
        fill={palette.green}
      />
      <path
        d={`M${cx - 8 * s} ${cy + 8 * s}h${16 * s}`}
        stroke={palette.mint}
        strokeWidth={5 * s}
        strokeLinecap="round"
      />
      {arm === "wave" ? (
        <path
          d={`M${cx + 40 * s} ${cy + 18 * s}
            c${18 * s} ${-24 * s} ${34 * s} ${-20 * s} ${38 * s} ${-4 * s}
            c${4 * s} ${12 * s} ${-6 * s} ${18 * s} ${-14 * s} ${16 * s}`}
          fill={palette.skin}
          stroke={palette.dark}
          strokeWidth={2 * s}
        />
      ) : null}
      {arm === "phone" ? (
        <>
          <path
            d={`M${cx + 36 * s} ${cy + 10 * s}c${16 * s} ${-4 * s} ${28 * s} ${8 * s} ${30 * s} ${22 * s}`}
            stroke={palette.skin}
            strokeWidth={10 * s}
            strokeLinecap="round"
          />
          <rect
            x={cx + 48 * s}
            y={cy + 8 * s}
            width={22 * s}
            height={38 * s}
            rx={6 * s}
            fill={palette.dark}
          />
          <rect
            x={cx + 52 * s}
            y={cy + 14 * s}
            width={14 * s}
            height={22 * s}
            rx={3 * s}
            fill={palette.mint}
          />
        </>
      ) : null}
    </g>
  );
}
