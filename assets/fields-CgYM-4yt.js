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
import { choice, slider, text } from '@tiekit/form/primitives';
import { cabinById, destinationById, firstLaunchDay } from './logic';

type Textual = {
  readonly placeholder?: string;
  readonly autocomplete?: string;
  readonly format?: 'email';
};
type Range = {
  readout?: boolean;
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

function OrbitFrame(props: TieWrapperProps<{ readout?: boolean }>): JSX.Element {
  const seats = (): number | undefined =>
    props.f.props.readout && typeof props.f.value === 'number' ? props.f.value : undefined;
  return (
    <FieldWrapper
      f={props.f}
      wrapper={props.wrapper}
      errorSink={props.errorSink}
      class="orbit-field"
    >
      <FieldLabel
        render={(view) => (
          <>
            {view.f.props.label}
            <Show when={seats()}>{(count) => <> · {count()}</>}</Show>
          </>
        )}
      />
      <FieldControl>{props.children}</FieldControl>
      <FieldError class="orbit-error" render={(view) => errorLine(view.errors[0])} />
    </FieldWrapper>
  );
}

function OrbitFieldset(props: TieWrapperProps<{ readout?: boolean }>): JSX.Element {
  const extra = (): string => {
    const value = props.f.props['className'];
    return typeof value === 'string' ? \` \${value}\` : '';
  };
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink}>
      <fieldset
        class={\`orbit-fieldset\${extra()}\`}
        aria-describedby={props.f.control['aria-describedby']}
      >
        <FieldLabel as="legend" />
        <FieldControl>{props.children}</FieldControl>
        <FieldError class="orbit-error" render={(view) => errorLine(view.errors[0])} />
      </fieldset>
    </FieldWrapper>
  );
}

const orbitField = createFieldFactory({
  wrappers: { field: OrbitFrame, inline: OrbitFieldset },
});

export const OrbitText = orbitField((f: FieldOf<string, Textual>) => {
  const field = createPrimitive(text, f);
  return <input {...field.inputProps()} autocomplete={f.props.autocomplete} />;
});

export const OrbitDate = orbitField((f: FieldOf<string, Textual>) => {
  const field = createPrimitive(text, f);
  return <input {...field.inputProps()} type="date" min={firstLaunchDay()} />;
});

export const OrbitSeats = orbitField((f: FieldOf<number, Range>) => {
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

export const OrbitDestination = orbitField(
  (f: FieldOf<string, Options>) => {
    const api = createPrimitive(choice, f);
    return (
      <div class="orbit-dest-grid">
        <For each={api.options()} keyed={false}>
          {(option) => {
            const dest = () => destinationById(String(option().value));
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
  { wrapper: 'inline' },
);

export const OrbitCabin = orbitField(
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
                <span class="orbit-cabin-note">{cabinById(String(option().value)).note}</span>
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