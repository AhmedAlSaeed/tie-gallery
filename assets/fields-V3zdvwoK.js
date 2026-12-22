var e=`/** @jsxImportSource @solidjs/web */
import { For, Match, Show, Switch } from 'solid-js';
import {
  createPrimitive,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type WrapOf,
} from '@tiekit/form-solid';
import { choice, number } from '@tiekit/form/primitives';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { dateOf, seatOf, timeOf } from './data';

export const ReservationFrame = defineField(
  (f: WrapOf<{ layout?: string; optionalLabel?: boolean }>) => {
    return (
      <FieldWrapper class="rsv-field">
        <FieldLabel
          render={(view) => (
            <>
              {view.f.props.label ?? view.f.path}
              <Show when={f.props.optionalLabel}>
                <span>optional</span>
              </Show>
            </>
          )}
        />
        <FieldControl />
        <FieldDescription />
        <FieldError class="rsv-error" render={(view) => view.errors[0]} />
      </FieldWrapper>
    );
  },
);

export const ReservationFieldset = defineField(
  (f: WrapOf<{ layout?: string; optionalLabel?: boolean }>) => {
    const className = (): string =>
      f.field.props['layout'] === 'seating' ? 'rsv-fieldset rsv-seating' : 'rsv-fieldset';
    return (
      <FieldWrapper>
        <fieldset class={className()} aria-describedby={f.field.control['aria-describedby']}>
          <FieldLabel as="legend" />
          <FieldControl />
          <FieldError class="rsv-error" render={(view) => view.errors[0]} />
        </fieldset>
      </FieldWrapper>
    );
  },
);

export const ReservationText = defineField((f: FieldOf<string, KitFieldProps<'text'>>) => (
  <input
    {...f.input()}
    type={f.props.inputType ?? 'text'}
    autocomplete={f.props.autocomplete}
    placeholder={f.props.placeholder}
  />
));

export const ReservationTextarea = defineField((f: FieldOf<string, KitFieldProps<'textarea'>>) => (
  <textarea {...f.input()} rows={f.props.rows} placeholder={f.props.placeholder} />
));

export const ReservationParty = defineField((f: FieldOf<number, KitFieldProps<'number'>>) => {
  const amount = createPrimitive(number, f);
  return (
    <div
      class="rsv-stepper"
      role="group"
      aria-labelledby={f.ids.label}
      aria-describedby={f.control['aria-describedby']}
      aria-invalid={f.control['aria-invalid']}
    >
      <button {...amount.decrementProps()} tabindex={0} aria-label="One fewer guest">
        −
      </button>
      <output id={f.control.id} aria-live="polite">
        {amount.value()}
      </output>
      <button {...amount.incrementProps()} tabindex={0} aria-label="One more guest">
        +
      </button>
    </div>
  );
});

const activeClass = (base: string, on: boolean): string => (on ? \`\${base} is-active\` : base);

export const ReservationRadio = defineField(
  (f: FieldOf<string, KitFieldProps<'radio'> & { layout?: 'date' | 'time' | 'seating' }>) => {
    const field = createPrimitive(choice, f);
    return (
      <Switch>
        <Match when={f.props.layout === 'date'}>
          <div class="rsv-dates">
            <For each={f.props.options ?? []}>
              {(option) => {
                const item = dateOf(option.value);
                return (
                  <label class={activeClass('rsv-date', f.value === option.value)}>
                    <input {...field.radioProps(option.value)} />
                    <span>{option.label}</span>
                    <strong>{item.day}</strong>
                    <small>{item.month}</small>
                  </label>
                );
              }}
            </For>
          </div>
        </Match>
        <Match when={f.props.layout === 'time'}>
          <div class="rsv-times">
            <For each={f.props.options ?? []}>
              {(option) => (
                <label class={activeClass('rsv-time', f.value === option.value)}>
                  <input {...field.radioProps(option.value)} />
                  <strong>{option.label}</strong>
                  <small>{timeOf(option.value).note}</small>
                </label>
              )}
            </For>
          </div>
        </Match>
        <Match when={f.props.layout === 'seating'}>
          <div class="rsv-seats">
            <For each={f.props.options ?? []}>
              {(option) => (
                <label class={activeClass('rsv-seat', f.value === option.value)}>
                  <input {...field.radioProps(option.value)} />
                  <strong>{option.label}</strong>
                  <small>{seatOf(option.value).note}</small>
                </label>
              )}
            </For>
          </div>
        </Match>
      </Switch>
    );
  },
  { wrap: 'inline' },
);
`;export{e as default};