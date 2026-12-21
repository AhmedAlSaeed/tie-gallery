var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, onCleanup, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { persistDraft, readDraft, type DraftSaveStatus } from '@tiekit/form/drafts';
import * as v from 'valibot';
import { applicationField, ApplicationForm, tie } from './Application/registry';
import { referenceOf, TRACKS } from './Application/logic';
import { DraftStatusChip, RestoredBanner, SubmittedPanel } from './Application/parts';
import styles from './Application.css?inline';

export const applicationSchema = v.object({
  fullName: applicationField({
    schema: v.pipe(
      v.string('Tell us your full name.'),
      v.check((value) => value.trim().length >= 2, 'Tell us your full name.'),
    ),
    type: 'text',
    props: { label: 'Full name', placeholder: 'Ada Lovelace' },
  }),
  email: applicationField({
    schema: v.pipe(v.string('Enter your email.'), v.email('Enter a valid email address.')),
    type: 'text',
    props: {
      label: 'Email',
      inputType: 'email',
      placeholder: 'ada@example.com',
    },
  }),
  passphrase: applicationField({
    schema: v.pipe(v.string('Choose a passphrase.'), v.minLength(8, 'Use at least 8 characters.')),
    type: 'text',
    props: {
      label: 'Passphrase',
      inputType: 'password',
      sensitive: true,
      description: 'Never saved to localStorage — it is asked for again after a reload.',
      placeholder: 'At least 8 characters',
    },
  }),
  track: applicationField({
    schema: v.picklist(['design', 'engineering', 'research'], 'Choose a track.'),
    type: 'radio',
    props: {
      label: 'Track',
      options: TRACKS.map((item) => ({ value: item.id, label: \`\${item.name} — \${item.detail}\` })),
    },
  }),
  statement: applicationField({
    schema: v.pipe(
      v.string('Write a short statement.'),
      v.check(
        (value) => value.trim().length >= 30,
        'Write at least 30 characters about the work you want to make.',
      ),
    ),
    type: 'textarea',
    props: {
      label: 'Project statement',
      rows: 4,
      placeholder: 'What will you make, and who is it for?',
    },
  }),
  portfolio: applicationField({
    schema: v.pipe(v.string('Add a link to your work.'), v.url('Enter a full URL.')),
    type: 'text',
    props: {
      label: 'Portfolio link',
      inputType: 'url',
      placeholder: 'https://',
    },
  }),
});

const blankApplication = {
  fullName: '',
  email: '',
  passphrase: '',
  track: 'design' as const,
  statement: '',
  portfolio: '',
};

export const application = tie
  .schema(applicationSchema)
  .fields([
    { type: 'grid', props: { columns: 2 }, fields: [{ key: 'fullName' }, { key: 'email' }] },
    { key: 'passphrase' },
    { key: 'track' },
    { key: 'statement' },
    { key: 'portfolio' },
  ])
  .defaults(blankApplication)
  .actions({
    submit: (value) => ({
      name: value.fullName.trim(),
      track: value.track,
      reference: referenceOf(value.fullName),
    }),
  })
  .build();

const draftOptions = {
  key: 'application',
  namespace: 'tie-gallery',
  ttl: 7 * 24 * 60 * 60 * 1000,
} as const;

export default function Application(): JSX.Element {
  const restored = readDraft(application, draftOptions);
  const [restoredAt, setRestoredAt] = createSignal<number | undefined>(restored?.savedAt);
  const form = createTieForm(
    application,
    restored === undefined
      ? undefined
      : {
          initial: restored.value,
          ...(restored.detached.length === 0 ? {} : { detached: restored.detached }),
        },
  );
  const draft = persistDraft(form, application, {
    ...draftOptions,
    debounce: 400,
    maxWait: 2000,
    syncTabs: true,
  });
  const [status, setStatus] = createSignal<DraftSaveStatus>(draft.status);
  const stopStatus = draft.subscribe(setStatus);
  onCleanup(() => {
    stopStatus();
    draft.dispose();
  });

  const live = injectForm(form);
  const submitted = (): InferActionResult<typeof application, 'submit'> | undefined =>
    live.actions.submit.result();

  const reset = (): void => {
    form.reset(blankApplication);
    draft.clear();
    setRestoredAt(undefined);
  };

  return (
    <section class="app-stage" aria-labelledby="app-title">
      <style>{styles}</style>
      <aside class="app-rail">
        <div class="app-rail-top">
          <span class="app-mark">F</span>
          <span class="app-kicker">FIELDNOTE FELLOWSHIP · 2027</span>
        </div>
        <div class="app-rail-copy">
          <h1>
            Make something
            <br />
            <em>worth keeping.</em>
          </h1>
          <p>
            A six-month studio grant for people who build calm, careful tools. Half-finished
            applications stay on this device until you submit — even if you close the tab.
          </p>
        </div>
        <div class="app-rail-art" aria-hidden="true">
          <span class="app-orb app-orb-a" />
          <span class="app-orb app-orb-b" />
          <span class="app-orb app-orb-c" />
          <span class="app-rule" />
          <span class="app-rail-caption">LOCAL DRAFT · PRIVATE BY DEFAULT</span>
        </div>
        <div class="app-rail-foot">
          <span>Applications close 15 March</span>
          <span class="app-sync-note">
            <i aria-hidden="true" />
            Cross-tab sync on — open a second tab and edits meet in both
          </span>
        </div>
      </aside>

      <div class="app-panel">
        <Show
          when={submitted()}
          keyed
          fallback={
            <>
              <header class="app-head">
                <span class="app-kicker">APPLICATION</span>
                <h2 id="app-title">Tell us about the work.</h2>
                <p>Everything here saves to this browser as you type, except your passphrase.</p>
                <DraftStatusChip status={status()} />
              </header>
              <Show when={restoredAt()}>
                {(savedAt) => <RestoredBanner savedAt={savedAt()} onDiscard={reset} />}
              </Show>
              <ApplicationForm form={form} idPrefix="app" action="submit" class="app-form">
                <div class="app-actions">
                  <button type="submit" class="app-submit" disabled={live.actions.submit.pending}>
                    Submit application
                  </button>
                  <button type="button" class="app-clear" onClick={reset}>
                    Discard draft
                  </button>
                </div>
              </ApplicationForm>
            </>
          }
        >
          {(result) => <SubmittedPanel result={result} onReset={reset} />}
        </Show>
      </div>
    </section>
  );
}
`;export{e as default};