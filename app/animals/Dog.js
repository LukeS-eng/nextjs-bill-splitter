// Dog.js: a dog pops up holding a sign covered by a picnic cloth.
// It ducks its head, grabs the cloth in its teeth, and flings it away,
// then pants happily and wags its tail.
// All of the movement is done with CSS animations (see globals.css, "Dog").
import { SharedDefs, Sign } from "./shared";

export default function Dog({ eachText, totalText, tipLabel }) {
  return (
    <div className="animal-stage">
      <svg
        viewBox="0 0 400 420"
        role="img"
        aria-label={`A dog pulls a cloth off a sign: each person pays ${eachText}, total ${totalText}`}
      >
        <SharedDefs />
        <defs>
          <radialGradient id="dg-fur" cx="45%" cy="35%" r="75%">
            <stop offset="0" stopColor="#f3cf8e" />
            <stop offset="0.6" stopColor="#d79c52" />
            <stop offset="1" stopColor="#9a6426" />
          </radialGradient>
          <radialGradient id="dg-ear" cx="40%" cy="30%" r="80%">
            <stop offset="0" stopColor="#c0813b" />
            <stop offset="1" stopColor="#7a4a16" />
          </radialGradient>
          <radialGradient id="dg-eye" cx="35%" cy="35%" r="70%">
            <stop offset="0" stopColor="#7a4a22" />
            <stop offset="1" stopColor="#1e0f05" />
          </radialGradient>
          <linearGradient id="dg-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fc4ea" />
            <stop offset="1" stopColor="#dff3ff" />
          </linearGradient>
          {/* Red-and-white picnic cloth pattern */}
          <pattern id="dg-check" width="24" height="24" patternUnits="userSpaceOnUse">
            <rect width="24" height="24" fill="#fbf7f2" />
            <rect width="12" height="24" fill="#d62828" opacity="0.55" />
            <rect width="24" height="12" fill="#d62828" opacity="0.55" />
          </pattern>
          {/* Soft shading so the cloth looks like it has folds */}
          <linearGradient id="dg-folds" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity="0.18" />
            <stop offset="0.25" stopColor="#000" stopOpacity="0" />
            <stop offset="0.5" stopColor="#000" stopOpacity="0.15" />
            <stop offset="0.75" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* ---------- Background: a sunny backyard ---------- */}
        <rect width="400" height="420" fill="url(#dg-sky)" />
        <circle cx="340" cy="60" r="30" fill="#fff6c2" filter="url(#an-blur)" />
        <g filter="url(#an-blur)">
          <ellipse cx="60" cy="330" rx="110" ry="70" fill="#4f8f3a" />
          <ellipse cx="350" cy="320" rx="120" ry="80" fill="#3f7d2f" />
          <ellipse cx="200" cy="350" rx="140" ry="50" fill="#5ea145" />
        </g>

        {/* ---------- The dog (rises up from the grass) ---------- */}
        <g className="an-rise">
          {/* Wagging tail sticking out from behind */}
          <path className="dg-tail" d="M 290 372 Q 352 356 358 296" stroke="#c88a40" strokeWidth="18" strokeLinecap="round" fill="none" />

          {/* Body and chest */}
          <g filter="url(#an-fur)">
            <ellipse cx="200" cy="340" rx="110" ry="120" fill="url(#dg-fur)" />
            <ellipse cx="200" cy="188" rx="58" ry="38" fill="url(#dg-fur)" />
          </g>

          {/* ---- Head (ducks down, bites the cloth, and yanks it) ---- */}
          <g className="dg-head">
            {/* Floppy ears */}
            <ellipse cx="138" cy="122" rx="26" ry="56" fill="url(#dg-ear)" transform="rotate(16 138 122)" />
            <ellipse cx="262" cy="122" rx="26" ry="56" fill="url(#dg-ear)" transform="rotate(-16 262 122)" />

            <g filter="url(#an-fur)">
              <ellipse cx="200" cy="110" rx="70" ry="64" fill="url(#dg-fur)" />
              {/* Lighter stripe on the forehead and a light muzzle */}
              <ellipse cx="200" cy="96" rx="20" ry="38" fill="#f6dcaa" opacity="0.55" />
              <ellipse cx="200" cy="150" rx="42" ry="30" fill="#f6dcaa" />
            </g>

            {/* Eyes with shine, and eyebrows */}
            <circle cx="172" cy="104" r="10" fill="url(#dg-eye)" />
            <circle cx="228" cy="104" r="10" fill="url(#dg-eye)" />
            <circle cx="168" cy="100" r="3" fill="#fff" />
            <circle cx="224" cy="100" r="3" fill="#fff" />
            <path d="M 160 88 Q 172 82 182 88" stroke="#8a5520" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 218 88 Q 228 82 240 88" stroke="#8a5520" strokeWidth="3" fill="none" strokeLinecap="round" />

            {/* Panting tongue */}
            <g className="dg-tongue">
              <ellipse cx="200" cy="172" rx="12" ry="16" fill="#e8708a" />
              <path d="M 200 162 L 200 182" stroke="#b84a63" strokeWidth="2" />
            </g>

            {/* Nose and mouth */}
            <ellipse cx="200" cy="136" rx="13" ry="9" fill="#1a1a1a" />
            <ellipse cx="196" cy="133" rx="4" ry="2" fill="#fff" opacity="0.6" />
            <path
              d="M 200 145 L 200 155 M 200 155 Q 189 165 178 157 M 200 155 Q 211 165 222 157"
              stroke="#3a2410"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
          </g>

          {/* ---------- The sign, held in its paws ---------- */}
          <Sign x={62} y={196} eachText={eachText} totalText={totalText} tipLabel={tipLabel} />
          <g filter="url(#an-fur)">
            <ellipse cx="116" cy="200" rx="22" ry="14" fill="url(#dg-fur)" />
            <ellipse cx="284" cy="200" rx="22" ry="14" fill="url(#dg-fur)" />
          </g>
          <g stroke="#9a6426" strokeWidth="2" strokeLinecap="round">
            <path d="M 108 196 v 12 M 116 194 v 14 M 124 196 v 12" />
            <path d="M 276 196 v 12 M 284 194 v 14 M 292 196 v 12" />
          </g>

          {/* ---------- The picnic cloth covering the sign (gets flung away) ---------- */}
          <g className="dg-cloth">
            <path
              d="M54 186 H346 V350 Q 320 366 290 352 Q 260 368 230 354 Q 200 370 170 354 Q 140 368 110 352 Q 80 366 54 350 Z"
              fill="url(#dg-check)"
            />
            <path
              d="M54 186 H346 V350 Q 320 366 290 352 Q 260 368 230 354 Q 200 370 170 354 Q 140 368 110 352 Q 80 366 54 350 Z"
              fill="url(#dg-folds)"
            />
          </g>
        </g>

        {/* Grass in front */}
        <path d="M0 388 C 100 376, 200 396, 300 382 C 340 378, 370 388, 400 384 L400 420 L0 420 Z" fill="#3f8a2e" filter="url(#an-fur)" />
      </svg>
    </div>
  );
}
