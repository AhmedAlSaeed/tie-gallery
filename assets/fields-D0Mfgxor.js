var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type WrapOf,
} from '@tiekit/form-solid';
import { choice, checkboxGroup } from '@tiekit/form/primitives';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { CheckMark } from './art';
import { BUDGETS } from './data';

export const BriefFrame = defineField((f: WrapOf<{ index?: string }>) => {
  return (
    <FieldWrapper class="brf-field">
      <FieldLabel
        render={(view) => (
          <>
            <span>{f.props.index}</span> {view.f.props.label ?? view.f.path}
          </>
        )}
      />
      <FieldControl />
      <FieldError class="brf-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
});

export const BriefFieldset = defineField((f: WrapOf<{ index?: string }>) => {
  return (
    <FieldWrapper>
      <fieldset class="brf-fieldset" aria-describedby={f.field.control['aria-describedby']}>
        <FieldLabel
          as="legend"
          render={(view) => (
            <>
              <span>{f.props.index}</span> {view.f.props.label ?? view.f.path}
            </>
          )}
        />
        <FieldControl />
        <FieldError class="brf-error" render={(view) => view.errors[0]} />
      </fieldset>
    </FieldWrapper>
  );
});

export const BriefText = defineField((f: FieldOf<string, KitFieldProps<'text'>>) => (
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

export const BriefTextarea = defineField((f: FieldOf<string, KitFieldProps<'textarea'>>) => (
  <textarea
    {...f.control}
    rows={f.props.rows}
    placeholder={f.props.placeholder}
    value={f.value ?? ''}
    onInput={(event) => f.setValue(event.currentTarget.value)}
    onBlur={() => f.markTouched()}
  />
));

const budgetNote = (id: string): string => BUDGETS.find((item) => item.id === id)?.note ?? '';

export const BriefPills = defineField(
  (f: FieldOf<string, KitFieldProps<'radio'> & { row?: boolean }>) => {
    const field = createPrimitive(choice, f);
    const row = (): boolean => f.props.row === true;
    const pillClass = (on: boolean): string => {
      const base = row() ? 'brf-pill brf-pill--row' : 'brf-pill';
      return on ? \`\${base} is-on\` : base;
    };
    return (
      <div class={row() ? 'brf-pills brf-pills--stack' : 'brf-pills'}>
        <For each={f.props.options ?? []}>
          {(option) => (
            <label class={pillClass(f.value === option.value)}>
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
              <Show when={!row()}>
                <small>{budgetNote(option.value)}</small>
              </Show>
            </label>
          )}
        </For>
      </div>
    );
  },
  { wrap: 'inline' },
);

export const BriefServices = defineField(
  (f: FieldOf<string | readonly string[], KitFieldProps<'toggleGroup'>>) => {
    const services = createPrimitive(checkboxGroup, f);
    return (
      <div class="brf-services" {...services.groupProps()}>
        <For each={f.props.options ?? []}>
          {(option) => (
            <label class={services.isChecked(option.value) ? 'brf-service is-on' : 'brf-service'}>
              <input {...services.itemProps(option.value)} />
              <CheckMark />
              {option.label}
            </label>
          )}
        </For>
      </div>
    );
  },
  { wrap: 'inline' },
);
`;export{e as default};