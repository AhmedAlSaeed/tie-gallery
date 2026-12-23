var e=`/** @jsxImportSource @solidjs/web */
import { Show } from 'solid-js';
import { ResultArt, SurveyArt } from './art';
import type { InferActionResult } from '@tiekit/form';
import type { survey } from './definition';

export function SurveyIntro() {
  return (
    <div class="srv-left">
      <div class="srv-topline">
        <span class="srv-dot" aria-hidden="true" />
        <span>The Good Day Survey</span>
        <span class="srv-chip">2 min · 3 questions</span>
      </div>

      <div class="srv-hero">
        <span class="srv-sticker srv-sticker--star" aria-hidden="true">
          ★
        </span>
        <h2 id="srv-title" class="srv-title">
          What makes a <span class="srv-highlight">good day</span> for you?
        </h2>
        <p class="srv-lede">A tiny quiz about your morning, your table and your best ideas.</p>
      </div>

      <SurveyArt />

      <div class="srv-left-foot">
        <span>Field notes · Vol. 03</span>
        <span>Made for curious people</span>
      </div>
    </div>
  );
}

export function SurveyResultPanel(props: {
  readonly result: InferActionResult<typeof survey, 'profile'>;
  readonly onReset: () => void;
  readonly ref?: (element: HTMLElement) => void;
}) {
  return (
    <div
      ref={props.ref}
      class="srv-result"
      role="group"
      aria-labelledby="srv-done-kicker srv-done-title"
    >
      <div class="srv-confetti" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <span id="srv-done-kicker" class="srv-eyebrow">
        Your good-day profile
      </span>
      <h3 id="srv-done-title">{props.result.title}</h3>
      <p class="srv-result-blurb">{props.result.blurb}</p>
      <div class="srv-result-tags">
        <span>{props.result.fuel}</span>
        <span>{props.result.style}</span>
      </div>
      <Show when={props.result.note}>
        {(text) => (
          <div class="srv-result-note">
            <span>You would make easier</span>
            <p>{text()}</p>
          </div>
        )}
      </Show>
      <ResultArt />
      <button class="srv-again" type="button" onClick={props.onReset}>
        Take it again
      </button>
    </div>
  );
}
`;export{e as default};