var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import {
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  createPrimitive,
  type TieWrapperProps,
} from '@tiekit/form-solid';
import { createFieldFactory, type FieldOf } from '@tiekit/form-solid/define-field';
import { choice, number, slider, text } from '@tiekit/form/primitives';
import { difficultyById } from './logic';

type Textual = { readonly label?: string; readonly placeholder?: string };
type Range = {
  unit?: string;
  readonly label?: string;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
  readonly className?: string;
};
type Options = {
  readonly label?: string;
  readonly options?: readonly { readonly value: string; readonly label: string }[];
};

const extraClass = (value: unknown): string => (typeof value === 'string' ? \` \${value}\` : '');

function TerrainFrame(props: TieWrapperProps<{ unit?: string }>): JSX.Element {
  const readout = (): string | undefined => {
    const unit = props.f.props.unit;
    return unit === undefined || typeof props.f.value !== 'number'
      ? undefined
      : \`\${props.f.value} \${unit}\`;
  };
  return (
    <FieldWrapper
      f={props.f}
      wrapper={props.wrapper}
      errorSink={props.errorSink}
      class={\`terrain-field\${extraClass(props.f.props['className'])}\`}
    >
      <FieldLabel
        render={(view) => (
          <>
            {view.f.props.label}{' '}
            <Show when={readout()}>
              {(reading) => <output for={view.control.id}>{reading()}</output>}
            </Show>
          </>
        )}
      />
      <FieldControl>{props.children}</FieldControl>
      <FieldError class="terrain-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
}

function TerrainFieldset(props: TieWrapperProps<{ unit?: string }>): JSX.Element {
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink}>
      <fieldset class="terrain-fieldset" aria-describedby={props.f.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl>{props.children}</FieldControl>
        <FieldError class="terrain-error" render={(view) => view.errors[0]} />
      </fieldset>
    </FieldWrapper>
  );
}

const terrainField = createFieldFactory({
  wrappers: { field: TerrainFrame, inline: TerrainFieldset },
});

export const TerrainText = terrainField((f: FieldOf<string, Textual>) => {
  const field = createPrimitive(text, f);
  return <input {...field.inputProps()} autocomplete="off" />;
});

export const TerrainNumber = terrainField((f: FieldOf<number, Range>) => {
  const field = createPrimitive(number, f);
  return <input {...field.inputProps()} />;
});

export const TerrainSlider = terrainField((f: FieldOf<number, Range>) => {
  const api = createPrimitive(slider, f);
  return (
    <input
      id={f.control.id}
      name={f.control.name}
      type="range"
      min={api.min()}
      max={api.max()}
      step={api.step()}
      value={Number(api.value() ?? api.min())}
      aria-invalid={f.control['aria-invalid'] === 'true' ? 'true' : undefined}
      aria-describedby={f.control['aria-describedby']}
      onInput={(event) => api.set(Number(event.currentTarget.value))}
      onBlur={() => f.markTouched()}
    />
  );
});

export const TerrainSelect = terrainField((f: FieldOf<string, Options>) => {
  const api = createPrimitive(choice, f);
  return (
    <select {...api.selectProps()}>
      <For each={api.options()} keyed={false}>
        {(option) => <option {...api.optionProps(option().value)}>{option().label}</option>}
      </For>
    </select>
  );
});

export const TerrainDifficulty = terrainField(
  (f: FieldOf<string, Options>) => {
    const api = createPrimitive(choice, f);
    return (
      <div {...api.listProps()} class="terrain-difficulties">
        <For each={api.options()} keyed={false}>
          {(option) => {
            const item = () => api.itemProps(option().value);
            const active = () => item()['aria-checked'] === 'true';
            return (
              <label
                class={
                  active() ? 'terrain-difficulty terrain-difficulty-active' : 'terrain-difficulty'
                }
              >
                <input
                  id={String(item()['id'])}
                  type="radio"
                  name={f.control.name}
                  value={String(option().value)}
                  checked={active()}
                  aria-invalid={f.control['aria-invalid'] === 'true' ? 'true' : undefined}
                  onChange={() => api.select(option().value)}
                />
                <strong>{option().label}</strong>
                <small>{difficultyById(String(option().value)).note}</small>
              </label>
            );
          }}
        </For>
      </div>
    );
  },
  { wrapper: 'inline' },
);
`;export{e as default};