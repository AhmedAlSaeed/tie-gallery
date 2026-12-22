var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import {
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  createPrimitive,
  type WrapOf,
} from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { choice, slider, text } from '@tiekit/form/primitives';
import { dataOf } from '../../plugins/data-of';
import { cabins, destinations } from './data';
import { firstLaunchDay } from './logic';

type Textual = {
  readonly placeholder?: string;
  readonly autocomplete?: string;
  readonly format?: 'email';
};
type Range = {
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
};
type Options = {
  readonly options?: readonly { readonly value: string; readonly label: string }[];
  readonly className?: string;
};

const errorLine = (message: string | undefined): JSX.Element => (
  <span aria-live="polite">{message}</span>
);

export const OrbitFrame = defineField((f: WrapOf<{ readout?: boolean }>) => {
  const seats = (): number | undefined =>
    f.props.readout && typeof f.field.value === 'number' ? f.field.value : undefined;
  return (
    <FieldWrapper class="orbit-field">
      <FieldLabel
        render={(view) => (
          <>
            {view.f.props.label}
            <Show when={seats()}>{(count) => <> · {count()}</>}</Show>
          </>
        )}
      />
      <FieldControl />
      <FieldError class="orbit-error" render={(view) => errorLine(view.errors[0])} />
    </FieldWrapper>
  );
});

export const OrbitFieldset = defineField((f: WrapOf<{ readout?: boolean }>) => {
  const extra = (): string => {
    const value = f.field.props['className'];
    return typeof value === 'string' ? \` \${value}\` : '';
  };
  return (
    <FieldWrapper>
      <fieldset
        class={\`orbit-fieldset\${extra()}\`}
        aria-describedby={f.field.control['aria-describedby']}
      >
        <FieldLabel as="legend" />
        <FieldControl />
        <FieldError class="orbit-error" render={(view) => errorLine(view.errors[0])} />
      </fieldset>
    </FieldWrapper>
  );
});

export const OrbitText = defineField((f: FieldOf<string, Textual>) => {
  const field = createPrimitive(text, f);
  return <input {...field.inputProps()} autocomplete={f.props.autocomplete} />;
});

export const OrbitDate = defineField((f: FieldOf<string, Textual>) => {
  const field = createPrimitive(text, f);
  return <input {...field.inputProps()} type="date" min={firstLaunchDay()} />;
});

export const OrbitSeats = defineField((f: FieldOf<number, Range>) => {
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

export const OrbitDestination = defineField(
  (f: FieldOf<string, Options>) => {
    const api = createPrimitive(choice, f);
    return (
      <div class="orbit-dest-grid">
        <For each={api.options()} keyed={false}>
          {(option) => {
            const dest = () => dataOf(option(), destinations[0]!);
            const active = () => api.value() === option().value;
            return (
              <button
                type="button"
                class={active() ? 'orbit-dest orbit-dest-active' : 'orbit-dest'}
                aria-pressed={active() ? 'true' : 'false'}
                onClick={() => api.select(option().value)}
                onBlur={() => f.markTouched()}
              >
                <span class="orbit-dest-dot" style={{ background: dest().color }} />
                <span class="orbit-dest-copy">
                  <strong>{dest().name}</strong>
                  <small>{dest().tag}</small>
                </span>
                <span class="orbit-dest-days">{dest().days}d</span>
              </button>
            );
          }}
        </For>
      </div>
    );
  },
  { wrap: 'inline' },
);

export const OrbitCabin = defineField(
  (f: FieldOf<string, Options>) => {
    const api = createPrimitive(choice, f);
    return (
      <div {...api.listProps()} class="orbit-cabins">
        <For each={api.options()} keyed={false}>
          {(option) => {
            const item = () => api.itemProps(option().value);
            const active = () => item()['aria-checked'] === 'true';
            return (
              <label class={active() ? 'orbit-cabin orbit-cabin-active' : 'orbit-cabin'}>
                <input
                  id={String(item()['id'])}
                  type="radio"
                  name={f.control.name}
                  value={String(option().value)}
                  checked={active()}
                  onChange={() => api.select(option().value)}
                />
                <span class="orbit-cabin-name">{option().label}</span>
                <span class="orbit-cabin-note">{dataOf(option(), cabins[0]!).note}</span>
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