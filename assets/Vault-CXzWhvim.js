var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, onCleanup, Show } from 'solid-js';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { feedbackOf } from '../plugins/assess';
import styles from './Vault.css?inline';
import { ClockIcon, VaultDoor } from './Vault/art';
import { vaultForm } from './Vault/client';
import { ROUND } from './Vault/definition';
import { VaultGameContext } from './Vault/fields';
import {
  ratingFor,
  rightOf,
  wrongOf,
  type Problem,
  type Solved,
  type Verdict,
} from './Vault/logic';
import { VaultFinal, VaultHeader, VaultPrompt, VaultWorked } from './Vault/parts';
import { VaultForm } from './Vault/registry';
import { closeVault, openVault as startRound } from './Vault/remote';

export default function Vault() {
  const form = createTieForm(vaultForm);
  const live = injectForm(form);
  const [problems, setProblems] = createSignal<readonly Problem[]>([]);
  const [roundId, setRoundId] = createSignal('');
  const [serverScore, setServerScore] = createSignal(0);
  const [stage, setStage] = createSignal(0);
  const [attempts, setAttempts] = createSignal(0);
  const [records, setRecords] = createSignal<Solved[]>([]);
  const [verdict, setVerdict] = createSignal<Verdict>({ kind: 'idle' });
  const [open, setOpen] = createSignal(false);

  let answerInput: HTMLInputElement | undefined;
  let actionRef: HTMLButtonElement | undefined;
  let replayRef: HTMLButtonElement | undefined;

  const unlocked = (): number => records().length;
  const current = (): Problem => problems()[stage()] ?? problems()[0]!;
  const ready = (): boolean => problems().length > 0;
  const score = (): number => serverScore();
  const firstTryCount = (): number => records().filter((item) => item.attempts === 0).length;
  const view = {
    current,
    setInput: (element: HTMLInputElement) => {
      answerInput = element;
    },
  };

  const focusSoon = (target: () => HTMLElement | undefined): void => {
    setTimeout(() => target()?.focus(), 0);
  };

  const goNext = (): void => {
    if (stage() >= 3 || verdict().kind !== 'right') return;
    setStage((value) => value + 1);
    setAttempts(0);
    setVerdict({ kind: 'idle' });
    form.reset({ answer: '' });
    focusSoon(() => answerInput);
  };

  let disposed = false;
  onCleanup(() => {
    disposed = true;
    if (roundId() !== '') void closeVault(roundId());
  });

  const begin = async (): Promise<void> => {
    const opened = await startRound();
    if (disposed) {
      void closeVault(opened.roundId);
      return;
    }
    setRoundId(opened.roundId);
    form.provide(ROUND.is(opened.roundId));
    setProblems(opened.problems);
  };

  void begin();

  const openVault = (): void => {
    setOpen(true);
    focusSoon(() => replayRef);
  };

  const newVault = (): void => {
    void closeVault(roundId());
    setProblems([]);
    void begin();
    setServerScore(0);
    setStage(0);
    setAttempts(0);
    setRecords([]);
    setVerdict({ kind: 'idle' });
    setOpen(false);
    form.reset({ answer: '' });
    focusSoon(() => answerInput);
  };

  const advance = (): void => {
    if (stage() === 3 && rightOf(verdict()) !== undefined) openVault();
    else goNext();
  };

  return (
    <section
      class={open() ? 'vlt-stage is-open' : 'vlt-stage'}
      aria-labelledby="vlt-title"
      data-open={open() ? 'true' : 'false'}
    >
      <style>{styles}</style>

      <VaultHeader unlocked={unlocked()} score={score()} onReset={newVault} />

      <div class="vlt-body">
        <VaultDoor open={open()} unlocked={unlocked()} score={score()} />

        <div class="vlt-console">
          <Show
            when={!open()}
            fallback={
              <VaultFinal
                score={score()}
                rating={ratingFor(score())}
                records={records()}
                firstTryCount={firstTryCount()}
                onReplay={newVault}
                onReplayRef={(element) => {
                  replayRef = element;
                }}
              />
            }
          >
            <Show when={ready()} fallback={<p class="vlt-note">Locking the vault…</p>}>
              <VaultPrompt
                unlocked={unlocked()}
                label={current().label}
                prompt={current().prompt}
                problem={current()}
              />

              <Show when={verdict().kind !== 'right'}>
                <VaultGameContext value={view}>
                  <VaultForm
                    form={form}
                    idPrefix="vlt"
                    action="unlock"
                    layoutStyle="none"
                    class="vlt-form"
                    onSubmitted={(outcome) => {
                      if (open() || verdict().kind === 'right') return;
                      if (!outcome.ok) {
                        const feedback = feedbackOf(outcome.issues, 'answer');
                        if (feedback !== undefined && feedback.code !== 'assess.expired') {
                          setVerdict({
                            kind: 'wrong',
                            text: feedback.message,
                            counted: feedback.counted,
                          });
                          setAttempts(feedback.wrongs);
                        }
                        focusSoon(() => answerInput);
                        return;
                      }
                      const reply = outcome.result;
                      setServerScore(reply.score);
                      setRecords((items) => [
                        ...items,
                        {
                          label: reply.label,
                          award: reply.award,
                          attempts: reply.wrongs,
                          answer: reply.answer,
                        },
                      ]);
                      setVerdict({
                        kind: 'right',
                        award: reply.award,
                        steps: reply.steps,
                        title: reply.label,
                      });
                      focusSoon(() => actionRef);
                    }}
                  >
                    <button type="submit" class="vlt-submit" disabled={live.actions.unlock.pending}>
                      Turn tumbler
                      <ClockIcon />
                    </button>

                    <Show when={wrongOf(verdict())}>
                      {(message) => (
                        <p class="vlt-wrong" role="alert">
                          <Show
                            when={message().counted}
                            fallback={<strong>Check the format.</strong>}
                          >
                            <strong>Not quite.</strong>
                          </Show>
                          <span>
                            {message().text}
                            <Show when={message().counted}>
                              {' '}
                              {attempts() === 1
                                ? 'First-try 25 is spent; a retry still earns 15.'
                                : 'Retries still earn 10 points.'}
                            </Show>
                          </span>
                        </p>
                      )}
                    </Show>

                    <p class="vlt-note">
                      Enter turns the tumbler. Wrong answers can be retried; each correct lock
                      retracts one steel bolt.
                    </p>
                  </VaultForm>
                </VaultGameContext>
              </Show>

              <Show when={rightOf(verdict())}>
                {(result) => (
                  <VaultWorked
                    label={current().label}
                    award={result().award}
                    steps={result().steps}
                    final={stage() === 3 && rightOf(verdict()) !== undefined}
                    onNext={advance}
                    onNextRef={(element) => {
                      actionRef = element;
                    }}
                  />
                )}
              </Show>
            </Show>
          </Show>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};