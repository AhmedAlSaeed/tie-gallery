var e=`/** @jsxImportSource @solidjs/web */
export function BriefDiagram() {
  return (
    <div class="brf-diagram" aria-hidden="true">
      <svg viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg">
        <g fill="none" stroke="#141414" stroke-width="1.4">
          <circle cx="224" cy="108" r="28" />
          <circle cx="224" cy="108" r="54" stroke-dasharray="3 6" />
          <circle cx="224" cy="108" r="82" opacity=".55" />
          <path d="M224 8v200M104 108h240" opacity=".5" />
          <path d="M170 54l108 108M278 54L170 162" opacity=".35" />
          <path d="M224 108 282 44l24 20-24 20 28 24-42 40" />
          <path d="M224 108 162 170l-25-20 26-22-32-26 44-36" opacity=".65" />
        </g>
        <circle cx="224" cy="108" r="8" fill="#141414" />
        <rect
          x="36"
          y="70"
          width="54"
          height="54"
          fill="none"
          stroke="#141414"
          stroke-width="1.4"
        />
        <path d="M36 97h54M63 70v54" stroke="#141414" stroke-width=".7" />
        <rect x="44" y="128" width="20" height="20" fill="#141414" />
        <path d="M298 22h28M312 8v28" stroke="#141414" stroke-width="1.6" />
        <circle cx="54" cy="196" r="4" fill="#141414" />
        <path d="M74 196h72" stroke="#141414" stroke-width="1.4" />
      </svg>
    </div>
  );
}

export function CheckMark() {
  return (
    <span class="brf-box" aria-hidden="true">
      <svg viewBox="0 0 14 14">
        <path d="M2.5 7.5 5.5 10.5 11.5 3.5" />
      </svg>
    </span>
  );
}

export function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}
`;export{e as default};