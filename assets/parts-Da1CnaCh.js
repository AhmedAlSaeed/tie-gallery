var e=`/** @jsxImportSource @solidjs/web */
import { Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { SpringRig } from './art';
import type { Marked, Verdict } from './data';
import { formatAnswer, type Bench } from './logic';

export function Bench(props: { readonly bench: Bench }): JSX.Element {
  const bench = props.bench;
  return (
    <div class="spl-bench">
      <header class="spl-bench-head">
        <div>
          <p class="spl-kicker">Physics · Unit 04 · Simple harmonic motion</p>
          <h2 id="spl-title" class="spl-title">
            Spring <span>Lab</span>
          </h2>
        </div>
        <div class="spl-stamp" aria-hidden="true">
          <span>EXP 04</span>
          <span>Rig B</span>
        </div>
      </header>

      <div class="spl-figure-wrap">
        <div class="spl-figure-note spl-figure-note--left" aria-hidden="true">
          g = 9.8 m/s²
        </div>
        <div class="spl-figure-note spl-figure-note--right" aria-hidden="true">
          scale · 1 tick = 1 cm
        </div>
        <SpringRig
          spring={bench.spring()}
          massTransform={bench.massTransform()}
          rigRef={bench.rigRef}
        />
      </div>

      <div class="spl-controls" role="group" aria-label="Bench controls">
        <label class="spl-control" for="spl-mass">
          <span class="spl-control-head">
            <span>Mass m</span>
            <output for="spl-mass">{bench.mass().toFixed(2)} kg</output>
          </span>
          <input
            id="spl-mass"
            type="range"
            min="0.2"
            max="1.6"
            step="0.05"
            value={bench.mass()}
            onInput={(event) => bench.setMass(Number(event.currentTarget.value))}
          />
        </label>
        <label class="spl-control" for="spl-stiffness">
          <span class="spl-control-head">
            <span>Stiffness k</span>
            <output for="spl-stiffness">{bench.stiffness().toFixed(0)} N/m</output>
          </span>
          <input
            id="spl-stiffness"
            type="range"
            min="25"
            max="100"
            step="5"
            value={bench.stiffness()}
            onInput={(event) => bench.setStiffness(Number(event.currentTarget.value))}
          />
        </label>
        <label class="spl-control" for="spl-damping">
          <span class="spl-control-head">
            <span>Damping ζ</span>
            <output for="spl-damping">{bench.damping().toFixed(2)}</output>
          </span>
          <input
            id="spl-damping"
            type="range"
            min="0"
            max="0.3"
            step="0.02"
            value={bench.damping()}
            onInput={(event) => bench.setDamping(Number(event.currentTarget.value))}
          />
        </label>
        <button
          class="spl-pause"
          type="button"
          aria-pressed={bench.paused() ? 'true' : 'false'}
          disabled={bench.reduced()}
          onClick={() => bench.setPaused((value) => !value)}
        >
          <Show when={!bench.reduced()} fallback="Reduced motion">
            {bench.paused() ? 'Resume' : 'Pause'}
          </Show>
        </button>
      </div>

      <div class="spl-readouts" role="group" aria-label="Live readings">
        <div class="spl-readout">
          <span>Load F = mg</span>
          <strong>{bench.force().toFixed(2)} N</strong>
        </div>
        <div class="spl-readout">
          <span>Extension x = F/k</span>
          <strong>{bench.extensionCm().toFixed(1)} cm</strong>
        </div>
        <div class="spl-readout">
          <span>{bench.damping() ? 'Damped period' : 'Period T = 2π√(m/k)'}</span>
          <strong>{bench.period().toFixed(2)} s</strong>
        </div>
      </div>
    </div>
  );
}

export function PaperHead(): JSX.Element {
  return (
    <header class="spl-paper-head">
      <div class="spl-paper-top">
        <span>Physics · Practical Exam</span>
        <span>Set B · 3 questions</span>
      </div>
      <h3 class="spl-paper-title">Spring oscillator</h3>
      <div class="spl-scenario">
        <span class="spl-scenario-label">Exam bench</span>
        <p>
          A <strong>0.90 kg</strong> mass hangs from an ideal spring of stiffness{' '}
          <strong>k = 45 N/m</strong>. Take <strong>g = 9.8 m/s²</strong>. The mass is pulled down
          and released, and damping is negligible.
        </p>
      </div>
    </header>
  );
}

export function QuestionFeedback(props: { readonly verdict: Verdict }): JSX.Element {
  const verdict = () => props.verdict;
  return (
    <div class="spl-feedback" data-ok={verdict().ok ? 'true' : 'false'}>
      <div class="spl-feedback-head">
        <span class="spl-feedback-mark" aria-hidden="true">
          {verdict().ok ? '✓' : '✕'}
        </span>
        <strong>{verdict().ok ? 'Correct' : 'Not quite'}</strong>
        <span class="spl-feedback-score">+{verdict().ok ? '1' : '0'} mark</span>
      </div>
      <p>{verdict().feedback}</p>
      <p class="spl-feedback-answer">
        Your answer {formatAnswer(verdict().yours)} {verdict().unit} · expected{' '}
        {verdict().expectedDisplay} {verdict().unit}
      </p>
      <div class="spl-derivation">
        <span>Derivation</span>
        <code>{verdict().derivation}</code>
      </div>
    </div>
  );
}

export function ResultPanel(props: { readonly result: Marked }): JSX.Element {
  const result = () => props.result;
  return (
    <div class="spl-result" role="status" aria-live="polite">
      <div class="spl-result-score">
        <span>Score</span>
        <strong>
          {result().score}
          <small>/{result().total}</small>
        </strong>
      </div>
      <div class="spl-result-copy">
        <p>
          {result().passed ? 'Pass' : 'Needs another pass'} · {result().percent}% · attempt{' '}
          {result().attempt}
        </p>
        <span>
          {result().passed
            ? 'Pass mark is 2 of 3. Review each derivation above.'
            : 'Pass mark is 2 of 3. Check the worked derivations and retry.'}
        </span>
      </div>
    </div>
  );
}
`;export{e as default};