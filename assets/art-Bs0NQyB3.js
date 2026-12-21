var e=`/** @jsxImportSource @solidjs/web */
import type { JSX } from '@solidjs/web';

export function ReservationArt(): JSX.Element {
  return (
    <div class="rsv-art">
      <div class="rsv-art-top">
        <span class="rsv-monogram" aria-hidden="true">
          MV
        </span>
        <span class="rsv-est">Est. 2014 · Rue des Bains</span>
      </div>

      <div class="rsv-illustration" aria-hidden="true">
        <svg viewBox="0 0 380 420" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="rsv-candle" cx="50%" cy="46%" r="50%">
              <stop offset="0%" stop-color="#f4cc82" stop-opacity=".75" />
              <stop offset="60%" stop-color="#c9793d" stop-opacity=".18" />
              <stop offset="100%" stop-color="#c9793d" stop-opacity="0" />
            </radialGradient>
            <filter id="rsv-grain" x="0" y="0" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency=".8"
                numOctaves="3"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </defs>
          <circle cx="190" cy="190" r="164" fill="url(#rsv-candle)" />
          <path
            d="M62 286 V168 A128 128 0 0 1 318 168 V286"
            fill="none"
            stroke="#e8d8ba"
            stroke-width="1.2"
            opacity=".5"
          />
          <path
            d="M76 286 V170 A114 114 0 0 1 304 170 V286"
            fill="none"
            stroke="#e8d8ba"
            stroke-width=".7"
            stroke-dasharray="2 6"
            opacity=".55"
          />
          <path d="M190 34 V62" stroke="#e8d8ba" stroke-width="1.2" />
          <circle cx="190" cy="70" r="12" fill="none" stroke="#e8d8ba" stroke-width="1.2" />
          <path
            d="M178 139 C178 118 184 101 190 96 C196 101 202 118 202 139 Z"
            fill="#d9a765"
            opacity=".85"
          />
          <path d="M190 108 C185 118 185 128 190 138 C195 128 195 118 190 108 Z" fill="#f9e6b8" />
          <rect x="181" y="139" width="18" height="90" rx="3" fill="#e7d7bb" opacity=".32" />
          <path d="M166 229 H214" stroke="#e8d8ba" stroke-width="1.4" />
          <ellipse
            cx="190"
            cy="238"
            rx="30"
            ry="5"
            fill="none"
            stroke="#e8d8ba"
            stroke-width="1.1"
            opacity=".75"
          />

          <path d="M40 286 H340" stroke="#e8d8ba" stroke-width="1.4" opacity=".7" />
          <path d="M58 304 H322" stroke="#e8d8ba" stroke-width=".7" opacity=".4" />
          <path d="M28 386 H352" stroke="#e8d8ba" stroke-width="1.2" opacity=".35" />

          <g fill="none" stroke="#e8d8ba" stroke-width="1.3" opacity=".8">
            <path d="M94 286 C94 264 88 254 78 248 C98 250 106 262 106 286 Z" />
            <path d="M98 286 V274" />
          </g>
          <g fill="none" stroke="#e8d8ba" stroke-width="1.3" opacity=".8">
            <path d="M272 286 C272 258 280 246 292 240 C286 258 286 270 286 286 Z" />
            <path d="M278 286 V264" />
          </g>

          <g transform="translate(126 218)">
            <path
              d="M0 0 h28 l-3 42 c-1 12 -21 12 -22 0 Z"
              fill="none"
              stroke="#e8d8ba"
              stroke-width="1.2"
            />
            <path d="M2 12 h24" stroke="#d9a765" stroke-width="1" opacity=".7" />
            <path d="M14 54 v16 M4 70 h20" stroke="#e8d8ba" stroke-width="1.2" />
          </g>
          <g transform="translate(228 220)">
            <path
              d="M0 40 h32 l-4 -40 c-1 -8 -23 -8 -24 0 Z"
              fill="none"
              stroke="#e8d8ba"
              stroke-width="1.2"
            />
            <path d="M16 0 v-8 c0 -5 7 -5 7 -11" stroke="#e8d8ba" stroke-width="1.2" />
            <path d="M4 14 h24" stroke="#d9a765" stroke-width="1" opacity=".7" />
            <path d="M16 40 v16 M4 56 h24" stroke="#e8d8ba" stroke-width="1.2" />
          </g>

          <path
            d="M300 356 C280 306 260 278 232 254 C264 268 286 294 302 332 C294 298 288 268 292 238 C306 270 310 308 306 350 Z"
            fill="none"
            stroke="#e8d8ba"
            stroke-width="1.1"
            opacity=".65"
          />
          <path
            d="M88 354 C102 312 120 286 144 264 C122 294 110 324 102 360 Z"
            fill="none"
            stroke="#e8d8ba"
            stroke-width="1.1"
            opacity=".55"
          />
          <rect x="0" y="0" width="380" height="420" filter="url(#rsv-grain)" opacity=".12" />
        </svg>
      </div>

      <div class="rsv-art-copy">
        <span class="rsv-kicker">Seasonal tasting menu</span>
        <h2 id="rsv-title" class="rsv-name">
          Maison
          <br />
          <em>Verre</em>
        </h2>
        <p>
          A small dining room in the old quarter. Six courses shaped by the market, a cellar of
          low-intervention bottles and light left low.
        </p>
      </div>

      <div class="rsv-art-foot">
        <span>18:00—22:30</span>
        <span>Closed Sun + Mon</span>
        <span>+41 61 555 0142</span>
      </div>
    </div>
  );
}
`;export{e as default};