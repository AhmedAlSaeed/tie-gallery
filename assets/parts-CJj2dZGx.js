var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { type questionAt, type scorecard, toneOf } from './logic';
import { Pixels, Sprite } from './pixels';

export type Verdict = {
  readonly hit: boolean;
  readonly pick: string;
  readonly text: string;
  readonly right: string;
  readonly gain: number;
};

export function BurstAttract(props: { readonly best: number }): JSX.Element {
  return (
    <div class="zap-attract">
      <p class="zap-top">
        <span>High score {props.best}</span>
        <span>1 player</span>
      </p>
      <Pixels text="20 seconds" class="zap-pixels zap-headline" />
      <p class="zap-sub">One tap per sum. Streaks pay more.</p>
    </div>
  );
}

export function BurstPlay(props: {
  readonly question: ReturnType<typeof questionAt>;
  readonly round: number;
  readonly score: number;
  readonly streak: number;
  readonly seconds: number;
  readonly verdict: Verdict | undefined;
}): JSX.Element {
  return (
    <div class="zap-play" data-verdict={props.verdict?.hit === false ? 'miss' : 'hit'}>
      <p class="zap-top">
        <output>Score {props.score}</output>
        <span>{props.seconds} s</span>
      </p>
      <div class="zap-question" aria-live="polite">
        <For each={[props.round]}>{() => <Pixels text={\`\${props.question.text}=?\`} />}</For>
      </div>
      <div class="zap-verdict">
        <Show when={props.verdict} fallback={<span>Hit a button, or keys 1 to 4</span>}>
          {(verdict) => (
            <span data-hit={verdict().hit ? 'true' : 'false'}>
              {verdict().hit
                ? \`\${verdict().text}=\${verdict().right}  +\${verdict().gain}\`
                : \`\${verdict().text}=\${verdict().right}, not \${verdict().pick}\`}
            </span>
          )}
        </Show>
      </div>
      <Show when={props.streak > 1}>
        <strong class="zap-combo">
          <Pixels text={\`×\${props.streak}\`} />
        </strong>
      </Show>
    </div>
  );
}

export function BurstReview(props: {
  readonly card: ReturnType<typeof scorecard>;
  readonly best: number;
}): JSX.Element {
  return (
    <div class="zap-review" role="status">
      <p class="zap-top">
        <span>{props.card.player}, your rank</span>
        <span>High score {props.best}</span>
      </p>
      <div class="zap-rank" style={{ '--tone': toneOf(props.card.player) }}>
        <Sprite name={props.card.player} />
        <Pixels text={props.card.rank} />
      </div>
      <dl>
        <div>
          <dt>Score</dt>
          <dd>{props.card.score}</dd>
        </div>
        <div>
          <dt>Right</dt>
          <dd>
            {props.card.hits} of {props.card.asked}
          </dd>
        </div>
        <div>
          <dt>Best streak</dt>
          <dd>{props.card.best}</dd>
        </div>
      </dl>
      <p class="zap-missed">
        <Show
          when={props.card.missed.length > 0}
          fallback={props.card.asked === 0 ? 'The fuse won. Try again?' : 'Not one miss.'}
        >
          Missed:{' '}
          <For each={props.card.missed.slice(0, 4)}>
            {(miss) => (
              <span>
                {miss.text}={miss.right}
              </span>
            )}
          </For>
        </Show>
      </p>
    </div>
  );
}
`;export{e as default};