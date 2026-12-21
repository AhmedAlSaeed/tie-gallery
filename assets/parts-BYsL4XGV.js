var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import { RobotBrandMark, RobotWinBadge } from './art';
import { gateOutput, POWER_LABELS, ROWS, STAGES, targetFor, type GateId } from './logic';

export function WorkshopHeader(props: { stage: number }) {
  return (
    <div class="rbt-workshop-head">
      <div class="rbt-brand">
        <span class="rbt-brand-mark" aria-hidden="true">
          <RobotBrandMark />
        </span>
        <span>
          <strong>Tinker &amp; Tin</strong>
          <small>Toy repair workshop · Bay 07</small>
        </span>
      </div>
      <div class="rbt-power" aria-label={\`Robot power \${props.stage} of 3\`}>
        <span class="rbt-power-label">Power</span>
        <span class="rbt-power-pips" aria-hidden="true">
          <i class={props.stage >= 1 ? 'is-on' : ''} />
          <i class={props.stage >= 2 ? 'is-on' : ''} />
          <i class={props.stage >= 3 ? 'is-on' : ''} />
        </span>
        <strong>{POWER_LABELS[Math.min(props.stage, 3)]}</strong>
      </div>
    </div>
  );
}

export function PanelHeader(props: { stage: number; won: boolean }) {
  return (
    <header class="rbt-panel-head">
      <span class="rbt-kicker">Logic lab · Stage {Math.min(props.stage + 1, 3)} of 3</span>
      <h2 id="rbt-title">{props.won ? 'Milo is awake!' : 'Wake Milo.'}</h2>
      <p class="rbt-sub">
        {props.won
          ? 'Every circuit sings. Milo waves hello from the workbench.'
          : 'Pick a gate, flip the test switches and match the target truth table.'}
      </p>
    </header>
  );
}

export function StageProgress(props: { stage: number; won: boolean }) {
  const stageDone = (index: number): boolean => props.won || index < props.stage;
  const stageCurrent = (index: number): boolean => !props.won && index === props.stage;
  return (
    <ol class="rbt-stages" aria-label="Repair progress">
      <For each={STAGES}>
        {(item, index) => (
          <li
            class={\`rbt-stage-step\${stageDone(index()) ? ' is-done' : ''}\${stageCurrent(index()) ? ' is-current' : ''}\`}
            aria-current={stageCurrent(index()) ? 'step' : undefined}
          >
            <span class="rbt-step-dot" aria-hidden="true">
              {stageDone(index()) ? '✓' : index() + 1}
            </span>
            <span>{item.label}</span>
          </li>
        )}
      </For>
    </ol>
  );
}

export function WinPanel(props: {
  score: number;
  stars: number;
  wrongCount: number;
  hintCount: number;
  onReplay: () => void;
}) {
  return (
    <section class="rbt-win" aria-live="polite">
      <div class="rbt-win-badge" aria-hidden="true">
        <RobotWinBadge />
      </div>
      <p class="rbt-win-kicker">Repair complete</p>
      <h3>All three systems online.</h3>
      <div class="rbt-win-stars" role="img" aria-label={\`\${props.stars} out of 3 stars\`}>
        <For each={[1, 2, 3]}>
          {(value) => <span class={props.stars >= value ? 'is-on' : ''}>★</span>}
        </For>
      </div>
      <p class="rbt-win-score">
        <strong>{props.score}</strong>
        <span>out of 300 points</span>
      </p>
      <p class="rbt-win-copy">
        {props.stars === 3
          ? 'Clean logic, steady hands. Milo gives a perfect wave.'
          : props.stars === 2
            ? 'Milo is humming happily. A little more table reading earns full marks.'
            : 'Milo is awake! Replay for a tidier repair and a brighter score.'}
      </p>
      <dl class="rbt-win-stats">
        <div>
          <dt>Wrong gates</dt>
          <dd>{props.wrongCount}</dd>
        </div>
        <div>
          <dt>Hints used</dt>
          <dd>{props.hintCount}</dd>
        </div>
        <div>
          <dt>Systems fixed</dt>
          <dd>3 / 3</dd>
        </div>
      </dl>
      <button type="button" class="rbt-replay" onClick={props.onReplay}>
        Replay repair
      </button>
    </section>
  );
}

export function LampCard(props: {
  gate: GateId | undefined;
  inputA: boolean;
  inputB: boolean;
  output: boolean | undefined;
}) {
  return (
    <div class="rbt-lamp-card" data-on={props.output === true ? 'true' : 'false'}>
      <span class="rbt-lamp-kicker">Test lamp</span>
      <div class="rbt-lamp-face" aria-hidden="true">
        <span class="rbt-lamp-bulb">
          <i />
        </span>
      </div>
      <strong>{props.output === undefined ? 'Waiting' : props.output ? 'ON' : 'OFF'}</strong>
      <small>
        {props.gate
          ? \`\${props.gate} · A \${props.inputA ? '1' : '0'} · B \${props.inputB ? '1' : '0'}\`
          : 'Pick a gate to test'}
      </small>
    </div>
  );
}

export function TruthTable(props: {
  stageIndex: number;
  gate: GateId | undefined;
  inputA: boolean;
  inputB: boolean;
}) {
  return (
    <div class="rbt-truth">
      <div class="rbt-truth-head">
        <h3>Truth table</h3>
        <span>Target vs. your gate</span>
      </div>
      <table class="rbt-table">
        <caption>
          Target output for the current system compared with the output of your chosen gate.
        </caption>
        <thead>
          <tr>
            <th scope="col">A</th>
            <th scope="col">B</th>
            <th scope="col">Target</th>
            <th scope="col">Your gate</th>
          </tr>
        </thead>
        <tbody>
          <For each={ROWS}>
            {(row) => {
              const target = (): boolean => targetFor(props.stageIndex, row.a, row.b);
              const actual = (): boolean | undefined =>
                props.gate === undefined ? undefined : gateOutput(props.gate, row.a, row.b);
              const active = (): boolean => props.inputA === row.a && props.inputB === row.b;
              const match = (): boolean => actual() === target();
              return (
                <tr
                  class={\`\${active() ? 'is-active ' : ''}\${actual() !== undefined && match() ? 'is-match ' : ''}\${actual() !== undefined && !match() ? 'is-miss' : ''}\`.trim()}
                >
                  <td>{row.a ? '1' : '0'}</td>
                  <td>{row.b ? '1' : '0'}</td>
                  <td>
                    <span class={\`rbt-bit\${target() ? ' is-one' : ''}\`}>
                      {target() ? '1' : '0'}
                    </span>
                  </td>
                  <td>
                    <span
                      class={\`rbt-bit\${actual() === true ? ' is-one' : ''}\${actual() === undefined ? ' is-empty' : ''}\`}
                    >
                      {actual() === undefined ? '—' : actual() ? '1' : '0'}
                    </span>
                    <span class="rbt-row-mark" aria-hidden="true">
                      {actual() === undefined ? '' : match() ? '✓' : '✕'}
                    </span>
                  </td>
                </tr>
              );
            }}
          </For>
        </tbody>
      </table>
    </div>
  );
}

export function SystemBrief(props: { stage: number; system: string; story: string }) {
  return (
    <div class="rbt-brief">
      <span class="rbt-system-tag">
        <i aria-hidden="true" />
        System {props.stage + 1} · {props.system}
      </span>
      <p>{props.story}</p>
    </div>
  );
}
`;export{e as default};