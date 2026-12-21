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
import { choice, checkboxGroup } from '@tiekit/form/primitives';
import { createFieldFactory, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { CheckMark } from './art';
import { BUDGETS } from './data';

function BriefFrame(props: TieWrapperProps<{ index?: string }>): JSX.Element {
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink} class="brf-field">
      <FieldLabel
        render={(view) => (
          <>
            <span>{props.f.props.index}</span> {view.f.props.label ?? view.f.path}
          </>
        )}
      />
      <FieldControl>{props.children}</FieldControl>
      <FieldError class="brf-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
}

function BriefFieldset(props: TieWrapperProps<{ index?: string }>): JSX.Element {
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink}>
      <fieldset class="brf-fieldset" aria-describedby={props.f.control['aria-describedby']}>
        <FieldLabel
          as="legend"
          render={(view) => (
            <>
              <span>{props.f.props.index}</span> {view.f.props.label ?? view.f.path}
            </>
          )}
        />
        <FieldControl>{props.children}</FieldControl>
        <FieldError class="brf-error" render={(view) => view.errors[0]} />
      </fieldset>
    </FieldWrapper>
  );
}

const briefField = createFieldFactory({
  wrappers: { field: BriefFrame, inline: BriefFieldset },
});

export const BriefText = briefField(
  (f: FieldOf<string, KitFieldProps<'text'> & { index?: string }>) => (
    <input
      {...f.control}
      type={f.props.inputType ?? 'text'}
      autocomplete={f.props.autocomplete}
      placeholder={f.props.placeholder}
      value={f.value ?? ''}
      onInput={(event) => f.setValue(event.currentTarget.value)}
      onBlur={() => f.markTouched()}
    />
  ),
);

export const BriefTextarea = briefField(
  (f: FieldOf<string, KitFieldProps<'textarea'> & { index?: string }>) => (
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

const budgetNote = (id: string): string => BUDGETS.find((item) => item.id === id)?.note ?? '';

export const BriefPills = briefField(
  (f: FieldOf<string, KitFieldProps<'radio'> & { row?: boolean } & { index?: string }>) => {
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
  { wrapper: 'inline' },
);

export const BriefServices = briefField(
  (f: FieldOf<string | readonly string[], KitFieldProps<'toggleGroup'> & { index?: string }>) => {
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
  { wrapper: 'inline' },
);
`;export{e as default};