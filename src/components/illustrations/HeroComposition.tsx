import { MascotFace } from "./mascot";
import { IlluFrame, palette, type IlluProps } from "./shared";

/**
 * Hero editorial composition — Calm sky atmosphere + Alan-like character storytelling.
 * Adult driver mascot at the wheel, winding road, soft landscape, cognitive cue.
 */
export function HeroComposition({ className, ...props }: IlluProps) {
  return (
    <IlluFrame
      title="Sakin bir sürücü maskotu direksiyon başında; güvenli yol ve zihin metaforu"
      className={className}
      viewBox="0 0 640 560"
      {...props}
    >
      {/* Soft horizon sky */}
      <defs>
        <linearGradient id="heroSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B9CFE8" />
          <stop offset="45%" stopColor={palette.sky} />
          <stop offset="100%" stopColor={palette.cream} />
        </linearGradient>
        <linearGradient id="heroHill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.mint} />
          <stop offset="100%" stopColor="#9DB8E6" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="640" height="560" rx="48" fill="url(#heroSky)" />

      {/* Distant hills — Calm landscape abstraction */}
      <path
        d="M0 320c80-50 160-70 250-40 70 24 120 10 190-30 60-34 120-28 200 10v140H0z"
        fill="url(#heroHill)"
        opacity="0.55"
      />
      <path
        d="M0 360c100-40 190-30 280 10 90 40 170 20 250-20 50-26 80-20 110 0v130H0z"
        fill={palette.green}
        opacity="0.18"
      />

      {/* Organic cloud forms */}
      <ellipse cx="120" cy="110" rx="70" ry="28" fill={palette.white} opacity="0.55" />
      <ellipse cx="160" cy="100" rx="40" ry="22" fill={palette.white} opacity="0.45" />
      <ellipse cx="520" cy="90" rx="60" ry="24" fill={palette.white} opacity="0.4" />

      {/* Winding road */}
      <path
        d="M70 520c40-80 90-120 160-130 90-12 140 40 210 50 70 10 120-20 160-70"
        stroke={palette.road}
        strokeWidth="54"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M70 520c40-80 90-120 160-130 90-12 140 40 210 50 70 10 120-20 160-70"
        stroke={palette.mint}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="18 16"
        fill="none"
        opacity="0.85"
      />

      {/* Vehicle cabin plate */}
      <g transform="translate(70 250)">
        <rect width="300" height="170" rx="44" fill={palette.dark} />
        <rect x="18" y="18" width="264" height="100" rx="28" fill="#16305F" />
        <path d="M48 78h200" stroke={palette.mint} strokeWidth="5" strokeLinecap="round" strokeDasharray="14 12" opacity="0.5" />
      </g>

      {/* Steering wheel */}
      <g transform="translate(150 230)">
        <circle cx="90" cy="90" r="78" fill={palette.white} stroke={palette.dark} strokeWidth="12" />
        <circle cx="90" cy="90" r="16" fill={palette.green} />
        <path
          d="M90 20v36M90 124v36M20 90h36M124 90h36"
          stroke={palette.dark}
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M48 52c18-22 66-22 84 0"
          stroke={palette.mint}
          strokeWidth="8"
          strokeLinecap="round"
        />
      </g>

      {/* Mascot driving */}
      <g transform="translate(350 160)">
        <MascotFace cx={70} cy={58} scale={1.15} smile="calm" />
        <path
          d="M28 110c16-26 90-28 112 4 8 36-18 78-56 84-42 2-70-34-56-88z"
          fill={palette.green}
        />
        <path d="M55 145c22-6 48-4 66 10" stroke={palette.mint} strokeWidth="7" strokeLinecap="round" />
        {/* Hands on wheel suggestion */}
        <ellipse cx="10" cy="168" rx="18" ry="14" fill={palette.skin} transform="rotate(-20 10 168)" />
        <ellipse cx="130" cy="170" rx="18" ry="14" fill={palette.skin} transform="rotate(18 130 170)" />
      </g>

      {/* Cognitive brain orb — editorial accent, not a badge card */}
      <g transform="translate(470 48)">
        <circle cx="64" cy="64" r="58" fill={palette.white} opacity="0.92" />
        <circle cx="64" cy="64" r="58" fill={palette.lavender} opacity="0.55" />
        <path
          d="M40 72c-12-10-10-32 8-38 6-16 28-20 38-4 12-10 32-2 32 14 14 4 16 24 2 32-2 18-22 28-38 18-10 10-28 4-42-22z"
          fill={palette.white}
          stroke={palette.dark}
          strokeWidth="3"
        />
        <path
          d="M52 64c10-14 28-16 42-8M62 78c14-6 28-4 40 8"
          stroke={palette.green}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>

      {/* Soft traffic cue — organic, not a floating SaaS chip */}
      <g transform="translate(48 60)">
        <circle cx="40" cy="40" r="36" fill={palette.peach} opacity="0.9" />
        <path d="M40 22v24M40 54v6" stroke={palette.dark} strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Leaf / nature detail — Calm natural motif */}
      <path
        d="M560 420c-20-40-60-50-80-30 30 8 50 28 52 58 22-6 36-14 28-28z"
        fill={palette.green}
        opacity="0.45"
      />
      <path
        d="M500 450c18-8 36-6 48 8"
        stroke={palette.mint}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </IlluFrame>
  );
}
