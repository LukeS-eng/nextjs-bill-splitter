// Snake.js: a snake slithers across a blank sign, and the total appears
// behind it, as if it's writing the numbers with its tail. Then its head
// peeks out from behind the sign and flicks its tongue.
// All of the movement is done with CSS animations (see globals.css, "Snake").
import { SharedDefs, Sign } from "./shared";

// Build a wavy line from x=0 to x=length (3 full waves), like a snake's body.
function wavyPath(start, end, length = 260, height = 12) {
  const points = [];
  for (let x = start; x <= end; x += 5) {
    const y = height * Math.sin((x / length) * 3 * 2 * Math.PI);
    points.push(`${x} ${y.toFixed(1)}`);
  }
  return "M " + points.join(" L ");
}

export default function Snake({ eachText, totalText, tipLabel }) {
  return (
    <div className="animal-stage">
      <svg
        viewBox="0 0 400 420"
        role="img"
        aria-label={`A snake writes on a sign: each person pays ${eachText}, total ${totalText}`}
      >
        <SharedDefs />
        <defs>
          <linearGradient id="sn-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f08a4b" />
            <stop offset="1" stopColor="#fde2b0" />
          </linearGradient>
          {/* Rounded look for the body: darker on top and bottom, lighter in the middle */}
          <linearGradient id="sn-body" x1="0" y1="-14" x2="0" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#4d5a12" />
            <stop offset="0.45" stopColor="#a7b83a" />
            <stop offset="1" stopColor="#3c460c" />
          </linearGradient>
          <linearGradient id="sn-neck" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#4d5a12" />
            <stop offset="0.45" stopColor="#a7b83a" />
            <stop offset="1" stopColor="#3c460c" />
          </linearGradient>
          <radialGradient id="sn-head" cx="40%" cy="35%" r="70%">
            <stop offset="0" stopColor="#b9c94a" />
            <stop offset="1" stopColor="#4d5a12" />
          </radialGradient>

          {/* The text is only shown where this white rectangle has grown to */}
          <mask id="sn-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="420">
            <rect className="sn-reveal-rect" x="74" y="192" width="252" height="134" fill="white" />
          </mask>
        </defs>

        {/* ---------- Background: desert at sunset ---------- */}
        <rect width="400" height="420" fill="url(#sn-sky)" />
        <circle cx="300" cy="120" r="40" fill="#fff1c9" filter="url(#an-soft)" />
        <path d="M0 330 Q 120 290 240 330 T 400 320 V420 H0 Z" fill="#e3b375" filter="url(#an-blur)" />

        {/* ---------- The snake's head peeking out from behind the sign (at the end) ---------- */}
        <g className="sn-peek">
          <path d="M 300 300 C 330 260, 300 220, 322 172" stroke="url(#sn-neck)" strokeWidth="24" strokeLinecap="round" fill="none" />
          <path d="M 300 300 C 330 260, 300 220, 322 172" stroke="#3a430c" strokeWidth="10" strokeDasharray="8 12" fill="none" opacity="0.6" />
          <ellipse cx="326" cy="160" rx="20" ry="24" fill="url(#sn-head)" filter="url(#an-bumps)" />
          <circle cx="318" cy="152" r="5" fill="#f5c400" />
          <ellipse cx="318" cy="152" rx="1.5" ry="4" fill="#111" />
          <circle cx="335" cy="152" r="5" fill="#f5c400" />
          <ellipse cx="335" cy="152" rx="1.5" ry="4" fill="#111" />
          <path className="sn-tongue" d="M 326 180 v 14 l -5 6 M 326 194 l 5 6" stroke="#d8344f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>

        {/* ---------- The sign, standing on posts. Its text starts hidden. ---------- */}
        <Sign x={62} y={180} eachText={eachText} totalText={totalText} tipLabel={tipLabel} posts textMask="sn-reveal" />

        {/* ---------- The slithering snake ---------- */}
        <g transform="translate(0 262)">
          <g className="sn-slither">
            <g className="sn-wiggle">
              {/* Body gets thicker from the tail to the head */}
              <path d={wavyPath(0, 90)} stroke="url(#sn-body)" strokeWidth="10" strokeLinecap="round" fill="none" />
              <path d={wavyPath(80, 180)} stroke="url(#sn-body)" strokeWidth="18" strokeLinecap="round" fill="none" />
              <path d={wavyPath(170, 260)} stroke="url(#sn-body)" strokeWidth="24" strokeLinecap="round" fill="none" />
              {/* Diamond-shaped markings along the back */}
              <path d={wavyPath(40, 255)} stroke="#2f360a" strokeWidth="7" strokeDasharray="7 11" fill="none" opacity="0.55" />

              {/* Head */}
              <path d="M 252 -14 C 280 -18, 300 -10, 306 0 C 300 10, 280 18, 252 14 Z" fill="url(#sn-head)" filter="url(#an-bumps)" />
              <circle cx="286" cy="-7" r="4.5" fill="#f5c400" />
              <ellipse cx="287" cy="-7" rx="1.3" ry="3.6" fill="#111" />
              <circle cx="300" cy="-3" r="1.2" fill="#1b1b1b" />
              <path className="sn-tongue" d="M 305 0 h 12 l 6 -5 M 317 0 l 6 5" stroke="#d8344f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </g>
          </g>
        </g>

        {/* Sand in front */}
        <path d="M0 390 Q 100 378 200 392 T 400 386 V420 H0 Z" fill="#d9a35f" filter="url(#an-fur)" />
      </svg>
    </div>
  );
}
