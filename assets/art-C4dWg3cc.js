var e=`/** @jsxImportSource @solidjs/web */

export function LogoMark() {
  return (
    <svg viewBox="0 0 26 26" aria-hidden="true">
      <circle cx="13" cy="13" r="11" />
      <path d="M8.5 17.5c2.2-5.5 4.3-7.5 7.5-9" />
      <circle cx="17.5" cy="8.5" r="2.2" />
    </svg>
  );
}

export function BrandArt() {
  return (
    <div class="lgn-art" aria-hidden="true">
      <svg viewBox="0 0 470 540" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="lgn-orb" cx="36%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#fff3d9" />
            <stop offset="32%" stop-color="#ffbd93" />
            <stop offset="62%" stop-color="#ff6f9f" />
            <stop offset="100%" stop-color="#4338ff" />
          </radialGradient>
          <linearGradient id="lgn-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffe7ba" stop-opacity=".9" />
            <stop offset="50%" stop-color="#ff8ab7" stop-opacity=".35" />
            <stop offset="100%" stop-color="#6d7bff" stop-opacity=".75" />
          </linearGradient>
          <radialGradient id="lgn-haze" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#5666ff" stop-opacity=".36" />
            <stop offset="100%" stop-color="#5666ff" stop-opacity="0" />
          </radialGradient>
          <filter id="lgn-blur">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>

        <circle cx="242" cy="242" r="210" fill="url(#lgn-haze)" />
        <g class="lgn-orbits">
          <ellipse
            cx="242"
            cy="242"
            rx="182"
            ry="104"
            transform="rotate(-24 242 242)"
            fill="none"
            stroke="url(#lgn-ring)"
            stroke-width="1.1"
          />
          <ellipse
            cx="242"
            cy="242"
            rx="146"
            ry="180"
            transform="rotate(28 242 242)"
            fill="none"
            stroke="#ffdcb0"
            stroke-width=".8"
            stroke-dasharray="2 7"
            opacity=".7"
          />
          <ellipse
            cx="242"
            cy="242"
            rx="214"
            ry="140"
            transform="rotate(12 242 242)"
            fill="none"
            stroke="#8f9bff"
            stroke-width=".7"
            opacity=".45"
          />
          <path
            d="M98 366 A182 104 -24 0 1 332 112"
            fill="none"
            stroke="#ffe1b6"
            stroke-width="1.6"
            opacity=".8"
          />
        </g>
        <circle cx="242" cy="246" r="92" fill="#3f4cff" opacity=".55" filter="url(#lgn-blur)" />
        <circle cx="242" cy="236" r="78" fill="url(#lgn-orb)" />
        <circle cx="216" cy="206" r="34" fill="#fff8ea" opacity=".32" filter="url(#lgn-blur)" />
        <path
          d="M188 236 A54 54 0 0 1 294 224"
          fill="none"
          stroke="#fff7e9"
          stroke-width="2.4"
          opacity=".7"
          stroke-linecap="round"
        />
        <circle
          cx="242"
          cy="236"
          r="94"
          fill="none"
          stroke="#fff3df"
          stroke-width=".8"
          opacity=".36"
        />
        <circle cx="364" cy="132" r="5" fill="#ffe1b6" />
        <circle cx="116" cy="300" r="3.4" fill="#ff9ec5" />
        <circle cx="350" cy="342" r="4" fill="#a8b4ff" />
        <circle cx="146" cy="112" r="2.6" fill="#fff3df" opacity=".8" />
        <path d="M56 80h36M74 62v36" stroke="#fff3df" stroke-width="1.1" opacity=".35" />
        <path d="M392 402h28M406 388v28" stroke="#fff3df" stroke-width="1.1" opacity=".3" />
        <g fill="#fff3df" opacity=".5">
          <circle cx="60" cy="404" r="1.7" />
          <circle cx="404" cy="76" r="1.7" />
          <circle cx="78" cy="198" r="1.4" />
          <circle cx="406" cy="268" r="1.4" />
          <circle cx="320" cy="458" r="1.4" />
        </g>
      </svg>
    </div>
  );
}

export function EmailIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <rect x="2.5" y="4.5" width="15" height="11" rx="2.5" />
      <path d="m3.5 6 6.5 5 6.5-5" />
    </svg>
  );
}

export function LockIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <rect x="4" y="9" width="12" height="8" rx="2" />
      <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
      <circle cx="10" cy="13" r="1.2" />
    </svg>
  );
}

export function EyeIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M2.5 10s2.7-5 7.5-5 7.5 5 7.5 5-2.7 5-7.5 5-7.5-5-7.5-5Z" />
      <circle cx="10" cy="10" r="2.4" />
    </svg>
  );
}

export function EyeOffIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 3l14 14M8.2 5.2A7.8 7.8 0 0 1 10 5c4.8 0 7.5 5 7.5 5a12 12 0 0 1-2.6 3.2M12.4 12.5A2.5 2.5 0 0 1 10 14.8c-4.8 0-7.5-4.8-7.5-4.8a12 12 0 0 1 3-3.4" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg viewBox="0 0 12 12">
      <path d="M2 6.2 4.9 9 10 3" />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function PasskeyIcon() {
  return (
    <svg viewBox="0 0 22 22" aria-hidden="true">
      <circle cx="7.5" cy="11" r="3.5" />
      <path d="M11 11h8M16 11v3M13.5 11v2.5" />
    </svg>
  );
}

export function SuccessArt() {
  return (
    <div class="lgn-success-art" aria-hidden="true">
      <svg viewBox="0 0 200 90" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="45" r="30" fill="#eef0ff" stroke="#2e3cff" stroke-width="1.5" />
        <path
          d="M86 45.5l9 9 19-21"
          fill="none"
          stroke="#161b34"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <circle cx="48" cy="26" r="4" fill="#ffbd93" />
        <circle cx="156" cy="60" r="5" fill="#9aa6ff" />
        <path d="M30 68h22M41 57v22" stroke="#c3c8ee" stroke-width="1.4" />
        <path d="M158 22l4 7 7 4-7 4-4 7-4-7-7-4 7-4z" fill="#ffbd93" />
      </svg>
    </div>
  );
}
`;export{e as default};