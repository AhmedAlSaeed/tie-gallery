var e=`/** @jsxImportSource @solidjs/web */
import { For, Match, Show, Switch } from 'solid-js';
import type { JSX } from '@solidjs/web';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type TieWrapperProps,
} from '@tiekit/form-solid';
import { choice, number } from '@tiekit/form/primitives';
import { createFieldFactory, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { dateOf, seatOf, timeOf } from './data';

function ReservationFrame(
  props: TieWrapperProps<{ layout?: string; optionalLabel?: boolean }>,
): JSX.Element {
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink} class="rsv-field">
      <FieldLabel
        render={(view) => (
          <>
            {view.f.props.label ?? view.f.path}
            <Show when={props.f.props.optionalLabel}>
              <span>optional</span>
            </Show>
          </>
        )}
      />
      <FieldControl>{props.children}</FieldControl>
      <FieldError class="rsv-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
}

function ReservationFieldset(
  props: TieWrapperProps<{ layout?: string; optionalLabel?: boolean }>,
): JSX.Element {
  const className = (): string =>
    props.f.props.layout === 'seating' ? 'rsv-fieldset rsv-seating' : 'rsv-fieldset';
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink}>
      <fieldset class={className()} aria-describedby={props.f.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl>{props.children}</FieldControl>
        <FieldError class="rsv-error" render={(view) => view.errors[0]} />
      </fieldset>
    </FieldWrapper>
  );
}

const reservationField = createFieldFactory({
  wrappers: { field: ReservationFrame, inline: ReservationFieldset },
});

export const ReservationText = reservationField((f: FieldOf<string, KitFieldProps<'text'>>) => (
  <input
    {...f.control}
    type={f.props.inputType ?? 'text'}
    autocomplete={f.props.autocomplete}
    placeholder={f.props.placeholder}
    value={f.value ?? ''}
    onInput={(event) => f.setValue(event.currentTarget.value)}
    onBlur={() => f.markTouched()}
  />
));

export const ReservationTextarea = reservationField(
  (f: FieldOf<string, KitFieldProps<'textarea'> & { optionalLabel?: boolean }>) => (
    <textarea
      {...f.control}
      rows={f.props.rows}
      placeholder={f.props.placeholder}
      value={f.value ?? ''}
      onInput={(event) => f.setValue(event.currentTarget.value)}
      onBlur={() => f.markTouched()}
    />
  ),
);

export const ReservationParty = reservationField((f: FieldOf<number, KitFieldProps<'number'>>) => {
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

export const ReservationRadio = reservationField(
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
                    <input
                      {...field.itemProps(option.value)}
                      type="radio"
                      name={f.control.name}
                      value={option.value}
                      checked={f.value === option.value}
                      aria-invalid={f.control['aria-invalid']}
                      onBlur={() => f.markTouched()}
                    />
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
                  <input
                    {...field.itemProps(option.value)}
                    type="radio"
                    name={f.control.name}
                    value={option.value}
                    checked={f.value === option.value}
                    aria-invalid={f.control['aria-invalid']}
                    onBlur={() => f.markTouched()}
                  />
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
                  <input
                    {...field.itemProps(option.value)}
                    type="radio"
                    name={f.control.name}
                    value={option.value}
                    checked={f.value === option.value}
                    aria-invalid={f.control['aria-invalid']}
                    onBlur={() => f.markTouched()}
                  />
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
  { wrapper: 'inline' },
);
`;export{e as default};