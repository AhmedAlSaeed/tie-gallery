var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, createSignal, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { pruneFor } from '@tiekit/form/server';
import * as v from 'valibot';
import styles from './Brief.css?inline';
import { BUDGETS, SERVICES, TIMELINES, type Role } from './Brief/data';
import { ROLE_ACTION, receiptFrom } from './Brief/logic';
import { BRIEF } from './Brief/token';
import {
  BriefAside,
  BriefIntro,
  BriefPanelFoot,
  BriefPanelHead,
  BriefReceipt,
  BriefRoles,
  BriefSubmit,
} from './Brief/parts';
import { BriefForm, briefField, briefTie } from './Brief/registry';

export const brief = v.object({
  title: briefField({
    schema: v.pipe(v.string('Required'), v.trim(), v.minLength(1, 'Required')),
    type: 'text',
    wrap: { frame: { index: '01' } },
    props: { label: 'Project or product name', placeholder: 'Field Notes — a quieter inbox' },
  }),
  company: briefField({
    schema: v.pipe(v.string('Required'), v.trim(), v.minLength(1, 'Required')),
    type: 'text',
    wrap: { frame: { index: '02' } },
    props: {
      autocomplete: 'organization',
      label: 'Company or team',
      placeholder: 'Northline Labs',
    },
  }),
  email: briefField({
    schema: v.pipe(
      v.string('Required'),
      v.trim(),
      v.minLength(1, 'Required'),
      v.email('Enter a valid email address'),
    ),
    type: 'text',
    wrap: { frame: { index: '03' } },
    props: {
      autocomplete: 'email',
      label: 'Email',
      inputType: 'email',
      placeholder: 'hello@northline.co',
    },
  }),
  services: briefField({
    schema: v.pipe(
      v.array(
        v.picklist(
          SERVICES.map((item) => item.id),
          'Choose a scope item.',
        ),
      ),
      v.minLength(1, 'Choose at least one part of the scope.'),
    ),
    type: 'toggleGroup',
    wrap: { inline: { index: '04' } },
    props: {
      label: 'Scope',
      multiple: true,
      options: SERVICES.map((item) => ({ value: item.id, label: item.label })),
    },
  }),
  budget: briefField({
    schema: v.picklist(
      BUDGETS.map((item) => item.id),
      'Choose a budget range.',
    ),
    type: 'radio',
    wrap: { inline: { index: '05' } },
    props: {
      label: 'Budget range',
      options: BUDGETS.map((item) => ({ value: item.id, label: item.label })),
    },
  }),
  timeline: briefField({
    schema: v.picklist(
      TIMELINES.map((item) => item.id),
      'Choose a timeline.',
    ),
    type: 'radio',
    wrap: { inline: { index: '06' } },
    props: {
      row: true,
      label: 'Timeline',
      options: TIMELINES.map((item) => ({ value: item.id, label: item.label })),
    },
  }),
  description: briefField({
    schema: v.pipe(v.string('Required'), v.trim(), v.minLength(1, 'Required')),
    type: 'textarea',
    wrap: { frame: { index: '07' } },
    props: {
      label: 'What are you making?',
      description: 'Include the audience and the problem you want to solve.',
      placeholder: 'The short story, the audience and the problem worth solving…',
      rows: 3,
    },
  }),
});

export const definition = briefTie
  .schema(brief)
  .modes({ role: ['author', 'editor', 'reader'] })
  .fields(() => [
    { $form: { readonlyIn: ['reader'] } },
    {
      type: 'grid',
      props: { columns: 2 },
      fields: [
        { key: 'title', span: { base: 2 }, readonlyIn: ['editor'] },
        { key: 'company', readonlyIn: ['editor'] },
        { key: 'email', inactiveIn: ['reader'] },
      ],
    },
    { key: 'services' },
    {
      type: 'grid',
      props: { columns: 2 },
      fields: [
        { key: 'budget', inactiveIn: ['reader'] },
        { key: 'timeline', hiddenIn: ['reader'], disabledIn: ['editor'] },
      ],
    },
    { key: 'description' },
  ])
  .defaults({
    title: '',
    company: '',
    email: '',
    services: ['brand', 'web'],
    budget: 'mid',
    timeline: 'q4',
    description: '',
  })
  .build({
    send: { action: (value) => receiptFrom(value, 'sent'), allowedIn: [{ role: 'author' }] },
    approve: {
      action: (value) => receiptFrom(value, 'approved'),
      allowedIn: [{ role: 'editor' }],
    },
  });

BRIEF.bind(definition);

export default function Brief(): JSX.Element {
  const [role, setRole] = createSignal<Role>('author');
  const form = createTieForm(definition, { mode: { role: 'author' } });
  const live = injectForm(form);
  const receipt = createMemo(() => {
    live.actions.send.state();
    live.actions.approve.state();
    return live.actions.send.result() ?? live.actions.approve.result();
  });

  return (
    <section data-showcase="brief" class="brf-stage" aria-labelledby="brf-title">
      <style>{styles}</style>
      <BriefAside />

      <div class="brf-panel">
        <BriefPanelHead />
        <BriefRoles role={role()} onChange={setRole} />

        <div hidden={receipt() !== undefined}>
          <BriefIntro />
          <BriefForm
            form={form}
            mode={{ role: role() }}
            idPrefix="brf"
            action={ROLE_ACTION[role()]}
            class="brf-form"
          >
            <BriefSubmit
              action={ROLE_ACTION[role()]}
              label={role() === 'editor' ? 'Approve project brief' : 'Send project brief'}
            />
          </BriefForm>
        </div>
        <Show when={receipt()} keyed>
          {(logged) => (
            <BriefReceipt
              receipt={logged}
              role={role()}
              served={pruneFor(definition, logged.record, { mode: { role: role() } })}
              onReset={() => form.reset()}
            />
          )}
        </Show>

        <BriefPanelFoot />
      </div>
    </section>
  );
}
`;export{e as default};