var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, createSignal, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { pruneFor } from '@tiekit/form/server';
import * as v from 'valibot';
import styles from './Join.css?inline';
import { PASSES, type Role } from './Join/data';
import { ROLE_ACTION, ticketCode } from './Join/logic';
import { JOIN } from './Join/token';
import { JoinPoster, JoinRoles, JoinSubmit, JoinTicket } from './Join/parts';
import { JoinForm, joinField, joinTie } from './Join/registry';

const registrationSchema = v.object({
  pass: joinField({
    schema: v.picklist(['studio', 'full', 'student'], 'Required'),
    type: 'radio',
    props: {
      label: 'Pass',
      options: PASSES.map((item) => ({ value: item.id, label: item.label })),
    },
  }),
  name: joinField({
    schema: v.pipe(v.string('Required'), v.trim(), v.minLength(1, 'Required')),
    type: 'text',
    props: {
      autocomplete: 'name',
      label: 'Full name',
      description: 'This name appears on your pass.',
      placeholder: 'Ada Vischer',
    },
  }),
  email: joinField({
    schema: v.pipe(
      v.string('Required'),
      v.trim(),
      v.minLength(1, 'Required'),
      v.email('Enter a valid email address'),
    ),
    type: 'text',
    props: {
      autocomplete: 'email',
      label: 'Email',
      inputType: 'email',
      placeholder: 'ada@studio.ch',
    },
  }),
});

const ticketFrom = (
  value: Omit<v.InferOutput<typeof registrationSchema>, 'email'> & { readonly email?: string },
  status: 'registered' | 'checked-in',
) => ({ status, code: ticketCode(value.name, value.pass), record: value });

export const registration = joinTie
  .schema(registrationSchema)
  .modes({ role: ['attendee', 'desk', 'guest'] })
  .fields(() => [
    { $form: { readonlyIn: ['guest'] } },
    { key: 'pass', disabledIn: ['desk'] },
    { key: 'name', readonlyIn: ['desk'] },
    { key: 'email', inactiveIn: ['guest'] },
  ])
  .defaults({ pass: 'full', name: '', email: '' })
  .build({
    register: {
      action: (value) => ticketFrom(value, 'registered'),
      allowedIn: [{ role: 'attendee' }],
    },
    checkIn: {
      action: (value) => ticketFrom(value, 'checked-in'),
      allowedIn: [{ role: 'desk' }],
    },
  });

JOIN.bind(registration);

export default function Join(): JSX.Element {
  const [role, setRole] = createSignal<Role>('attendee');
  const form = createTieForm(registration, { mode: { role: 'attendee' } });
  const live = injectForm(form);
  const ticket = createMemo(() => {
    live.actions.register.state();
    live.actions.checkIn.state();
    return live.actions.register.result() ?? live.actions.checkIn.result();
  });

  return (
    <section data-showcase="join" class="jnf-stage" aria-labelledby="jnf-title">
      <style>{styles}</style>
      <JoinPoster />

      <div class="jnf-register">
        <div class="jnf-register-head">
          <span>Registration</span>
          <span class="jnf-status">Open</span>
        </div>
        <JoinRoles role={role()} onChange={setRole} />
        <div hidden={ticket() !== undefined}>
          <div class="jnf-intro">
            <h3>Claim your seat</h3>
            <p>
              Three days of type, print and systems in Basel. Pick a pass and we will print your
              ticket.
            </p>
          </div>
          <JoinForm
            form={form}
            mode={{ role: role() }}
            idPrefix="jnf"
            class="jnf-form"
            action={ROLE_ACTION[role()]}
            layoutStyle="none"
          >
            <JoinSubmit action={ROLE_ACTION[role()]} label="Check in guest" />
            <p class="jnf-fineprint">
              Demo registration. No payment is taken and no email is sent.
            </p>
          </JoinForm>
        </div>
        <Show when={ticket()} keyed>
          {(held) => (
            <JoinTicket
              ticket={held}
              role={role()}
              served={pruneFor(registration, held.record, { mode: { role: role() } })}
              onReset={() => form.reset()}
            />
          )}
        </Show>
        <div class="jnf-register-foot" aria-hidden="true">
          <span>Forma 27</span>
          <span>Kunsthalle Basel</span>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};