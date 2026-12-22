var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import {
  createPrimitive,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type WrapOf,
} from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { choice, text, hints } from '@tiekit/form/primitives';
import { readSchema } from '@tiekit/form/adapter';
import { QUICK_YEARS } from './data';
import { addYears, firstOpeningDay, sealOf } from './logic';

export const TimeFrame = defineField((f: WrapOf<{ counter?: boolean }>) => {
  return (
    <FieldWrapper class="time-field">
      <FieldLabel
        render={(view) => (
          <>
            {view.f.props.label ?? view.f.path}
            <Show when={f.props.counter}>
              <span class="time-count">
                {typeof view.f.value === 'string' ? view.f.value.length : 0} /{' '}
                {hints(view.f, ['maxLength'], { readSchema }).maxLength}
              </span>
            </Show>
          </>
        )}
      />
      <FieldControl />
      <FieldDescription />
      <FieldError class="time-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
});

export const TimeFieldset = defineField((f: WrapOf<{ counter?: boolean }>) => {
  return (
    <FieldWrapper>
      <fieldset class="time-fieldset" aria-describedby={f.field.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl />
        <FieldError class="time-error" render={(view) => view.errors[0]} />
      </fieldset>
    </FieldWrapper>
  );
});

export const TimeText = defineField((f: FieldOf<string, KitFieldProps<'text'>>) => (
  <input
    {...f.input()}
    type={f.props.inputType ?? 'text'}
    autocomplete={f.props.autocomplete ?? 'off'}
    placeholder={f.props.placeholder}
  />
));

export const TimeTextarea = defineField((f: FieldOf<string, KitFieldProps<'textarea'>>) => {
  const letter = createPrimitive(text, f, { multiline: true });
  return <textarea {...letter.inputProps()} />;
});

export const TimeDate = defineField((f: FieldOf<string, KitFieldProps<'date'>>) => (
  <div class="time-date-row">
    <input {...f.input()} type="date" min={firstOpeningDay()} />
    <div class="time-chips" role="group" aria-label="Quick opening dates">
      <For each={QUICK_YEARS}>
        {(years) => (
          <button type="button" class="time-chip" onClick={() => f.setValue(addYears(years))}>
            +{years}y
          </button>
        )}
      </For>
    </div>
  </div>
));

export const TimeSeal = defineField(
  (f: FieldOf<string, KitFieldProps<'radio'>>) => {
    const field = createPrimitive(choice, f);
    return (
      <div class="time-seals">
        <For each={f.props.options ?? []}>
          {(option) => (
            <label
              class={
                f.value === option.value ? 'time-seal-option time-seal-active' : 'time-seal-option'
              }
            >
              <input {...field.radioProps(option.value)} />
              <span class="time-seal-dot" style={{ background: sealOf(option.value).color }} />
              <span>{option.label}</span>
            </label>
          )}
        </For>
      </div>
    );
  },
  { wrap: 'inline' },
);
`;export{e as default};