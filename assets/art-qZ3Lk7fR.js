var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Swatch } from './data';

export function PaletteArt(props: {
  readonly brand: string;
  readonly locked: boolean;
  readonly palette: readonly Swatch[];
}): JSX.Element {
  const hexAt = (index: number): string => props.palette[index]?.hex ?? '#1b1712';
  const inkAt = (index: number): string => props.palette[index]?.ink ?? '#fffaf0';
  return (
    <div class="palette-art">
      <div class="palette-art-head">
        <span class="palette-kicker">COLOUR STUDY / {props.locked ? 'LOCKED' : 'LIVE'}</span>
        <span class="palette-folio">NO. 05</span>
      </div>
      <p class="palette-art-title">{props.brand.trim() || 'Untitled Study'}</p>
      <svg
        class="palette-composition"
        viewBox="0 0 520 350"
        role="img"
        aria-labelledby="palette-art-label"
      >
        <title id="palette-art-label">Abstract composition generated from the live palette</title>
        <defs>
          <pattern id="palette-dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="2.1" fill={hexAt(4)} />
          </pattern>
          <clipPath id="palette-arch-clip">
            <path d="M 58 312 L 58 188 A 116 116 0 0 1 290 188 L 290 312 Z" />
          </clipPath>
        </defs>
        <rect
          x="0"
          y="0"
          width="520"
          height="350"
          rx="14"
          fill="#efe5cf"
          stroke="#1b1712"
          stroke-width="1.5"
        />
        <g stroke="#1b1712" stroke-width="0.6" opacity="0.18">
          <line x1="0" y1="87" x2="520" y2="87" />
          <line x1="0" y1="175" x2="520" y2="175" />
          <line x1="0" y1="262" x2="520" y2="262" />
          <line x1="130" y1="0" x2="130" y2="350" />
          <line x1="260" y1="0" x2="260" y2="350" />
          <line x1="390" y1="0" x2="390" y2="350" />
        </g>
        <path d="M 58 312 L 58 188 A 116 116 0 0 1 290 188 L 290 312 Z" fill={hexAt(0)} />
        <g clip-path="url(#palette-arch-clip)">
          <circle cx="108" cy="262" r="92" fill="url(#palette-dots)" opacity="0.75" />
        </g>
        <circle cx="378" cy="146" r="108" fill={hexAt(1)} opacity="0.9" />
        <circle cx="378" cy="146" r="64" fill={hexAt(2)} opacity="0.92" />
        <circle cx="378" cy="146" r="108" fill="none" stroke="#1b1712" stroke-width="1.5" />
        <path
          d="M 26 310 C 112 258 174 344 258 286 C 330 236 392 304 492 244"
          fill="none"
          stroke={hexAt(3)}
          stroke-width="20"
          stroke-linecap="round"
        />
        <path
          d="M 26 310 C 112 258 174 344 258 286 C 330 236 392 304 492 244"
          fill="none"
          stroke="#1b1712"
          stroke-width="1.2"
          opacity="0.5"
        />
        <path d="M 322 312 L 392 312 L 392 252 Z" fill={hexAt(4)} />
        <path d="M 424 34 L 478 34 L 478 88 Z" fill={hexAt(2)} opacity="0.85" />
        <rect
          x="28"
          y="32"
          width="56"
          height="56"
          fill="none"
          stroke="#1b1712"
          stroke-width="1.5"
          transform="rotate(12 56 60)"
        />
        <path
          d="M 296 44 l 7 16 l 16 7 l -16 7 l -7 16 l -7 -16 l -16 -7 l 16 -7 z"
          fill={hexAt(0)}
          stroke="#1b1712"
          stroke-width="1"
        />
        <g fill={inkAt(0)} font-family="ui-monospace, monospace" font-size="9" letter-spacing="1.5">
          <text x="72" y="300">
            FORM / HUE / TONE
          </text>
        </g>
        <g fill={inkAt(1)} font-family="Georgia, serif" font-size="26" font-style="italic">
          <text x="336" y="153">
            05
          </text>
        </g>
        <g fill="none" stroke="#1b1712" stroke-width="0.8" opacity="0.55">
          <circle cx="58" cy="188" r="10" />
          <circle cx="290" cy="188" r="10" />
          <circle cx="174" cy="72" r="10" />
          <line x1="58" y1="188" x2="174" y2="72" />
          <line x1="174" y1="72" x2="290" y2="188" />
        </g>
      </svg>
      <div class="palette-swatches" aria-label="Live palette swatches">
        <For each={props.palette}>
          {(swatch, index) => (
            <div class="palette-swatch" style={{ background: swatch.hex, color: swatch.ink }}>
              <span class="palette-swatch-index">0{index() + 1}</span>
              <strong>{swatch.name}</strong>
              <code>{swatch.hex.toUpperCase()}</code>
              <small>{swatch.contrast}</small>
            </div>
          )}
        </For>
      </div>
    </div>
  );
}
`;export{e as default};