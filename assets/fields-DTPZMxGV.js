var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import {
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  createPrimitive,
  type WrapOf,
} from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { choice, number, slider, text } from '@tiekit/form/primitives';
import { dataOf } from '../../plugins/data-of';
import type { Difficulty } from './data';

type Textual = { readonly label?: string; readonly placeholder?: string };
type Range = {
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

export const TerrainFrame = defineField((f: WrapOf<{ unit?: string }>) => {
  const readout = (): string | undefined => {
    const unit = f.props.unit;
    return unit === undefined || typeof f.field.value !== 'number'
      ? undefined
      : \`\${f.field.value} \${unit}\`;
  };
  return (
    <FieldWrapper class={\`terrain-field\${extraClass(f.field.props['className'])}\`}>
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
      <FieldControl />
      <FieldError class="terrain-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
});

export const TerrainFieldset = defineField((f: WrapOf<{ unit?: string }>) => {
  return (
    <FieldWrapper>
      <fieldset class="terrain-fieldset" aria-describedby={f.field.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl />
        <FieldError class="terrain-error" render={(view) => view.errors[0]} />
      </fieldset>
    </FieldWrapper>
  );
});

export const TerrainText = defineField((f: FieldOf<string, Textual>) => {
  const field = createPrimitive(text, f);
  return <input {...field.inputProps()} autocomplete="off" />;
});

export const TerrainNumber = defineField((f: FieldOf<number, Range>) => {
  const field = createPrimitive(number, f);
  return <input {...field.inputProps()} />;
});

export const TerrainSlider = defineField((f: FieldOf<number, Range>) => {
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

export const TerrainSelect = defineField((f: FieldOf<string, Options>) => {
  const api = createPrimitive(choice, f);
  return (
    <select {...api.selectProps()}>
      <For each={api.options()} keyed={false}>
        {(option) => <option {...api.optionProps(option().value)}>{option().label}</option>}
      </For>
    </select>
  );
});

export const TerrainDifficulty = defineField(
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
                <small>{dataOf<Difficulty | undefined>(option(), undefined)?.note}</small>
              </label>
            );
          }}
        </For>
      </div>
    );
  },
  { wrap: 'inline' },
);
`;export{e as default};