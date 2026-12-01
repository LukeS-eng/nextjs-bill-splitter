// shared.js holds pieces that every animal scene uses:
//   - SharedDefs: texture, blur and shadow effects for the SVG drawings
//   - Sign: the wooden sign with the amounts written on it
//   - amountFontSize: shrinks long amounts so they fit

// The sign is always the same size: 276 wide x 158 tall (in SVG units).
// The paper part inside the wooden frame starts 12 units in from each edge.
export const SIGN_W = 276;
export const SIGN_H = 158;
export const PANEL_INSET = 12;

// Pick a font size for the big amount so long numbers still fit.
export function amountFontSize(text, maxWidth = 230, maxSize = 46) {
  // Each character is roughly 0.6 times as wide as the font size.
  return Math.min(maxSize, maxWidth / 0.6 / text.length);
}

// Reusable SVG effects. Put <SharedDefs /> inside each scene's <svg>.
export function SharedDefs() {
  return (
    <defs>
      {/* Bumpy, scaly texture: random noise lit from the top-left */}
      <filter id="an-bumps" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="turbulence" baseFrequency="0.14" numOctaves="2" seed="7" result="noise" />
        <feDiffuseLighting in="noise" surfaceScale="2.2" lightingColor="#ffffff" result="light">
          <feDistantLight azimuth="225" elevation="50" />
        </feDiffuseLighting>
        <feComposite in="light" in2="SourceAlpha" operator="in" result="litSkin" />
        <feBlend in="SourceGraphic" in2="litSkin" mode="multiply" />
      </filter>

      {/* Softer, finer texture for fur and smooth skin */}
      <filter id="an-fur" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.5 0.08" numOctaves="2" seed="2" result="noise" />
        <feDiffuseLighting in="noise" surfaceScale="1.2" lightingColor="#ffffff" result="light">
          <feDistantLight azimuth="235" elevation="60" />
        </feDiffuseLighting>
        <feComposite in="light" in2="SourceAlpha" operator="in" result="litFur" />
        <feBlend in="SourceGraphic" in2="litFur" mode="multiply" />
      </filter>

      <filter id="an-blur">
        <feGaussianBlur stdDeviation="3" />
      </filter>
      <filter id="an-soft">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <filter id="an-shadow" x="-10%" y="-10%" width="120%" height="130%">
        <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#000" floodOpacity="0.45" />
      </filter>

      <linearGradient id="an-wood" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#a8743f" />
        <stop offset="1" stopColor="#5e3b1c" />
      </linearGradient>
    </defs>
  );
}

// The wooden sign. (x, y) is its top-left corner.
// posts: draw two wooden legs so the sign stands in the ground.
// textMask: an optional mask id, used by animals that reveal the text bit by bit.
export function Sign({ x, y, eachText, totalText, tipLabel, posts = false, textMask }) {
  const panelX = x + PANEL_INSET;
  const panelY = y + PANEL_INSET;
  const panelW = SIGN_W - PANEL_INSET * 2;
  const panelH = SIGN_H - PANEL_INSET * 2;
  const centerX = x + SIGN_W / 2;

  return (
    <g>
      {posts && (
        <g fill="#6b4423">
          <rect x={x + 40} y={y + SIGN_H - 10} width="12" height="80" />
          <rect x={x + SIGN_W - 52} y={y + SIGN_H - 10} width="12" height="80" />
        </g>
      )}

      {/* Wooden frame and paper, with a drop shadow */}
      <g filter="url(#an-shadow)">
        <rect x={x} y={y} width={SIGN_W} height={SIGN_H} rx="12" fill="url(#an-wood)" />
        <g stroke="#4a2e14" strokeWidth="1" opacity="0.35" fill="none">
          <path d={`M${x + 4} ${y + 6} Q ${centerX} ${y} ${x + SIGN_W - 4} ${y + 8}`} />
          <path d={`M${x + 4} ${y + SIGN_H - 6} Q ${centerX} ${y + SIGN_H} ${x + SIGN_W - 4} ${y + SIGN_H - 8}`} />
        </g>
        <rect x={panelX} y={panelY} width={panelW} height={panelH} rx="6" fill="#f7f3e8" />
      </g>

      {/* The writing */}
      <g
        fontFamily="system-ui, -apple-system, sans-serif"
        textAnchor="middle"
        mask={textMask ? `url(#${textMask})` : undefined}
      >
        <text x={centerX} y={panelY + 32} fontSize="15" fontWeight="700" letterSpacing="2" fill="#4a4a4a">
          EACH PERSON PAYS
        </text>
        <text x={centerX} y={panelY + 84} fontSize={amountFontSize(eachText)} fontWeight="800" fill="#1b4332">
          {eachText}
        </text>
        <text x={centerX} y={panelY + 118} fontSize="15" fill="#555">
          Total {totalText} · Tip {tipLabel}
        </text>
      </g>
    </g>
  );
}
