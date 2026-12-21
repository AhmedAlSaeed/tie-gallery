var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type TieWrapperProps,
} from '@tiekit/form-solid';
import { createFieldFactory, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { text, hints } from '@tiekit/form/primitives';
import { readSchema } from '@tiekit/form/adapter';
import { QUICK_YEARS } from './data';
import { addYears, firstOpeningDay, sealOf } from './logic';

const labelOf = (f: {
  readonly path: string;
  readonly props: { readonly label?: string };
}): string => (typeof f.props.label === 'string' ? f.props.label : f.path);

function TimeFrame(props: TieWrapperProps): JSX.Element {
  return (
    <FieldWrapper
      f={props.f}
      wrapper={props.wrapper}
      errorSink={props.errorSink}
      class="time-field"
    >
      <FieldLabel
        render={(view) => (
          <>
            {labelOf(view.f)}
            <Show when={view.f.path === 'message'}>
              <span class="time-count">
                {typeof view.f.value === 'string' ? view.f.value.length : 0} /{' '}
                {hints(view.f, ['maxLength'], { readSchema }).maxLength}
              </span>
            </Show>
          </>
        )}
      />
      <FieldControl>{props.children}</FieldControl>
      <FieldError class="time-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
}

function TimeFieldset(props: TieWrapperProps): JSX.Element {
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink}>
      <fieldset class="time-fieldset" aria-describedby={props.f.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl>{props.children}</FieldControl>
        <FieldError class="time-error" render={(view) => view.errors[0]} />
      </fieldset>
    </FieldWrapper>
  );
}

const timeField = createFieldFactory({
  wrappers: { field: TimeFrame, inline: TimeFieldset },
});

export const TimeText = timeField((f: FieldOf<string, KitFieldProps<'text'>>) => (
  <input
    {...f.control}
    type={f.props.inputType ?? 'text'}
    autocomplete={f.path === 'sender' ? 'name' : 'off'}
    placeholder={f.props.placeholder}
    value={f.value ?? ''}
    onInput={(event) => f.setValue(event.currentTarget.value)}
    onBlur={() => f.markTouched()}
  />
));

export const TimeTextarea = timeField((f: FieldOf<string, KitFieldProps<'textarea'>>) => {
  const letter = createPrimitive(text, f, { multiline: true });
  return <textarea {...letter.inputProps()} />;
});

export const TimeDate = timeField((f: FieldOf<string, KitFieldProps<'date'>>) => (
  <div class="time-date-row">
    <input
      {...f.control}
      type="date"
      min={firstOpeningDay()}
      value={f.value ?? ''}
      onInput={(event) => f.setValue(event.currentTarget.value)}
      onBlur={() => f.markTouched()}
    />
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

export const TimeSeal = timeField(
  (f: FieldOf<string, KitFieldProps<'radio'>>) => (
    <div class="time-seals">
      <For each={f.props.options ?? []}>
        {(option) => (
          <label
            class={
              f.value === option.value ? 'time-seal-option time-seal-active' : 'time-seal-option'
            }
          >
            <input
              type="radio"
              name={f.control.name}
              value={option.value}
              checked={f.value === option.value}
              aria-invalid={f.control['aria-invalid']}
              onChange={() => f.setValue(option.value)}
              onBlur={() => f.markTouched()}
            />
            <span class="time-seal-dot" style={{ background: sealOf(option.value).color }} />
            <span>{option.label}</span>
          </label>
        )}
      </For>
    </div>
  ),
  { wrapper: 'inline' },
);
`;export{e as default};