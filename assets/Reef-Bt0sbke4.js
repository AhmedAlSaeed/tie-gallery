var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import * as v from 'valibot';
import { ReefArt } from './Reef/art';
import { DEPTHS, HABITATS, SITES, type Station } from './Reef/data';
import { buildLog } from './Reef/logic';
import { ReefGauge, ReefReceipt } from './Reef/parts';
import { ReefForm, reefField, tie } from './Reef/registry';
import { artOf } from '../plugins/step-art';
import styles from './Reef.css?inline';

export const reefSchema = v.object({
  site: reefField({
    schema: v.picklist(
      SITES.map((site) => site.id),
      'Choose a dive site',
    ),
    type: 'select',
    wrap: { frame: { tag: 'SITE' } },
    props: {
      label: 'Dive site',
      placeholder: 'Choose a site',
      description: 'Where the survey boat drops anchor.',
      options: SITES.map((site) => ({
        value: site.id,
        label: \`\${site.name} · \${site.area}\`,
      })),
    },
  }),
  depth: reefField({
    schema: v.picklist(
      DEPTHS.map((item) => item.value),
      'Choose a planned depth',
    ),
    type: 'select',
    wrap: { frame: { tag: 'DEPTH' } },
    props: {
      label: 'Max depth',
      placeholder: 'Choose depth',
      description: 'The depth gauge follows this plan.',
      options: DEPTHS.map((item) => ({ value: item.value, label: item.label })),
    },
  }),
  habitat: reefField({
    schema: v.picklist(
      HABITATS.map((item) => item.id),
      'Choose a habitat',
    ),
    type: 'radio',
    wrap: { frame: { tag: 'HABITAT' } },
    props: {
      label: 'Habitat',
      description: 'What are we logging on this dive?',
      options: HABITATS.map((item) => ({ value: item.id, label: item.label })),
    },
  }),
  buddy: reefField({
    schema: v.pipe(v.string('Required'), v.trim(), v.minLength(2, 'Name your dive buddy')),
    type: 'text',
    wrap: { frame: { tag: 'BUDDY' } },
    props: {
      label: 'Dive buddy',
      placeholder: 'Maya Chen',
      description: 'Who stays paired with you below.',
    },
  }),
  diver: reefField({
    schema: v.pipe(v.string('Required'), v.trim(), v.minLength(2, 'Enter the diver name')),
    type: 'text',
    wrap: { frame: { tag: 'DIVER' } },
    props: {
      label: 'Diver',
      placeholder: 'Lina Sato',
      description: 'Name on the expedition record.',
    },
  }),
  email: reefField({
    schema: v.pipe(v.string('Required'), v.trim(), v.email('Enter a valid email address')),
    type: 'text',
    wrap: { frame: { tag: 'EMAIL' } },
    props: {
      label: 'Email',
      placeholder: 'lina@reef.org',
      inputType: 'email',
      description: 'Where the log copy is sent.',
    },
  }),
  notes: reefField({
    schema: v.optional(v.string()),
    type: 'textarea',
    wrap: { frame: { tag: 'NOTE' } },
    props: {
      label: 'Field note',
      placeholder: 'A manta passed the cleaning station…',
      rows: 2,
      description: 'Optional — one line for the log.',
    },
  }),
});

export const definition = tie
  .schema(reefSchema)
  .fields([
    {
      type: 'station',
      role: 'step',
      props: {
        title: 'Descent',
        key: 'descent',
        description: 'Choose the dive site and planned depth.',
        name: 'Descent',
        depth: 4,
        spot: [448, 76],
      },
      fields: [{ key: 'site' }, { key: 'depth' }],
    },
    {
      type: 'station',
      role: 'step',
      props: {
        title: 'Survey',
        key: 'survey',
        description: 'Describe the habitat and your buddy.',
        name: 'Survey',
        depth: 18,
        spot: [346, 160],
      },
      fields: [{ key: 'habitat' }, { key: 'buddy' }],
    },
    {
      type: 'station',
      role: 'step',
      props: {
        title: 'Log entry',
        key: 'log',
        description: 'Sign the expedition log.',
        name: 'Log',
        depth: 32,
        spot: [232, 234],
      },
      fields: [{ key: 'diver' }, { key: 'email' }, { key: 'notes' }],
    },
  ])
  .defaults({
    site: 'coral-garden',
    depth: '18',
    habitat: 'wall',
    buddy: '',
    diver: '',
    email: '',
    notes: '',
  })
  .actions({
    log: (value) => buildLog(value),
  })
  .build();

function ReefNav(): JSX.Element {
  const { steps } = injectForm(definition);
  const nextTitle = (): string => steps.steps[steps.index + 1]?.title ?? 'next station';
  return (
    <>
      <div class="reef-actions">
        <Show
          when={!steps.isFirst}
          fallback={<span class="reef-actions-blank" aria-hidden="true" />}
        >
          <button type="button" class="reef-back" onClick={() => steps.back()}>
            <svg viewBox="0 0 16 12" aria-hidden="true">
              <path d="M6 1 L1 6 L6 11 M2 6 H15" />
            </svg>
            Back
          </button>
        </Show>
        <span class="reef-actions-count">
          0{steps.index + 1} <em>/</em> 0{steps.steps.length}
        </span>
        <Show
          when={steps.isLast}
          fallback={
            <button type="button" class="reef-next" onClick={() => void steps.next()}>
              {nextTitle()}
              <span class="reef-next-arrow" aria-hidden="true">
                ↓
              </span>
            </button>
          }
        >
          <button type="submit" class="reef-submit" disabled={steps.steps.length === 0}>
            Log this dive
          </button>
        </Show>
      </div>
      <p class="reef-fineprint">Demo expedition log. No data leaves this page.</p>
    </>
  );
}

export default function Reef(): JSX.Element {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const stepIndex = (): number => live.steps.index;
  const log = (): InferActionResult<typeof definition, 'log'> | undefined =>
    live.actions.log.result();

  const currentSite = createMemo(
    () => SITES.find((site) => site.id === live.value.site()) ?? SITES[0]!,
  );
  const currentDepth = (): string => live.value.depth();
  const station = (): Station | undefined => artOf<Station>(live.steps.current);

  return (
    <section data-showcase="reef" class="reef-stage" aria-labelledby="reef-title">
      <style>{styles}</style>
      <ReefArt site={currentSite()} depth={currentDepth()} spot={station()?.spot ?? [0, 0]} />
      <ReefGauge stepIndex={stepIndex()} steps={live.steps.steps} />
      <div class="reef-panel">
        <div class="reef-panel-head">
          <div>
            <span class="reef-panel-kicker">
              Station 0{stepIndex() + 1} · {station()?.name}
            </span>
            <h3 aria-live="polite" aria-atomic="true" class="reef-panel-title">
              {live.steps.current?.title}
            </h3>
          </div>
          <span class="reef-panel-tag">EXP-07</span>
        </div>

        <Show
          when={log()}
          keyed
          fallback={
            <ReefForm form={form} idPrefix="reef" action="log" class="reef-form">
              <ReefNav />
            </ReefForm>
          }
        >
          {(held) => <ReefReceipt held={held} onReset={() => form.reset()} />}
        </Show>

        <div class="reef-panel-foot" aria-hidden="true">
          <span>Reef Survey Unit · 11°04′N</span>
          <span>LOG 07</span>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};