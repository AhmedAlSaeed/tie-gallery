var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import { ArrowIcon, ProblemClue, VaultSeal } from './art';
import type { Problem, Solved } from './logic';

export function VaultHeader(props: { unlocked: number; score: number; onReset: () => void }) {
  return (
    <header class="vlt-top">
      <div class="vlt-brand">
        <VaultSeal />
        <div class="vlt-brand-copy">
          <span class="vlt-kicker">Mathematics Examination · Escape Room 04</span>
          <h2 id="vlt-title" class="vlt-title">
            The Axiom Vault
          </h2>
        </div>
      </div>

      <div class="vlt-stats">
        <div class="vlt-chip" aria-label={\`\${props.unlocked} of 4 tumblers unlocked\`}>
          <span>Locks</span>
          <span class="vlt-pips" aria-hidden="true">
            <For each={[0, 1, 2, 3]}>
              {(index) => <span class={props.unlocked > index ? 'vlt-pip is-lit' : 'vlt-pip'} />}
            </For>
          </span>
          <strong>{props.unlocked}/4</strong>
        </div>
        <div class="vlt-chip" aria-label={\`Score \${props.score} of 100\`}>
          <span>Score</span>
          <strong>{String(props.score).padStart(3, '0')}</strong>
        </div>
        <button type="button" class="vlt-reset" onClick={props.onReset}>
          New vault
        </button>
      </div>
    </header>
  );
}

export function VaultFinal(props: {
  score: number;
  rating: string;
  records: readonly Solved[];
  firstTryCount: number;
  onReplay: () => void;
  onReplayRef: (element: HTMLButtonElement) => void;
}) {
  return (
    <div class="vlt-final" role="status" aria-live="polite">
      <span class="vlt-kicker">All four tumblers surrendered</span>
      <h3 class="vlt-final-title">The vault swings open</h3>
      <div class="vlt-final-score" aria-label={\`Final score \${props.score} of 100\`}>
        <strong>{props.score}</strong>
        <span>/ 100</span>
      </div>
      <p class="vlt-rating">{props.rating}</p>
      <ul class="vlt-breakdown" aria-label="Lock breakdown">
        <For each={props.records}>
          {(record, index) => (
            <li>
              <span class="vlt-bd-no">{index() + 1}</span>
              <span class="vlt-bd-copy">
                <strong>{record.label}</strong>
                <small>
                  {record.attempts === 0 ? 'First try' : \`\${record.attempts + 1} tries\`} · answer{' '}
                  {record.answer}
                </small>
              </span>
              <b>+{record.award}</b>
            </li>
          )}
        </For>
      </ul>
      <p class="vlt-final-note">
        {props.firstTryCount}/4 first-try locks solved. Replay deals a fresh set of randomized
        problems.
      </p>
      <button
        type="button"
        class="vlt-replay"
        ref={(element) => {
          props.onReplayRef(element);
        }}
        onClick={props.onReplay}
      >
        Replay · new problems
      </button>
    </div>
  );
}

export function VaultWorked(props: {
  label: string;
  award: number;
  steps: readonly string[];
  final: boolean;
  onNext: () => void;
  onNextRef: (element: HTMLButtonElement) => void;
}) {
  return (
    <div class="vlt-right" role="status" aria-live="polite">
      <div class="vlt-right-head">
        <h4 class="vlt-explain-title">Worked explanation · {props.label}</h4>
        <span class="vlt-award">{props.award} pts</span>
      </div>
      <ol class="vlt-steps">
        <For each={props.steps}>{(step) => <li>{step}</li>}</For>
      </ol>
      <button
        type="button"
        class="vlt-next"
        ref={(element) => {
          props.onNextRef(element);
        }}
        onClick={props.onNext}
      >
        {props.final ? 'Swing the vault open' : 'Next tumbler'}
        <ArrowIcon />
      </button>
    </div>
  );
}

export function VaultPrompt(props: {
  unlocked: number;
  label: string;
  prompt: string;
  problem: Problem;
}) {
  return (
    <>
      <div class="vlt-console-top">
        <span class="vlt-step">
          Tumbler {String(Math.min(props.unlocked + 1, 4)).padStart(2, '0')} / 04
        </span>
        <span class="vlt-kind">{props.label}</span>
      </div>

      <h3 class="vlt-question" id="vlt-prompt">
        {props.prompt}
      </h3>

      <ProblemClue problem={props.problem} />
    </>
  );
}
`;export{e as default};