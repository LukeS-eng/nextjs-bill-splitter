// Lizard.js draws an animated scene with SVG (shapes drawn with code):
//   1. A lizard rises up from behind a rock holding a sign.
//   2. The sign is covered in fog.
//   3. The lizard's right hand wipes the fog away, revealing the amounts.
// The rise, blinking, and tongue flick are CSS animations (see globals.css).
// The wipe is done with JavaScript so the hand and the cleared fog move together.
"use client";

import { useEffect, useRef } from "react";
import { SharedDefs, Sign } from "./shared";

// --- Timing for the wipe (in milliseconds) ---
const WIPE_DELAY = 1400; // wait for the lizard to finish rising
const REACH_TIME = 350; // hand moves from the sign's edge to the first fog spot
const WIPE_TIME = 2300; // hand scrubs back and forth across the sign
const RETURN_TIME = 400; // hand goes back to holding the sign

// Where the right hand rests while holding the sign.
const HAND_REST = { x: 334, y: 300 };

// The zig-zag path the hand follows while wiping (left/right, top to bottom).
const WIPE_PATH =
  "M 300 222 C 240 216, 150 222, 96 232 " +
  "C 160 248, 250 252, 304 262 " +
  "C 240 272, 150 276, 96 286 " +
  "C 160 300, 250 304, 304 312 " +
  "C 240 322, 150 328, 98 334";

// Big enough to be longer than the wipe path (used for the "drawing" trick below).
const DASH = 2000;

// Builds the curved arm from the shoulder to wherever the hand is.
function armPath(shoulderX, shoulderY, handX, handY, bend) {
  const elbowX = (shoulderX + handX) / 2 + bend;
  const elbowY = (shoulderY + handY) / 2 + 30;
  return `M ${shoulderX} ${shoulderY} Q ${elbowX} ${elbowY} ${handX} ${handY}`;
}

// Smooth start and stop for movement (instead of constant speed).
function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

// One gecko-style hand: a palm with five toes and sticky toe pads.
function Hand() {
  const toeAngles = [-160, -125, -90, -55, -20]; // degrees, fanned upward
  return (
    <g>
      {toeAngles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x = Math.cos(rad) * 17;
        const y = Math.sin(rad) * 17;
        return (
          <g key={deg}>
            <line x1="0" y1="0" x2={x} y2={y} stroke="#4f7d24" strokeWidth="6" strokeLinecap="round" />
            <circle cx={x * 1.12} cy={y * 1.12} r="4.6" fill="#86b54b" stroke="#3a5a18" strokeWidth="1" />
          </g>
        );
      })}
      <ellipse cx="0" cy="0" rx="12" ry="10" fill="url(#lz-skin)" stroke="#3a5a18" strokeWidth="1" />
    </g>
  );
}

// One eye: dark socket, golden iris, slit pupil, shine, and an eyelid for blinking.
function Eye({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="25" fill="#2f4a14" />
      <circle r="21" fill="url(#lz-iris)" />
      <ellipse rx="3.5" ry="16" fill="#111" />
      <ellipse cx="-7" cy="-8" rx="5" ry="3.5" fill="#fff" opacity="0.9" />
      <circle cx="7" cy="9" r="1.8" fill="#fff" opacity="0.6" />
      <ellipse className="lz-eyelid" rx="24" ry="24" fill="#5f8e2b" />
    </g>
  );
}

export default function Lizard({ eachText, totalText, tipLabel }) {
  // "Refs" let the JavaScript below change these SVG parts directly.
  const wipeRef = useRef(null);
  const armRef = useRef(null);
  const handRef = useRef(null);

  useEffect(() => {
    const wipe = wipeRef.current;
    const arm = armRef.current;
    const hand = handRef.current;
    const pathLength = wipe.getTotalLength();
    const pathStart = wipe.getPointAtLength(0);
    const pathEnd = wipe.getPointAtLength(pathLength);

    // Move the hand (and arm) to a spot, and clear the fog up to "progress" (0 to 1).
    function draw(handX, handY, progress, tilt) {
      wipe.style.strokeDashoffset = DASH - pathLength * progress;
      hand.setAttribute("transform", `translate(${handX} ${handY}) rotate(${tilt})`);
      arm.setAttribute("d", armPath(292, 378, handX, handY, 60));
    }

    // If the user's computer asks for less motion, skip straight to the end.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(HAND_REST.x, HAND_REST.y, 1, 0);
      return;
    }

    draw(HAND_REST.x, HAND_REST.y, 0, 0);
    let frameId;
    let startTime;

    // Runs about 60 times per second to animate the wipe.
    function step(now) {
      if (startTime === undefined) startTime = now;
      const t = now - startTime;

      if (t < REACH_TIME) {
        // Phase 1: reach from the sign's edge to where the wiping starts.
        const k = easeInOut(t / REACH_TIME);
        draw(
          HAND_REST.x + (pathStart.x - HAND_REST.x) * k,
          HAND_REST.y + (pathStart.y - HAND_REST.y) * k,
          0,
          0
        );
      } else if (t < REACH_TIME + WIPE_TIME) {
        // Phase 2: scrub along the zig-zag path, clearing fog behind the hand.
        const progress = easeInOut((t - REACH_TIME) / WIPE_TIME);
        const point = wipe.getPointAtLength(pathLength * progress);
        const wiggle = Math.sin(progress * 40) * 12; // little scrubbing twist
        draw(point.x, point.y, progress, wiggle);
      } else if (t < REACH_TIME + WIPE_TIME + RETURN_TIME) {
        // Phase 3: move the hand back to hold the sign.
        const k = easeInOut((t - REACH_TIME - WIPE_TIME) / RETURN_TIME);
        draw(
          pathEnd.x + (HAND_REST.x - pathEnd.x) * k,
          pathEnd.y + (HAND_REST.y - pathEnd.y) * k,
          1,
          0
        );
      } else {
        draw(HAND_REST.x, HAND_REST.y, 1, 0);
        return; // done
      }
      frameId = requestAnimationFrame(step);
    }

    const timer = setTimeout(() => {
      frameId = requestAnimationFrame(step);
    }, WIPE_DELAY);

    // Clean up if the scene disappears before the animation finishes.
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="animal-stage">
      <svg
        viewBox="0 0 400 420"
        role="img"
        aria-label={`A lizard holding a sign: each person pays ${eachText}, total ${totalText}`}
      >
        <SharedDefs />
        <defs>
          {/* Colors that fade from one shade to another, for a 3D look */}
          <radialGradient id="lz-skin" cx="40%" cy="35%" r="75%">
            <stop offset="0" stopColor="#a8d463" />
            <stop offset="0.55" stopColor="#6c9a2f" />
            <stop offset="1" stopColor="#34521a" />
          </radialGradient>
          <linearGradient id="lz-belly" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ece4b4" />
            <stop offset="1" stopColor="#bdb26e" />
          </linearGradient>
          <radialGradient id="lz-iris" cx="45%" cy="40%" r="60%">
            <stop offset="0" stopColor="#ffe27a" />
            <stop offset="0.6" stopColor="#e0a526" />
            <stop offset="1" stopColor="#7a4e0a" />
          </radialGradient>
          <linearGradient id="lz-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b2e21" />
            <stop offset="1" stopColor="#4d6139" />
          </linearGradient>
          <linearGradient id="lz-rock" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9a8463" />
            <stop offset="1" stopColor="#4f3f2c" />
          </linearGradient>

          {/* Patchy fog: cloudy noise turned into see-through white */}
          <filter id="lz-fog" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="3" result="noise" />
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0 0 0 0 0.93  0 0 0 0 0.95  0 0 0 0 0.96  0 0 0 -0.9 1.3"
              result="fog"
            />
            <feComposite in="fog" in2="SourceAlpha" operator="in" />
          </filter>

          {/* Only show fog inside the sign's paper */}
          <clipPath id="lz-panel">
            <rect x="74" y="208" width="252" height="134" rx="6" />
          </clipPath>

          {/* The mask: white = fog shows, black = fog wiped away.
              The black stroke "draws itself" along the wipe path as the hand moves. */}
          <mask id="lz-wipe" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="420">
            <rect width="400" height="420" fill="white" />
            <path
              ref={wipeRef}
              d={WIPE_PATH}
              fill="none"
              stroke="black"
              strokeWidth="44"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={`${DASH} ${DASH}`}
              strokeDashoffset={DASH}
              filter="url(#an-soft)"
            />
          </mask>
        </defs>

        {/* ---------- Background: a blurry terrarium ---------- */}
        <rect width="400" height="420" fill="url(#lz-bg)" />
        <g filter="url(#an-blur)" opacity="0.7">
          <ellipse cx="40" cy="90" rx="60" ry="18" fill="#2f5a2a" transform="rotate(-30 40 90)" />
          <ellipse cx="360" cy="60" rx="70" ry="20" fill="#3b6b30" transform="rotate(25 360 60)" />
          <ellipse cx="370" cy="200" rx="55" ry="16" fill="#2a4d25" transform="rotate(-15 370 200)" />
          <ellipse cx="25" cy="250" rx="50" ry="15" fill="#355f2c" transform="rotate(20 25 250)" />
        </g>

        {/* ---------- The lizard (this whole group rises up) ---------- */}
        <g className="an-rise">
          <g filter="url(#an-bumps)">
            {/* Body and neck */}
            <ellipse cx="200" cy="330" rx="105" ry="140" fill="url(#lz-skin)" />
            <ellipse cx="200" cy="350" rx="60" ry="110" fill="url(#lz-belly)" />
            <ellipse cx="200" cy="190" rx="70" ry="50" fill="url(#lz-skin)" />

            {/* Small spikes along the top of the head */}
            <path d="M168 66 l6 -14 l6 12 l8 -16 l6 14 l6 -16 l6 16 l6 -14 l8 16 l6 -12 l6 14 Z" fill="#4c7a22" />

            {/* Head */}
            <path
              d="M 120 130 C 115 85, 155 55, 200 55 C 245 55, 285 85, 280 130
                 C 276 165, 240 182, 200 182 C 160 182, 124 165, 120 130 Z"
              fill="url(#lz-skin)"
            />

            {/* Darker spots for a natural pattern */}
            <g fill="#3a5c18" opacity="0.55">
              <ellipse cx="175" cy="80" rx="9" ry="6" />
              <ellipse cx="228" cy="84" rx="7" ry="5" />
              <ellipse cx="200" cy="140" rx="6" ry="4" />
              <ellipse cx="135" cy="260" rx="12" ry="8" />
              <ellipse cx="270" cy="250" rx="10" ry="7" />
              <ellipse cx="120" cy="320" rx="9" ry="12" />
              <ellipse cx="282" cy="330" rx="8" ry="11" />
            </g>
          </g>

          {/* Face details (drawn without the bumpy filter so they stay crisp) */}
          <Eye x={152} y={108} />
          <Eye x={248} y={108} />
          <ellipse cx="189" cy="74" rx="3" ry="2" fill="#1d2e0c" />
          <ellipse cx="211" cy="74" rx="3" ry="2" fill="#1d2e0c" />
          <path d="M 135 148 Q 200 178 265 148" stroke="#253b0e" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path
            className="lz-tongue"
            d="M200 162 L200 180 M200 180 l-6 8 M200 180 l6 8"
            stroke="#e0607e"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />

          {/* ---------- The sign (hidden under the fog at first) ---------- */}
          <Sign x={62} y={196} eachText={eachText} totalText={totalText} tipLabel={tipLabel} />

          {/* The fog, with the wiped-away parts cut out by the mask */}
          <g clipPath="url(#lz-panel)" mask="url(#lz-wipe)">
            <rect x="74" y="208" width="252" height="134" fill="#ffffff" filter="url(#lz-fog)" />
            {/* a few water droplets on the fog */}
            <g fill="#ffffff" opacity="0.8">
              <circle cx="110" cy="230" r="2" />
              <circle cx="290" cy="250" r="2.5" />
              <circle cx="160" cy="320" r="1.8" />
              <circle cx="250" cy="300" r="2.2" />
              <circle cx="215" cy="225" r="1.5" />
            </g>
          </g>

          {/* ---------- Arms and hands (in front of the sign) ---------- */}
          <path d={armPath(108, 378, 66, 300, -60)} stroke="#557f26" strokeWidth="22" strokeLinecap="round" fill="none" />
          <g transform="translate(66 300)">
            <Hand />
          </g>

          <path
            ref={armRef}
            d={armPath(292, 378, HAND_REST.x, HAND_REST.y, 60)}
            stroke="#557f26"
            strokeWidth="22"
            strokeLinecap="round"
            fill="none"
          />
          <g ref={handRef} transform={`translate(${HAND_REST.x} ${HAND_REST.y})`}>
            <Hand />
          </g>
        </g>

        {/* ---------- Rock in front (the lizard rises from behind it) ---------- */}
        <path
          d="M0 385 C 80 368, 150 394, 220 378 C 300 364, 350 392, 400 376 L400 420 L0 420 Z"
          fill="url(#lz-rock)"
          filter="url(#an-bumps)"
        />
      </svg>
    </div>
  );
}
