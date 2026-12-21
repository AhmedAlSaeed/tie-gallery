var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import {
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type TieWrapperProps,
} from '@tiekit/form-solid';
import { createFieldFactory, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { GATES } from './logic';

function RobotGateFrame(props: TieWrapperProps): JSX.Element {
  return (
    <FieldWrapper
      f={props.f}
      wrapper={props.wrapper}
      errorSink={props.errorSink}
      class="rbt-gate-field"
    >
      <fieldset class="rbt-gates" aria-describedby={props.f.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl>{props.children}</FieldControl>
        <p class="rbt-rubric" id={props.f.ids.description}>
          {props.f.props.description}
        </p>
        <FieldError
          class="rbt-field-error"
          render={(view) => view.issues.find((issue) => issue.source !== 'server')?.message}
        />
      </fieldset>
    </FieldWrapper>
  );
}

function RobotSwitchFrame(props: TieWrapperProps): JSX.Element {
  const on = (): boolean => props.f.value === true;
  return (
    <FieldWrapper
      f={props.f}
      wrapper={props.wrapper}
      errorSink={props.errorSink}
      class={\`rbt-switch\${on() ? ' is-on' : ''}\`}
      onClick={(event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        if (target.closest('[data-slot="field-label"]') !== null) return;
        if (target.closest('input') !== null) return;
        props.f.setValue(!on());
        props.f.markTouched();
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
      <FieldControl>{props.children}</FieldControl>
      <FieldError
        class="rbt-field-error"
        render={(view) => view.issues.find((issue) => issue.source !== 'server')?.message}
      />
    </FieldWrapper>
  );
}

const robotField = createFieldFactory({
  wrappers: {
    field: RobotGateFrame,
    inline: RobotSwitchFrame,
  },
});

export const RobotGate = robotField((f: FieldOf<string, KitFieldProps<'select'>>) => (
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

export const RobotSwitch = robotField(
  (f: FieldOf<boolean, KitFieldProps<'toggle'>>) => (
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
  { wrapper: 'inline' },
);
`;export{e as default};