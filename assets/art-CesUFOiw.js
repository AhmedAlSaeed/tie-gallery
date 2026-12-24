var e=`/** @jsxImportSource @solidjs/web */
import { Match, Switch } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Service } from './logic';

export function StampArt(props: { readonly service: Service }): JSX.Element {
  return (
    <svg class="am-stamp-art" viewBox="0 0 60 72" data-service={props.service} aria-hidden="true">
      <rect x="5" y="5" width="50" height="62" rx="2" class="am-stamp-ground" />
      <Switch>
        <Match when={props.service === 'surface'}>
          <path d="M10 46Q20 40 30 46T50 46V60H10Z" fill="#fff" opacity=".35" />
          <path d="M14 42H46L41 50H19Z" fill="#fff" />
          <path d="M29 16V40M31 18L44 38H31Z" fill="#fff" stroke="#fff" stroke-width="2.4" />
          <path d="M27 22L18 38H27Z" fill="#fff" opacity=".7" />
        </Match>
        <Match when={props.service === 'air'}>
          <circle cx="42" cy="20" r="7" fill="#fff" opacity=".4" />
          <path
            d="M10 42L50 24L44 34L50 44L38 40L30 54L28 42L16 46Z"
            fill="#fff"
            stroke="#fff"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path d="M10 58H28M34 58H50" stroke="#fff" stroke-width="2" opacity=".6" />
        </Match>
        <Match when={props.service === 'express'}>
          <path d="M34 12L16 40H28L24 60L44 30H32Z" fill="#fff" />
          <path
            d="M10 22H20M10 30H16M44 46H50M40 54H50"
            stroke="#fff"
            stroke-width="2"
            opacity=".6"
          />
        </Match>
      </Switch>
    </svg>
  );
}

export function Dial(props: { readonly turn: number }): JSX.Element {
  return (
    <svg class="am-dial" viewBox="0 0 200 150" aria-hidden="true">
      <path d="M22 150V132Q22 112 46 112H154Q178 112 178 132V150Z" class="am-scale-foot" />
      <rect x="92" y="84" width="16" height="34" class="am-scale-neck" />
      <path d="M28 20H172L158 34H42Z" class="am-scale-pan" />
      <rect x="20" y="12" width="160" height="9" rx="4.5" class="am-scale-rim" />
      <circle cx="100" cy="92" r="46" class="am-scale-face" />
      <g class="am-scale-ticks">
        <path d="M100 52V60M134.600 72L127.700 76M65.400 72L72.300 76M140 92H132M60 92H68M134.600 112L127.700 108M65.400 112L72.300 108" />
      </g>
      <g
        style={{ transform: \`rotate(\${props.turn}deg)\`, 'transform-origin': '100px 92px' }}
        class="am-needle"
      >
        <path d="M100 92V56" />
      </g>
      <circle cx="100" cy="92" r="6" class="am-scale-hub" />
    </svg>
  );
}

export function Postmark(props: { readonly city: string; readonly day: string }): JSX.Element {
  return (
    <svg class="am-postmark" viewBox="0 0 230 110" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="3">
        <circle cx="55" cy="55" r="48" />
        <circle cx="55" cy="55" r="33" />
        <path d="M108 30Q128 20 148 30T188 30T228 30M108 46Q128 36 148 46T188 46T228 46M108 62Q128 52 148 62T188 62T228 62M108 78Q128 68 148 78T188 78T228 78" />
      </g>
      <text x="55" y="50" text-anchor="middle" class="am-postmark-city">
        {props.city}
      </text>
      <text x="55" y="68" text-anchor="middle" class="am-postmark-day">
        {props.day}
      </text>
    </svg>
  );
}
`;export{e as default};