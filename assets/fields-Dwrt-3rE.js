var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import {
  FieldControl,
  FieldError,
  FieldLabel,
  FieldDescription,
  FieldWrapper,
  type WrapOf,
} from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { GATES } from './logic';

export const RobotGateFrame = defineField((f: WrapOf) => {
  return (
    <FieldWrapper class="rbt-gate-field">
      <fieldset class="rbt-gates" aria-describedby={f.field.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl />
        <FieldDescription class="rbt-rubric" />
        <FieldError
          class="rbt-field-error"
          render={(view) => view.issues.find((issue) => issue.source !== 'server')?.message}
        />
      </fieldset>
    </FieldWrapper>
  );
});

type RobotFrameEvents = { readonly onToggle?: () => void };

export const RobotSwitchFrame = defineField((f: WrapOf) => {
  const on = (): boolean => f.field.value === true;
  const toggle = (): void => {
    const raise = f.field.props['onToggle'];
    if (typeof raise === 'function') raise();
  };
  return (
    <FieldWrapper
      class={\`rbt-switch\${on() ? ' is-on' : ''}\`}
      onClick={(event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        if (target.closest('[data-slot="field-label"]') !== null) return;
        if (target.closest('input') !== null) return;
        toggle();
      }}
    >
      <FieldLabel
        render={(view) => (
          <span class="rbt-switch-head">
            <strong>{view.f.props.label}</strong>
            <span class="rbt-switch-state">{view.f.value === true ? 'ON' : 'OFF'}</span>
          </span>
        )}
      />
      <FieldControl />
      <FieldError
        class="rbt-field-error"
        render={(view) => view.issues.find((issue) => issue.source !== 'server')?.message}
      />
    </FieldWrapper>
  );
});

export const RobotGate = defineField((f: FieldOf<string, KitFieldProps<'select'>>) => (
  <div class="rbt-gate-grid">
    <For each={f.props.options ?? []}>
      {(option) => {
        const item = GATES.find((candidate) => candidate.id === option.value) ?? GATES[0]!;
        return (
          <label class={\`rbt-gate\${f.value === option.value ? ' is-on' : ''}\`}>
            <input
              type="radio"
              name={f.control.name}
              value={option.value}
              checked={f.value === option.value}
              aria-invalid={f.control['aria-invalid']}
              onChange={() => f.setValue(option.value)}
              onBlur={() => f.markTouched()}
            />
            <span class="rbt-gate-glyph" aria-hidden="true">
              {item.glyph}
            </span>
            <span class="rbt-gate-copy">
              <strong>{option.label}</strong> <small>{item.blurb}</small>
            </span>
            <span class="rbt-gate-check" aria-hidden="true" />
          </label>
        );
      }}
    </For>
  </div>
));

export const RobotSwitch = defineField(
  (f: FieldOf<boolean, KitFieldProps<'toggle'> & RobotFrameEvents>) => (
    <>
      <input
        {...f.control}
        type="checkbox"
        role="switch"
        checked={f.value === true}
        onChange={(event) => f.setValue(event.currentTarget.checked)}
        onBlur={() => f.markTouched()}
      />
      <span class="rbt-switch-track" aria-hidden="true">
        <span class="rbt-switch-thumb" />
      </span>
    </>
  ),
  { wrap: 'inline' },
);
`;export{e as default};