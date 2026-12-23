var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, createSignal, onCleanup, Show } from 'solid-js';
import { createFormAction, createTieForm, injectForm } from '@tiekit/form-solid';
import { feedbackOf } from '../plugins/assess';
import styles from './Robot.css?inline';
import { RobotArt } from './Robot/art';
import { robotForm } from './Robot/definition';
import { RobotForm } from './Robot/registry';
import { askHint, closeRobotBench, installGate, openRobotBench } from './Robot/remote';
import type { Tally } from './Robot/server';
import { gateOutput, isGateId, stageAt, type Feedback, type GateId } from './Robot/logic';
import {
  LampCard,
  PanelHeader,
  StageProgress,
  SystemBrief,
  TruthTable,
  WinPanel,
  WorkshopHeader,
} from './Robot/parts';

export default function Robot() {
  const form = createTieForm(robotForm);
  const live = injectForm(form);

  let disposed = false;
  const begin = async (): Promise<void> => {
    const id = await openRobotBench();
    if (disposed) return closeRobotBench(id);
    setSessionId(id);
  };

  const [stage, setStage] = createSignal(0);
  const [won, setWon] = createSignal(false);
  const [feedback, setFeedback] = createSignal<Feedback>();
  const [hintOpen, setHintOpen] = createSignal(false);
  const [hintText, setHintText] = createSignal('');
  const [sessionId, setSessionId] = createSignal('');
  const [tally, setTally] = createSignal<Tally>({ wrongs: 0, hints: 0, score: 300, stars: 3 });

  void begin();
  onCleanup(() => {
    disposed = true;
    void closeRobotBench(sessionId());
  });

  const gate = (): GateId | undefined => {
    const value = live.value.gate();
    return isGateId(value) ? value : undefined;
  };
  const inputA = (): boolean => live.value.inputA() === true;
  const inputB = (): boolean => live.value.inputB() === true;
  const current = createMemo(() => stageAt(stage()));
  const install = createFormAction(
    form,
    (value) =>
      installGate(sessionId(), {
        gate: value.gate,
        inputA: value.inputA === true,
        inputB: value.inputB === true,
      }),
    {
      onOutcome: (outcome) => {
        if (won()) return;
        if (!outcome.ok) {
          const wrong = feedbackOf(outcome.issues, 'gate');
          const chosen = live.value.gate();
          if (wrong === undefined || !isGateId(chosen)) return;
          setTally((value) => ({ ...value, wrongs: wrong.wrongs }));
          setFeedback({ tone: 'bad', text: wrong.message });
          return;
        }
        const active = current();
        const installed = outcome.result;
        setTally(installed.tally);
        if (installed.won) {
          setStage(3);
          setWon(true);
          setFeedback(undefined);
          setHintOpen(false);
          return;
        }
        form.reset();
        setStage(installed.stage);
        setHintOpen(false);
        const upcoming = stageAt(installed.stage);
        setFeedback({
          tone: 'good',
          text: \`\${active.label} repaired. \${upcoming.label} is next — check its target column.\`,
        });
      },
    },
  );
  const liveOutput = (a: boolean, b: boolean): boolean | undefined => {
    const chosen = gate();
    return chosen === undefined ? undefined : gateOutput(chosen, a, b);
  };

  const toggleHint = async (): Promise<void> => {
    if (hintOpen()) {
      setHintOpen(false);
      return;
    }
    const revealed = await askHint(sessionId());
    if (revealed === undefined) return;
    setHintText(revealed.hint);
    setTally(revealed.tally);
    setHintOpen(true);
  };

  const replay = (): void => {
    void closeRobotBench(sessionId());
    void begin();
    form.reset();
    setStage(0);
    setWon(false);
    setFeedback(undefined);
    setHintOpen(false);
    setHintText('');
    setTally({ wrongs: 0, hints: 0, score: 300, stars: 3 });
  };

  return (
    <section
      data-showcase="robot"
      class="rbt-stage"
      data-stage={String(stage())}
      data-won={won() ? 'true' : 'false'}
      aria-labelledby="rbt-title"
    >
      <style>{styles}</style>

      <div class="rbt-workshop">
        <WorkshopHeader stage={stage()} />
        <RobotArt stage={stage()} gate={gate()} />
        <p class="rbt-bench-caption">
          <span class="rbt-caption-dot" aria-hidden="true" />
          Milo waits on the bench. Repair one system at a time.
        </p>
      </div>

      <RobotForm
        form={form}
        idPrefix="rbt"
        action={install}
        layoutStyle="none"
        class={won() ? 'rbt-panel is-won' : 'rbt-panel'}
      >
        <PanelHeader stage={stage()} won={won()} />
        <StageProgress stage={stage()} won={won()} />

        <Show
          when={!won()}
          fallback={
            <WinPanel
              score={tally().score}
              stars={tally().stars}
              wrongCount={tally().wrongs}
              hintCount={tally().hints}
              onReplay={replay}
            />
          }
        >
          <SystemBrief stage={stage()} system={current().system} story={current().story} />

          <LampCard
            gate={gate()}
            inputA={inputA()}
            inputB={inputB()}
            output={liveOutput(inputA(), inputB())}
          />

          <TruthTable stageIndex={stage()} gate={gate()} inputA={inputA()} inputB={inputB()} />

          <Show when={feedback()}>
            {(message) => (
              <p class={\`rbt-feedback is-\${message().tone}\`} role="status" aria-live="polite">
                <span class="rbt-feedback-mark" aria-hidden="true">
                  {message().tone === 'good' ? '✓' : message().tone === 'bad' ? '!' : '?'}
                </span>
                <span>{message().text}</span>
              </p>
            )}
          </Show>

          <Show when={hintOpen()}>
            <p role="status" class="rbt-hint-note" id="rbt-hint-note">
              <strong>Hint:</strong> {hintText()}
            </p>
          </Show>

          <div class="rbt-actions">
            <button type="submit" class="rbt-install" disabled={install.pending}>
              Install gate &amp; test
            </button>
            <button
              type="button"
              class="rbt-hint-button"
              aria-expanded={hintOpen() ? 'true' : 'false'}
              aria-controls={hintOpen() ? 'rbt-hint-note' : undefined}
              onClick={() => void toggleHint()}
            >
              {hintOpen() ? 'Hide hint' : 'Hint'}
            </button>
          </div>
        </Show>
      </RobotForm>
    </section>
  );
}
`;export{e as default};