var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, For, Show } from 'solid-js';
import {
  createPrimitive,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type NodeOf,
  type WrapOf,
} from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { checkboxGroup, choice, number } from '@tiekit/form/primitives';
import { ROW_LETTERS, SnackPicture } from './art';
import { COLUMNS, PLACES, ROWS, type SnackArt } from './data';
import { curveAt, hashOf, offsetOf } from './logic';

type Choices = {
  readonly label?: string;
  readonly options?: readonly {
    readonly value: string;
    readonly label: string;
    readonly disabled?: boolean;
  }[];
};
type Steps = { readonly label?: string; readonly art?: SnackArt; readonly unit?: string };

const KERNELS = [0, 1, 2, 3, 4, 5, 6] as const;
const nameOf = (value: unknown): string => (typeof value === 'string' ? value : '');

export const CinemaSnack = defineField((f: WrapOf) => (
  <FieldWrapper class={\`velvet-snack \${nameOf(f.field.props['className'])}\`}>
    <FieldLabel class="velvet-snack-name" />
    <FieldControl />
    <FieldError class="velvet-error" render={(view) => view.errors[0]} />
  </FieldWrapper>
));

export const CinemaGroup = defineField((f: WrapOf) => (
  <FieldWrapper class={nameOf(f.field.props['className'])}>
    <fieldset aria-describedby={f.field.control['aria-describedby']}>
      <FieldLabel as="legend" />
      <FieldDescription class="velvet-hint" />
      <FieldControl />
      <FieldError class="velvet-error" render={(view) => view.errors[0]} />
    </fieldset>
  </FieldWrapper>
));

export const CinemaCounter = defineField((f: NodeOf) => (
  <div class="velvet-counter">{f.children}</div>
));

export const CinemaMarquee = defineField(
  (f: FieldOf<string, Choices>) => {
    const api = createPrimitive(choice, f);
    return (
      <div {...api.listProps()} class="velvet-marquee">
        <For each={api.options()} keyed={false}>
          {(option) => (
            <label class="velvet-time">
              <input {...api.radioProps(option().value)} />
              <strong>{String(option().value)}</strong>
              <small>{option().label}</small>
            </label>
          )}
        </For>
      </div>
    );
  },
  { wrap: 'group' },
);

const MOVES: Readonly<Record<string, readonly [number, number]>> = {
  ArrowLeft: [0, -1],
  ArrowRight: [0, 1],
  ArrowUp: [-1, 0],
  ArrowDown: [1, 0],
};

export const CinemaSeats = defineField(
  (f: FieldOf<readonly string[], Choices & { readonly juniors?: number }>) => {
    const api = createPrimitive(checkboxGroup, f);
    const [current, setCurrent] = createSignal('D5');
    const stop = (): unknown => {
      const open = api.options().filter((seat) => seat.disabled !== true);
      return (open.find((seat) => seat.value === current()) ?? open[0])?.value;
    };
    const picked = (): readonly unknown[] => api.values();
    const isJunior = (seat: string): boolean =>
      picked().indexOf(seat) >= picked().length - (f.props.juniors ?? 0);
    const move = (event: KeyboardEvent & { currentTarget: HTMLElement }): void => {
      const step = MOVES[event.key];
      if (step === undefined) return;
      event.preventDefault();
      const from = event.target instanceof HTMLInputElement ? event.target.value : stop();
      const seats = api.options();
      const width = COLUMNS.length;
      let at = seats.findIndex((seat) => seat.value === from);
      let target = seats[at];
      do {
        const row = Math.floor(at / width) + step[0];
        const column = (at % width) + step[1];
        if (row < 0 || row >= ROWS.length || column < 0 || column >= width) return;
        at = row * width + column;
        target = seats[at];
      } while (target?.disabled === true);
      event.currentTarget
        .querySelector<HTMLInputElement>(\`input[value="\${target?.value}"]\`)
        ?.focus();
    };
    return (
      <div {...api.groupProps()} class="velvet-seats" onKeyDown={move}>
        <For each={ROWS}>
          {(row, rowIndex) => (
            <div class="velvet-row" style={{ '--depth': String(rowIndex()) }}>
              <For each={COLUMNS}>
                {(column) => {
                  const seat = \`\${row}\${column}\`;
                  const index = (): number => rowIndex() * COLUMNS.length + column - 1;
                  const option = () => api.options()[index()];
                  const taken = (): boolean => option()?.disabled === true;
                  const checked = (): boolean => api.isChecked(seat);
                  const head = (): string =>
                    checked() && isJunior(seat) ? '4' : String((hashOf(seat) >>> 5) % 4);
                  const spot = curveAt(row, offsetOf(column));
                  return (
                    <label
                      class="velvet-seat"
                      data-state={taken() ? 'taken' : checked() ? 'picked' : 'free'}
                      style={{
                        '--x': String(spot.x),
                        '--y': String(spot.y),
                        '--s': String(PLACES[row].scale),
                        '--mx': String(spot.smallX),
                        '--my': String(spot.smallY),
                        '--ms': String(PLACES[row].smallScale),
                        '--tilt': \`\${spot.tilt}deg\`,
                        '--wait': \`\${Math.abs(column - 5.5) * 24}ms\`,
                      }}
                    >
                      <input
                        {...api.itemProps(seat)}
                        aria-label={option()?.label}
                        tabindex={stop() === seat ? 0 : -1}
                        onFocus={() => setCurrent(seat)}
                      />
                      <Show when={taken() || checked()}>
                        <svg class="velvet-guest" aria-hidden="true">
                          <use href={\`#velvet-head-\${head()}\`} />
                        </svg>
                      </Show>
                      <svg class="velvet-chair" aria-hidden="true">
                        <use href="#velvet-chair" />
                      </svg>
                      <span class="velvet-plate" aria-hidden="true">
                        {seat}
                      </span>
                    </label>
                  );
                }}
              </For>
            </div>
          )}
        </For>
        <For each={ROW_LETTERS}>
          {(entry) => (
            <For each={[entry.left, entry.right]}>
              {(spot) => (
                <span
                  class="velvet-letter"
                  aria-hidden="true"
                  style={{
                    '--x': String(spot.x),
                    '--y': String(spot.y),
                    '--s': String(PLACES[entry.row].scale),
                  }}
                >
                  {entry.row}
                </span>
              )}
            </For>
          )}
        </For>
      </div>
    );
  },
  { wrap: 'group' },
);

export const CinemaStepper = defineField((f: FieldOf<number, Steps>) => {
  const [pops, setPops] = createSignal(0);
  const api = createPrimitive(number, f, () => ({
    messages: { increment: \`Add one: \${f.props.label}\`, decrement: \`Remove one: \${f.props.label}\` },
  }));
  const count = (): number => api.value() ?? 0;
  const add = (): void => {
    api.increment();
    setPops((value) => value + 1);
  };
  return (
    <div class="velvet-stepper" data-empty={count() === 0 ? 'true' : 'false'}>
      <button type="button" class="velvet-treat" tabindex={-1} aria-hidden="true" onClick={add}>
        <For each={[2, 1, 0]}>
          {(layer) => (
            <span
              class="velvet-copy"
              data-shown={layer === 0 || count() > layer ? 'true' : 'false'}
              style={{ '--layer': String(layer) }}
            >
              <SnackPicture art={f.props.art ?? 'corn'} />
            </span>
          )}
        </For>
        <Show when={pops()} keyed>
          {(run) => (
            <span class="velvet-pop" data-run={run} data-art={f.props.art}>
              <For each={KERNELS}>
                {(i) => (
                  <i
                    style={{
                      '--dx': \`\${(i - 3) * 13}\`,
                      '--dy': \`\${-34 - ((i * 17) % 30)}\`,
                      '--turn': \`\${(i - 3) * 90}deg\`,
                    }}
                  />
                )}
              </For>
            </span>
          )}
        </Show>
      </button>
      <span class="velvet-dial">
        <button {...api.decrementProps()}>−</button>
        <input {...api.inputProps()} />
        <button {...api.incrementProps()} onClick={add}>
          +
        </button>
      </span>
    </div>
  );
});
`;export{e as default};