// Hippo.js: a hippo rises out of a river with a splash, then gives a
// gigantic yawn. The total is written on its tongue inside its mouth.
// All of the movement is done with CSS animations (see globals.css, "Hippo").
import { SharedDefs, amountFontSize } from "./shared";

export default function Hippo({ eachText, totalText, tipLabel }) {
  return (
    <div className="animal-stage">
      <svg
        viewBox="0 0 400 420"
        role="img"
        aria-label={`A hippo yawns to show its tongue: each person pays ${eachText}, total ${totalText}`}
      >
        <SharedDefs />
        <defs>
          <radialGradient id="hp-skin" cx="45%" cy="30%" r="80%">
            <stop offset="0" stopColor="#b7a9b9" />
            <stop offset="0.55" stopColor="#7d6f82" />
            <stop offset="1" stopColor="#463b4b" />
          </radialGradient>
          <radialGradient id="hp-tongue" cx="50%" cy="35%" r="70%">
            <stop offset="0" stopColor="#f6a7b8" />
            <stop offset="1" stopColor="#c9566f" />
          </radialGradient>
          <linearGradient id="hp-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9fd3f0" />
            <stop offset="1" stopColor="#e8f6ff" />
          </linearGradient>
          <linearGradient id="hp-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4f9bb8" stopOpacity="0.85" />
            <stop offset="1" stopColor="#1f5d78" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* ---------- Background: a river with a grassy far bank ---------- */}
        <rect width="400" height="420" fill="url(#hp-sky)" />
        <g filter="url(#an-blur)">
          <ellipse cx="80" cy="300" rx="140" ry="40" fill="#6aa84f" />
          <ellipse cx="330" cy="295" rx="150" ry="45" fill="#5b9a43" />
          <rect x="0" y="300" width="400" height="120" fill="#5fa3bf" />
        </g>
        {/* Reeds */}
        <g stroke="#3d7a2c" strokeWidth="3" strokeLinecap="round">
          <path d="M 20 330 Q 25 280 15 250" />
          <path d="M 32 330 Q 34 290 42 260" />
          <path d="M 370 330 Q 366 280 378 248" />
          <path d="M 384 330 Q 388 296 380 270" />
        </g>

        {/* ---------- The hippo (rises out of the water) ---------- */}
        <g className="an-rise">
          {/* Inside of the mouth, the tongue, and the writing on the tongue */}
          <rect x="80" y="240" width="240" height="160" rx="60" fill="#5e1020" />
          <ellipse cx="200" cy="318" rx="104" ry="58" fill="url(#hp-tongue)" />
          <path d="M 200 268 Q 196 310 200 352" stroke="#b8465f" strokeWidth="2" fill="none" opacity="0.6" />
          <g fontFamily="system-ui, -apple-system, sans-serif" textAnchor="middle" fill="#5a0f22">
            <text x="200" y="290" fontSize="12" fontWeight="700" letterSpacing="2">
              EACH PERSON PAYS
            </text>
            <text x="200" y="327" fontSize={amountFontSize(eachText, 180, 38)} fontWeight="800">
              {eachText}
            </text>
            <text x="200" y="346" fontSize="12">
              Total {totalText} · Tip {tipLabel}
            </text>
          </g>

          {/* Lower jaw */}
          <path d="M 62 350 Q 62 440 200 440 Q 338 440 338 350 Q 200 372 62 350 Z" fill="url(#hp-skin)" filter="url(#an-fur)" />

          {/* Big lower tusks */}
          <g fill="#f4ecd6" stroke="#b9ab86" strokeWidth="1">
            <path d="M 90 356 Q 92 322 106 308 Q 110 330 112 356 Z" />
            <path d="M 310 356 Q 308 322 294 308 Q 290 330 288 356 Z" />
          </g>

          {/* ---- Upper head: lifts up when the hippo yawns ---- */}
          <g className="hp-upper">
            {/* Ears and forehead */}
            <ellipse className="hp-ear" cx="122" cy="150" rx="14" ry="20" fill="#6b5d70" />
            <ellipse className="hp-ear hp-ear-right" cx="278" cy="150" rx="14" ry="20" fill="#6b5d70" />
            <g filter="url(#an-fur)">
              <ellipse cx="200" cy="200" rx="96" ry="60" fill="url(#hp-skin)" />
              {/* Bumps on top where the eyes sit */}
              <circle cx="155" cy="168" r="22" fill="url(#hp-skin)" />
              <circle cx="245" cy="168" r="22" fill="url(#hp-skin)" />
              {/* Giant snout */}
              <path d="M60 290 Q60 218 200 216 Q340 218 340 290 Q340 364 200 364 Q60 364 60 290 Z" fill="url(#hp-skin)" />
            </g>
            {/* Pink lip along the bottom of the snout */}
            <path d="M 84 342 Q 200 376 316 342" stroke="#c4677a" strokeWidth="6" fill="none" strokeLinecap="round" />
            {/* Pink cheeks */}
            <ellipse cx="100" cy="300" rx="22" ry="14" fill="#d98a9c" opacity="0.35" />
            <ellipse cx="300" cy="300" rx="22" ry="14" fill="#d98a9c" opacity="0.35" />
            {/* Eyes */}
            <circle cx="155" cy="166" r="9" fill="#1c1418" />
            <circle cx="245" cy="166" r="9" fill="#1c1418" />
            <circle cx="152" cy="163" r="3" fill="#fff" />
            <circle cx="242" cy="163" r="3" fill="#fff" />
            {/* Nostrils */}
            <ellipse cx="166" cy="244" rx="10" ry="6" fill="#2b2230" />
            <ellipse cx="234" cy="244" rx="10" ry="6" fill="#2b2230" />
          </g>
        </g>

        {/* ---------- Water in front, with ripples and splash drops ---------- */}
        <rect x="0" y="382" width="400" height="40" fill="url(#hp-water)" />
        <path d="M 0 384 Q 50 378 100 384 T 200 384 T 300 384 T 400 384" stroke="#d8f1ff" strokeWidth="2" fill="none" opacity="0.7" />
        <g fill="none" stroke="#e6f7ff" strokeWidth="2">
          <ellipse className="hp-ripple" cx="200" cy="392" rx="150" ry="10" />
          <ellipse className="hp-ripple hp-ripple-2" cx="200" cy="392" rx="150" ry="10" />
        </g>
        <g fill="#cfeeff">
          <circle className="hp-drop" cx="80" cy="380" r="5" style={{ "--dx": "-40px" }} />
          <circle className="hp-drop" cx="120" cy="380" r="4" style={{ "--dx": "-15px" }} />
          <circle className="hp-drop" cx="280" cy="380" r="4" style={{ "--dx": "15px" }} />
          <circle className="hp-drop" cx="320" cy="380" r="5" style={{ "--dx": "40px" }} />
          <circle className="hp-drop" cx="200" cy="380" r="3" style={{ "--dx": "0px" }} />
        </g>
      </svg>
    </div>
  );
}
