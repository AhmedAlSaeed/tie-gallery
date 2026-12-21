var e=`/** @jsxImportSource @solidjs/web */
export function SolArt() {
  return (
    <svg class="cko-art" viewBox="0 0 480 390" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="cko-glow" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stop-color="#fff6cf" />
          <stop offset="52%" stop-color="#f1d787" />
          <stop offset="100%" stop-color="#c8a95c" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="cko-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e9e5d8" />
          <stop offset="48%" stop-color="#a7aba2" />
          <stop offset="100%" stop-color="#4c554f" />
        </linearGradient>
        <linearGradient id="cko-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f5f1e3" />
          <stop offset="100%" stop-color="#8c9690" />
        </linearGradient>
        <filter id="cko-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".72"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <circle cx="300" cy="166" r="148" fill="url(#cko-glow)" opacity=".9" />
      <circle
        cx="300"
        cy="166"
        r="120"
        fill="none"
        stroke="#b8c46c"
        stroke-width="1"
        stroke-dasharray="2 7"
        opacity=".7"
      />
      <circle
        cx="300"
        cy="166"
        r="162"
        fill="none"
        stroke="#f5f0e2"
        stroke-width=".7"
        opacity=".25"
      />

      <g opacity=".35" stroke="#d7ddc9" stroke-width=".7">
        <path d="M24 314 H456" />
        <path d="M54 40 V350" />
        <path d="M418 30 V340" />
        <path d="M24 76 H456" />
      </g>

      <ellipse cx="246" cy="320" rx="126" ry="22" fill="#0b120f" opacity=".55" />
      <ellipse cx="246" cy="315" rx="92" ry="15" fill="url(#cko-metal)" />
      <rect x="238" y="166" width="16" height="140" rx="8" fill="url(#cko-metal)" />
      <path
        d="M246 176 C246 132 292 128 327 148"
        fill="none"
        stroke="#b8b5a5"
        stroke-width="4"
        stroke-linecap="round"
        opacity=".85"
      />
      <path
        d="M248 306 C202 313 180 326 174 352"
        fill="none"
        stroke="#8d948d"
        stroke-width="2.2"
        stroke-linecap="round"
      />
      <path d="M150 171 C151 98 195 50 246 50 C297 50 341 98 342 171 Z" fill="url(#cko-shade)" />
      <path
        d="M150 171 C151 98 195 50 246 50 C297 50 341 98 342 171 Z"
        fill="none"
        stroke="#faf7ec"
        stroke-width="1"
        opacity=".5"
      />
      <ellipse cx="246" cy="171" rx="96" ry="16" fill="#c8d3b5" opacity=".55" />
      <ellipse cx="246" cy="171" rx="82" ry="11" fill="#fff4c0" opacity=".75" />
      <circle cx="246" cy="64" r="7" fill="#2a332e" stroke="#e8e5d6" stroke-width="2" />
      <path
        d="M200 107 C212 82 231 70 252 66"
        fill="none"
        stroke="#fffdf6"
        stroke-width="3"
        opacity=".6"
        stroke-linecap="round"
      />

      <g fill="#d9e37f">
        <circle cx="92" cy="112" r="4" />
        <circle cx="398" cy="248" r="3" />
        <circle cx="382" cy="70" r="2.5" />
        <circle cx="112" cy="272" r="2.5" />
      </g>
      <path
        d="M52 216 L95 216 M73.5 194.5 V237.5"
        stroke="#d9e37f"
        stroke-width="1.4"
        opacity=".7"
      />
      <rect x="0" y="0" width="480" height="390" filter="url(#cko-grain)" opacity=".09" />
    </svg>
  );
}

export function ThumbArt() {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#18251f" />
      <circle cx="32" cy="28" r="20" fill="#f4dea0" opacity=".28" />
      <path d="M18 30 C18 18 24 11 32 11 C40 11 46 18 46 30 Z" fill="#f2ecd8" />
      <ellipse cx="32" cy="30" rx="14" ry="2.4" fill="#f6da8e" />
      <rect x="30.5" y="30" width="3" height="18" rx="1.5" fill="#b7bcb2" />
      <ellipse cx="32" cy="49" rx="12" ry="3" fill="#9da39a" />
    </svg>
  );
}

export function ConfirmCheck() {
  return (
    <div class="cko-check" aria-hidden="true">
      <svg viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="21" />
        <path d="M15 24.5l6 6 12-14" />
      </svg>
    </div>
  );
}
`;export{e as default};