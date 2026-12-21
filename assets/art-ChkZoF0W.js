var e=`/** @jsxImportSource @solidjs/web */
import { Match, Switch } from 'solid-js';

export function FuelArt(props: { readonly kind: string }) {
  return (
    <svg class="srv-icon" viewBox="0 0 44 44" aria-hidden="true">
      <Switch>
        <Match when={props.kind === 'coffee'}>
          <path
            d="M9 16h21v10a9 9 0 0 1-9 9h-3a9 9 0 0 1-9-9V16Z"
            fill="#fffaf0"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linejoin="round"
          />
          <path
            d="M30 19h4a5 5 0 0 1 0 10h-4"
            fill="none"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linecap="round"
          />
          <path
            d="M15 10c-2 2 2 3 0 5M22 9c-2 2 2 3 0 5"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
        </Match>
        <Match when={props.kind === 'tea'}>
          <path d="M8 14h24v4H8z" fill="currentColor" />
          <path
            d="M12 18h16v11a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7V18Z"
            fill="#fffaf0"
            stroke="currentColor"
            stroke-width="2.4"
          />
          <path
            d="M28 22h3a4 4 0 0 1 0 8h-3"
            fill="none"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linecap="round"
          />
          <path
            d="M25 10c-4 1-5 4-5 7"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
          <circle cx="37" cy="8" r="2" fill="currentColor" />
        </Match>
        <Match when={props.kind === 'walk'}>
          <path
            d="M10 34c6-9 14-9 17-17 2-5 8-7 11-5"
            fill="none"
            stroke="currentColor"
            stroke-width="2.6"
            stroke-linecap="round"
            stroke-dasharray="1 6"
          />
          <path d="M7 32h10l2 6h-6l-2-3H7z" fill="currentColor" />
          <path d="M21 32h12l2 6h-8l-2-3h-4z" fill="currentColor" />
          <circle cx="22" cy="12" r="4" fill="currentColor" />
          <path d="M22 17v7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
        </Match>
        <Match when={props.kind === 'chaos'}>
          <path
            d="M23 5 9 25h11l-2 14 16-22H23l0-12Z"
            fill="currentColor"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <circle cx="36" cy="12" r="2.4" fill="currentColor" />
          <circle cx="7" cy="13" r="2" fill="currentColor" />
        </Match>
      </Switch>
    </svg>
  );
}

export function StyleArt(props: { readonly kind: string }) {
  return (
    <svg class="srv-icon srv-icon--small" viewBox="0 0 32 32" aria-hidden="true">
      <Switch>
        <Match when={props.kind === 'focus'}>
          <path
            d="M6 12a10 10 0 0 1 20 0v6a5 5 0 0 1-5 5h-2v-14"
            fill="none"
            stroke="currentColor"
            stroke-width="2.3"
            stroke-linecap="round"
          />
          <rect x="4" y="14" width="6" height="10" rx="3" fill="currentColor" />
          <rect x="22" y="14" width="6" height="10" rx="3" fill="currentColor" />
        </Match>
        <Match when={props.kind === 'room'}>
          <circle cx="10" cy="12" r="4" fill="currentColor" />
          <circle cx="22" cy="10" r="3" fill="currentColor" />
          <path
            d="M3 26c1-5 4-7 7-7s6 2 7 7M17 26c1-4 3-6 6-6s5 2 6 6"
            fill="none"
            stroke="currentColor"
            stroke-width="2.3"
            stroke-linecap="round"
          />
        </Match>
        <Match when={props.kind === 'mix'}>
          <path
            d="M5 22c3-10 12-12 16-5 3 5 7 1 7-5"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
          />
          <circle cx="8" cy="10" r="3" fill="currentColor" />
          <circle cx="24" cy="23" r="3" fill="currentColor" />
        </Match>
      </Switch>
    </svg>
  );
}

export function SurveyArt() {
  return (
    <div class="srv-art" aria-hidden="true">
      <svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg">
        <circle cx="252" cy="94" r="64" fill="#2545ff" />
        <circle cx="252" cy="94" r="44" fill="#fffaf0" />
        <circle cx="238" cy="86" r="5" fill="#161616" />
        <circle cx="272" cy="86" r="5" fill="#161616" />
        <path
          d="M234 106c8 10 28 10 36 0"
          fill="none"
          stroke="#161616"
          stroke-width="4"
          stroke-linecap="round"
        />
        <path
          d="M32 168c18-36 42-36 58 0 16-36 42-36 58 0 16-36 40-36 58 0"
          fill="none"
          stroke="#161616"
          stroke-width="7"
          stroke-linecap="round"
        />
        <path
          d="M26 200c22-22 44-22 64 0 20-22 42-22 64 0 20-22 42-22 64 0"
          fill="none"
          stroke="#ff6b6b"
          stroke-width="5"
          stroke-linecap="round"
        />
        <path
          d="M74 44 86 20l12 24 22 4-17 14 5 23-22-12-22 12 5-23-17-14z"
          fill="#7de2c3"
          stroke="#161616"
          stroke-width="2.6"
          stroke-linejoin="round"
        />
        <circle cx="314" cy="176" r="13" fill="#ff6b6b" stroke="#161616" stroke-width="2.4" />
        <path d="M38 98h26M51 85v26" stroke="#161616" stroke-width="3.5" stroke-linecap="round" />
      </svg>
      <span class="srv-sticker srv-sticker--note">No wrong answers</span>
    </div>
  );
}

export function ResultArt() {
  return (
    <div class="srv-result-art" aria-hidden="true">
      <svg viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg">
        <circle cx="44" cy="48" r="28" fill="#ffd23f" stroke="#161616" stroke-width="3" />
        <path
          d="M32 44h4M52 44h4M34 56c6 7 14 7 20 0"
          fill="none"
          stroke="#161616"
          stroke-width="3"
          stroke-linecap="round"
        />
        <path
          d="M92 72c12-30 28-30 38 0 12-30 28-30 38 0"
          fill="none"
          stroke="#2545ff"
          stroke-width="5"
          stroke-linecap="round"
        />
        <path
          d="M146 18l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"
          fill="#ff6b6b"
          stroke="#161616"
          stroke-width="2"
          stroke-linejoin="round"
        />
      </svg>
    </div>
  );
}
`;export{e as default};