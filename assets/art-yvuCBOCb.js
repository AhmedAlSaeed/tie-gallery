var e=`/** @jsxImportSource @solidjs/web */
import type { JSX } from '@solidjs/web';

export function Peg(): JSX.Element {
  return (
    <svg class="dr-peg" viewBox="0 0 18 34" aria-hidden="true">
      <path d="M3 1H8V33H5Q3 20 3 1Z" fill="var(--peg)" />
      <path d="M10 1H15Q15 20 13 33H10Z" fill="var(--peg-shade)" />
      <path d="M2 13H16" stroke="var(--wire)" stroke-width="2.4" stroke-linecap="round" />
    </svg>
  );
}

export function Dial(props: { readonly turn: number }): JSX.Element {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true">
      <circle cx="30" cy="30" r="27" fill="var(--dial)" stroke="var(--ink)" stroke-width="3" />
      <circle
        cx="30"
        cy="30"
        r="21"
        fill="none"
        stroke="var(--glow)"
        stroke-width="5"
        stroke-linecap="round"
        pathLength="100"
        stroke-dasharray={\`\${Math.round(props.turn * 100)} 100\`}
        transform="rotate(-90 30 30)"
      />
      <path d="M30 3V8M57 30H52M30 57V52M3 30H8" stroke="var(--ink)" stroke-width="2" />
    </svg>
  );
}

export function Cord(): JSX.Element {
  return (
    <svg viewBox="0 0 28 150" preserveAspectRatio="none" aria-hidden="true">
      <path class="dr-cord-line" d="M14 0V112" />
      <path
        class="dr-cord-knob"
        d="M14 108C22 108 24 122 22 132Q20 146 14 146Q8 146 6 132C4 122 6 108 14 108Z"
      />
      <path d="M10 118Q11 113 14 112" stroke="#fff" stroke-width="2" fill="none" opacity=".5" />
    </svg>
  );
}

export function Safelight(): JSX.Element {
  return (
    <svg class="dr-safelight" viewBox="0 0 150 130" aria-hidden="true">
      <path d="M75 0V26" stroke="var(--ink)" stroke-width="5" />
      <path
        d="M36 62Q36 24 75 24T114 62Z"
        fill="var(--shade)"
        stroke="var(--ink)"
        stroke-width="4"
      />
      <path d="M46 62H104Q100 92 75 92T46 62Z" class="dr-bulb" />
      <path d="M52 62Q56 80 70 86" stroke="#fff" stroke-width="3" fill="none" opacity=".55" />
      <path d="M36 62H114" stroke="var(--ink)" stroke-width="4" stroke-linecap="round" />
    </svg>
  );
}

export function Shelf(): JSX.Element {
  return (
    <svg class="dr-shelf" viewBox="0 0 300 96" aria-hidden="true">
      <g class="dr-jars">
        <path d="M18 80V34Q18 26 26 24V14H44V24Q52 26 52 34V80Z" />
        <path d="M66 80V44H110V80ZM72 44V36H104V44Z" />
        <path d="M126 80V28Q126 20 134 20H150Q158 20 158 28V80Z" />
        <path d="M176 80L186 40V26H204V40L214 80Z" />
        <path d="M232 80V50Q232 40 250 40T268 50V80Z" />
      </g>
      <g class="dr-labels">
        <rect x="24" y="44" width="22" height="18" rx="2" />
        <rect x="74" y="54" width="28" height="14" rx="2" />
        <rect x="132" y="40" width="20" height="22" rx="2" />
        <rect x="238" y="54" width="24" height="14" rx="2" />
      </g>
      <path class="dr-plank" d="M0 80H300V92H0Z" />
    </svg>
  );
}
`;export{e as default};