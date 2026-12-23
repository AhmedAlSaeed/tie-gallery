var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';

export function Star(props: { readonly off?: boolean }): JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      class="press-star"
      data-off={props.off ? 'true' : 'false'}
      aria-hidden="true"
    >
      <path
        d="M12 1.8L15.1 8.500L22.4 9.300L16.9 14.200L18.5 21.400L12 17.700L5.5 21.400L7.1 14.200L1.6 9.300L8.9 8.500Z"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export function Glyph(props: { readonly kind: string }): JSX.Element {
  const shape = (): JSX.Element =>
    props.kind === 'truth' ? (
      <path d="M12 3A9 9 0 0 1 12 21Z M12 3A9 9 0 0 0 12 21" />
    ) : props.kind === 'order' ? (
      <path d="M4 5H14V8H4ZM4 10.500H18V13.500H4ZM4 16H21V19H4Z" />
    ) : (
      <path d="M12 4A8 8 0 1 0 12 20A8 8 0 1 0 12 4ZM12 8.500A3.5 3.5 0 1 1 12 15.500A3.5 3.5 0 1 1 12 8.500Z" />
    );
  return (
    <svg viewBox="0 0 24 24" class="press-glyph" data-kind={props.kind} aria-hidden="true">
      {shape()}
    </svg>
  );
}

export function Motif(props: { readonly kind: string }): JSX.Element {
  return (
    <svg class="press-motif" viewBox="0 0 220 220" aria-hidden="true" data-kind={props.kind}>
      <circle cx="96" cy="96" r="84" fill="url(#press-dots-red)" />
      {props.kind === 'truth' ? (
        <g>
          <path d="M112 34A78 78 0 0 1 112 190Z" fill="var(--ink-2)" />
          <path
            d="M104 34A78 78 0 0 0 104 190Z"
            fill="none"
            stroke="var(--ink-2)"
            stroke-width="7"
          />
        </g>
      ) : props.kind === 'order' ? (
        <g fill="var(--ink-2)">
          <rect x="66" y="146" width="140" height="34" rx="4" />
          <rect x="84" y="102" width="106" height="34" rx="4" transform="rotate(-4 137 119)" />
          <rect x="104" y="58" width="72" height="34" rx="4" transform="rotate(5 140 75)" />
        </g>
      ) : (
        <g fill="none" stroke="var(--ink-2)" stroke-width="25" stroke-linecap="round">
          <path d="M92 84C92 36 176 34 176 88C176 126 134 122 134 154" />
          <path d="M134 194V195" stroke-width="31" />
        </g>
      )}
    </svg>
  );
}

const Clip = (props: { readonly at: string }): JSX.Element => (
  <g transform={props.at} fill="none" stroke-linecap="round">
    <path
      d="M8 44V13A8 8 0 0 1 26 13V52A13 13 0 0 1 -1 52V20"
      stroke="#1d2b5c"
      stroke-opacity=".18"
      stroke-width="4.5"
      transform="translate(4 5)"
    />
    <path
      d="M8 44V13A8 8 0 0 1 26 13V52A13 13 0 0 1 -1 52V20"
      stroke="#ff5b4d"
      stroke-width="4.5"
    />
    <path d="M9 14A7 7 0 0 1 22 9" stroke="#ffc4bb" stroke-width="1.5" />
  </g>
);

export function DeskArt(): JSX.Element {
  return (
    <svg
      class="press-art"
      viewBox="0 0 970 690"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id="press-grid" width="23" height="23" patternUnits="userSpaceOnUse">
          <path d="M23 0H0V23" fill="none" stroke="#a9cdf0" stroke-width="1" />
        </pattern>
        <pattern
          id="press-dots-red"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(28)"
        >
          <circle cx="4" cy="4" r="2.9" fill="var(--ink-1)" />
        </pattern>
        <linearGradient id="press-light" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="#fff" />
          <stop offset="1" stop-color="#fff" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="press-wood" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color="#ffd45c" />
          <stop offset=".34" stop-color="#ffbe2e" />
          <stop offset=".35" stop-color="#f4a514" />
          <stop offset=".7" stop-color="#f4a514" />
          <stop offset=".71" stop-color="#d98806" />
          <stop offset="1" stop-color="#d98806" />
        </linearGradient>
        <filter id="press-soft" x="-20%" y="-60%" width="140%" height="260%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect width="970" height="690" fill="#eef6fd" />
      <rect width="970" height="690" fill="url(#press-grid)" />
      <path d="M92 0V690" stroke="#ff8d86" stroke-width="1.6" />
      <For each={[72, 345, 618]}>
        {(y) => (
          <g>
            <circle cx="30" cy={y} r="13" fill="#c3d8ea" />
            <path d={\`M17 \${y}A13 13 0 0 1 43 \${y}A14 11 0 0 0 17 \${y}Z\`} fill="#7f9db9" />
          </g>
        )}
      </For>
      <path d="M-40 -20H190L640 690H330Z" fill="url(#press-light)" opacity=".5" />
      <path d="M250 -20H330L780 690H690Z" fill="url(#press-light)" opacity=".42" />
      <g transform="translate(838 34) rotate(62)">
        <path
          d="M-60 10H214L246 22L214 34H-60Z"
          fill="#1d2b5c"
          opacity=".22"
          filter="url(#press-soft)"
          transform="translate(10 -12)"
        />
        <rect x="-84" y="0" width="26" height="24" rx="6" fill="#ff8f9c" />
        <rect x="-62" y="0" width="22" height="24" fill="#c7d2dd" />
        <path d="M-57 0V24M-51 0V24M-45 0V24" stroke="#8ea1b3" stroke-width="2" />
        <rect x="-40" y="0" width="236" height="24" fill="url(#press-wood)" />
        <path d="M196 0L236 12L196 24Q202 18 196 16Q203 12 196 8Q202 6 196 0Z" fill="#f3d3a4" />
        <path d="M224 8.400L236 12L224 15.600Z" fill="#1d2b5c" />
      </g>
      <Clip at="translate(44 344) rotate(24)" />
      <Clip at="translate(96 330) rotate(-38) scale(.86)" />
      <g transform="translate(118 420) rotate(-12)">
        <rect
          x="4"
          y="7"
          width="86"
          height="42"
          rx="7"
          fill="#1d2b5c"
          opacity=".2"
          filter="url(#press-soft)"
        />
        <rect width="86" height="42" rx="7" fill="#fff" />
        <rect width="52" height="42" rx="7" fill="#3255c8" />
        <rect x="44" width="9" height="42" fill="#ff5b4d" />
        <path d="M0 34H86" stroke="#1d2b5c" stroke-opacity=".12" stroke-width="13" />
      </g>
    </svg>
  );
}
`;export{e as default};