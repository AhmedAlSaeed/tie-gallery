var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Fruit } from './data';

const ring = [0, 45, 90, 135, 180, 225, 270, 315];

const chunks: Readonly<Record<Fruit, () => JSX.Element>> = {
  berry: () => (
    <g>
      <path
        d="M0 -15C10 -19 18 -10 15 0C12 10 5 17 0 18C-5 17 -12 10 -15 0C-18 -10 -10 -19 0 -15Z"
        fill="#ef4a63"
      />
      <path
        d="M0 -9C6 -12 11 -6 9 0C7 7 3 12 0 12C-3 12 -7 7 -9 0C-11 -6 -6 -12 0 -9Z"
        fill="#ffb3ad"
      />
      <path d="M0 -6V8M-4 -4L-3 4M4 -4L3 4" stroke="#fff" stroke-width="1.8" />
    </g>
  ),
  mango: () => (
    <g>
      <rect x="-12" y="-11" width="24" height="22" rx="6" fill="#ffc93f" />
      <path d="M-12 -5Q-12 -11 -6 -11H6Q12 -11 12 -5L6 -4H-7Z" fill="#fff0a6" />
    </g>
  ),
  kiwi: () => (
    <g>
      <circle r="15" fill="#6b4a1c" />
      <circle r="13.4" fill="#a9df3b" />
      <circle r="5" fill="#f4f9c9" />
      <For each={ring}>
        {(turn) => (
          <ellipse cy="-8" rx="1.3" ry="2.5" fill="#2a1a10" transform={\`rotate(\${turn})\`} />
        )}
      </For>
    </g>
  ),
  oat: () => (
    <g>
      <ellipse rx="12" ry="7.6" fill="#dcae6a" />
      <ellipse rx="10" ry="5.6" cy="-1" fill="#f3d199" />
      <path d="M-8 -1H8" stroke="#b98242" stroke-width="1.6" />
    </g>
  ),
};

export const Chunk = (props: { readonly fruit: Fruit }): JSX.Element => (
  <g stroke-linecap="round" fill="none">
    {chunks[props.fruit]()}
  </g>
);

const icons: Readonly<Record<Fruit, () => JSX.Element>> = {
  berry: () => (
    <g>
      <path
        d="M24 15C33 8 45 15 42 27C39 38 29 46 24 46C19 46 9 38 6 27C3 15 15 8 24 15Z"
        fill="#ff3f5e"
      />
      <path d="M8 20C10 13 17 11 22 14C15 16 11 21 11 28C9 26 7 23 8 20Z" fill="#ff93a0" />
      <path d="M24 16L12 14L18 9L17 3L24 8L31 3L30 9L36 14Z" fill="#7ddb2a" />
      <path d="M17 25V27M31 25V27M24 30V32M18 35V36M30 35V36" stroke="#ffe08a" stroke-width="2.6" />
    </g>
  ),
  mango: () => (
    <g>
      <path d="M36 8C48 18 44 40 27 44C12 47 2 35 8 23C13 13 25 0 36 8Z" fill="#ffab1a" />
      <path d="M36 8C48 18 44 40 27 44C36 34 38 20 36 8Z" fill="#ff5a3c" />
      <path d="M12 25C15 17 22 11 28 10" stroke="#ffe79c" stroke-width="4.4" />
      <path d="M36 9Q35 3 42 2Q43 8 36 9Z" fill="#7ddb2a" />
    </g>
  ),
  kiwi: () => (
    <g transform="translate(24 25) scale(1.4)">
      <circle r="15" fill="#6b4a1c" />
      <circle r="13.2" fill="#a9df3b" />
      <circle r="5" fill="#f4f9c9" />
      <For each={ring}>
        {(turn) => (
          <ellipse cy="-8" rx="1.3" ry="2.5" fill="#2a1a10" transform={\`rotate(\${turn})\`} />
        )}
      </For>
      <path d="M-10 -5A11 11 0 0 1 -3 -10.5" stroke="#e9ffb0" stroke-width="2" />
    </g>
  ),
  oat: () => (
    <g>
      <path d="M12 14L16 4H33L37 14V42Q37 46 33 46H16Q12 46 12 42Z" fill="#fffdf6" />
      <path d="M29 4H33L37 14V42Q37 46 33 46H29Z" fill="#e6cfa6" />
      <path d="M12 14H37" stroke="#34062a" stroke-width="2" />
      <path
        d="M24 40V22M24 27Q17 26 17 20Q24 20 24 27Q31 26 31 20Q24 20 24 27M24 35Q17 34 17 28Q24 28 24 35Q31 34 31 28Q24 28 24 35"
        fill="#ffb52e"
        stroke="#c47a10"
        stroke-width="1.6"
      />
    </g>
  ),
};

export const FruitIcon = (props: { readonly fruit: Fruit }): JSX.Element => (
  <svg
    viewBox="0 0 48 50"
    aria-hidden="true"
    fill="none"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    {icons[props.fruit]()}
  </svg>
);
`;export{e as default};