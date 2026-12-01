// Dragon.js: a dragon rises up, opens its jaws, and breathes fire at a sign.
// The fire burns a growing hole through a paper cover, revealing the total.
// All of the movement is done with CSS animations (see globals.css, "Dragon").
import { SharedDefs, Sign } from "./shared";

// Where the sign stands, and the spot on the sign the fire hits.
const SIGN_X = 108;
const SIGN_Y = 222;
const PANEL = { x: 120, y: 234, w: 252, h: 134 };
const TARGET = { x: 246, y: 301 };

// Where the dragon's mouth is. The fire travels from here to the target.
const MOUTH = { x: 169, y: 159 };
const FIRE_ANGLE = (Math.atan2(TARGET.y - MOUTH.y, TARGET.x - MOUTH.x) * 180) / Math.PI;

// Eight fireballs that stream out one after another (each starts a bit later).
const FLAMES = [0, 1, 2, 3, 4, 5, 6, 7];

export default function Dragon({ eachText, totalText, tipLabel }) {
  return (
    <div className="animal-stage">
      <svg
        viewBox="0 0 400 420"
        role="img"
        aria-label={`A dragon burns away paper to reveal: each person pays ${eachText}, total ${totalText}`}
      >
        <SharedDefs />
        <defs>
          <radialGradient id="dr-skin" cx="40%" cy="30%" r="80%">
            <stop offset="0" stopColor="#e2483b" />
            <stop offset="0.55" stopColor="#9e1f1a" />
            <stop offset="1" stopColor="#4a0b09" />
          </radialGradient>
          <linearGradient id="dr-wing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7a1712" />
            <stop offset="1" stopColor="#3b0806" />
          </linearGradient>
          <linearGradient id="dr-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1a0d0b" />
            <stop offset="1" stopColor="#5a2614" />
          </linearGradient>
          <radialGradient id="dr-eye" cx="40%" cy="40%" r="60%">
            <stop offset="0" stopColor="#fff3a0" />
            <stop offset="0.6" stopColor="#ffb300" />
            <stop offset="1" stopColor="#a34d00" />
          </radialGradient>
          {/* Fireball colors: white-hot center fading to see-through red */}
          <radialGradient id="dr-flame">
            <stop offset="0" stopColor="#fffbe0" />
            <stop offset="0.35" stopColor="#ffd23f" />
            <stop offset="0.7" stopColor="#ff6a00" stopOpacity="0.85" />
            <stop offset="1" stopColor="#c81d00" stopOpacity="0" />
          </radialGradient>

          {/* Makes the edge of the burn hole ragged instead of a perfect circle */}
          <filter id="dr-ragged" x="-30%" y="-30%" width="160%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="40" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="dr-ember" x="-30%" y="-30%" width="160%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="40" xChannelSelector="R" yChannelSelector="G" />
            <feGaussianBlur stdDeviation="2.5" />
          </filter>

          <clipPath id="dr-panel">
            <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx="6" />
          </clipPath>

          {/* White = paper still there. The black circle (the burn hole) grows. */}
          <mask id="dr-burn" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="420">
            <rect width="400" height="420" fill="white" />
            <circle className="dr-hole" cx={TARGET.x} cy={TARGET.y} r="170" fill="black" filter="url(#dr-ragged)" />
          </mask>
        </defs>

        {/* ---------- Background: a dark volcanic cave with glowing embers ---------- */}
        <rect width="400" height="420" fill="url(#dr-bg)" />
        <g filter="url(#an-blur)">
          <circle cx="330" cy="70" r="5" fill="#ff8a2a" opacity="0.6" />
          <circle cx="370" cy="150" r="3" fill="#ffb347" opacity="0.5" />
          <circle cx="250" cy="40" r="4" fill="#ff7a1a" opacity="0.5" />
          <ellipse cx="300" cy="420" rx="160" ry="60" fill="#ff5a1a" opacity="0.25" />
        </g>

        {/* ---------- The sign, standing on posts ---------- */}
        <Sign x={SIGN_X} y={SIGN_Y} eachText={eachText} totalText={totalText} tipLabel={tipLabel} posts />

        {/* Old paper covering the sign, with a wax seal. It burns away. */}
        <g clipPath="url(#dr-panel)">
          <g mask="url(#dr-burn)">
            <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} fill="#e6d2a0" filter="url(#an-fur)" />
            <circle cx={TARGET.x} cy={TARGET.y} r="16" fill="#a3121b" />
            <circle cx={TARGET.x} cy={TARGET.y} r="10" fill="none" stroke="#6e0b11" strokeWidth="2" />
          </g>
          {/* The glowing orange edge of the burn */}
          <circle
            className="dr-hole dr-glow"
            cx={TARGET.x}
            cy={TARGET.y}
            r="170"
            fill="none"
            stroke="#ff7b00"
            strokeWidth="10"
            filter="url(#dr-ember)"
          />
        </g>

        {/* ---------- The dragon (rises up from the bottom-left) ---------- */}
        <g className="an-rise">
          {/* Wing behind the neck */}
          <path
            d="M 70 300 L 0 90 L 30 120 L 45 60 L 75 140 L 105 85 L 110 190 Z"
            fill="url(#dr-wing)"
            stroke="#2a0504"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          <g filter="url(#an-bumps)">
            {/* Neck */}
            <path d="M 62 98 C 20 160, 10 260, 0 420 L 115 420 C 100 300, 110 210, 140 150 Z" fill="url(#dr-skin)" />
          </g>
          {/* Lighter belly plates down the front of the neck */}
          <g stroke="#e9a15a" strokeWidth="5" strokeLinecap="round" opacity="0.8">
            <path d="M 128 175 l -18 -2" />
            <path d="M 120 205 l -20 -1" />
            <path d="M 113 235 l -21 0" />
            <path d="M 108 265 l -22 1" />
            <path d="M 105 295 l -22 2" />
            <path d="M 103 325 l -22 2" />
          </g>
          {/* Spikes down the back of the neck */}
          <path d="M 55 110 l -16 4 l 10 10 l -16 6 l 12 10 l -16 8 l 12 10 l -16 8 l 12 10" fill="none" stroke="#3b0806" strokeWidth="5" strokeLinejoin="round" />

          {/* ---- Head (tilted to face the sign) ---- */}
          <g transform="translate(110 120) rotate(25)">
            {/* Horns */}
            <path d="M -30 -40 Q -60 -85 -100 -82 Q -68 -66 -44 -28 Z" fill="#cfc4a6" stroke="#6b6250" strokeWidth="1.5" />
            <path d="M -45 -30 Q -82 -60 -112 -50 Q -80 -46 -55 -18 Z" fill="#b3a88a" stroke="#6b6250" strokeWidth="1.5" />

            {/* Inside of the mouth (seen when the jaw opens), glowing during fire */}
            <path d="M -30 4 L 72 4 L 56 32 Z" fill="#4a0a08" />
            <path className="dr-mouth-glow" d="M -10 8 L 60 8 L 48 24 Z" fill="#ffb300" />

            {/* Lower jaw (swings open) */}
            <g filter="url(#an-bumps)">
              <path className="dr-jaw" d="M -42 8 L 62 8 C 68 10, 66 20, 58 22 L -20 26 C -38 26, -46 16, -42 8 Z" fill="url(#dr-skin)" />
            </g>

            {/* Upper head and snout */}
            <g filter="url(#an-bumps)">
              <path
                d="M -58 -8 C -60 -46, -12 -52, 20 -34 L 74 -12 C 84 -6, 82 4, 72 7 L -12 11 C -42 14, -58 10, -58 -8 Z"
                fill="url(#dr-skin)"
              />
            </g>
            {/* Teeth along the upper jaw */}
            <g fill="#fffbea">
              <path d="M 18 8 l 4 8 l 4 -8 Z" />
              <path d="M 32 7 l 4 9 l 4 -9 Z" />
              <path d="M 46 6 l 4 8 l 4 -8 Z" />
              <path d="M 60 5 l 3 7 l 3 -7 Z" />
            </g>
            {/* Brow ridge, eye with slit pupil, nostril */}
            <path d="M -18 -38 Q 4 -44 18 -32" stroke="#3b0806" strokeWidth="5" fill="none" strokeLinecap="round" />
            <ellipse cx="0" cy="-26" rx="10" ry="7" fill="url(#dr-eye)" />
            <ellipse cx="1" cy="-26" rx="2" ry="6" fill="#140200" />
            <circle cx="-3" cy="-29" r="2" fill="#fff" opacity="0.85" />
            <ellipse cx="66" cy="-5" rx="4" ry="2.5" fill="#2a0504" />
          </g>

          {/* Smoke puffs from the nostril before the fire */}
          <g fill="#9a9a9a">
            <circle className="dr-smoke" cx="172" cy="140" r="6" />
            <circle className="dr-smoke dr-smoke-2" cx="172" cy="140" r="5" />
            <circle className="dr-smoke dr-smoke-3" cx="172" cy="140" r="7" />
          </g>
        </g>

        {/* ---------- Fire breath: fireballs stream from the mouth to the sign ---------- */}
        <g className="dr-fire" transform={`translate(${MOUTH.x} ${MOUTH.y}) rotate(${FIRE_ANGLE})`}>
          {FLAMES.map((n) => (
            <ellipse
              key={n}
              className="dr-flame"
              cx="0"
              cy="0"
              rx="16"
              ry="10"
              fill="url(#dr-flame)"
              style={{ animationDelay: `${-n * 0.07}s` }}
            />
          ))}
        </g>

        {/* Dark rocky ground in front */}
        <path d="M0 392 C 90 380, 180 400, 260 388 C 320 380, 360 396, 400 386 L400 420 L0 420 Z" fill="#2b1a12" filter="url(#an-bumps)" />
      </svg>
    </div>
  );
}
