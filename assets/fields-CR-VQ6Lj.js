var e=`/** @jsxImportSource @solidjs/web */
import {
  createEffect,
  createMemo,
  createSignal,
  For,
  omit,
  onCleanup,
  Show,
  untrack,
} from 'solid-js';
import type { JSX } from '@solidjs/web';
import { assume } from '@tiekit/core';
import {
  createPrimitive,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldWrapper,
  inject,
  type WrapOf,
} from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { choice, slider, text } from '@tiekit/form/primitives';
import { EarChip, EyeChip, KeepsakeChip, MoodChip } from './chips';
import { Creature } from './creature';
import { furs, type Coat, type Ears, type Eyes, type Keepsake, type Mood } from './data';
import { springs } from './motion';
import { SPIRIT } from './token';

type Options = {
  readonly label?: string;
  readonly options?: readonly { readonly value: string; readonly label: string }[];
};
type Dial = {
  readonly label?: string;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
};

export const SpiritGroup = defineField((f: WrapOf<object>) => (
  <FieldWrapper class={\`pk-group pk-\${f.field.path}\`}>
    <fieldset>
      <FieldLabel as="legend" class="pk-legend" />
      <FieldControl />
      <FieldError class="pk-error" render={(view) => view.errors[0]} />
    </fieldset>
  </FieldWrapper>
));

export const SpiritLine = defineField((f: WrapOf<object>) => (
  <FieldWrapper class={\`pk-line pk-\${f.field.path}\`}>
    <FieldLabel class="pk-line-label" />
    <FieldControl />
    <FieldDescription class="pk-hint" />
    <FieldError class="pk-error" render={(view) => view.errors[0]} />
  </FieldWrapper>
));

export const SpiritName = defineField(
  (f: FieldOf<string, { readonly label?: string; readonly placeholder?: string }>) => {
    const field = createPrimitive(text, f);
    return (
      <span class="pk-write">
        <input {...field.inputProps()} autocomplete="off" spellcheck={false} />
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3 17l1-4.5L13.5 3a1.9 1.9 0 0 1 2.7 0l.8.8a1.9 1.9 0 0 1 0 2.7L7.5 16Z" />
        </svg>
      </span>
    );
  },
  { wrap: 'line' },
);

type Shelf = 'keepsake' | 'eyes' | 'ears' | 'mood';

const chips: Readonly<Record<Shelf, (value: string) => JSX.Element>> = {
  keepsake: (value) => <KeepsakeChip kind={assume<Keepsake>(value)} />,
  eyes: (value) => <EyeChip kind={assume<Eyes>(value)} />,
  ears: (value) => <EarChip kind={assume<Ears>(value)} />,
  mood: (value) => <MoodChip kind={assume<Mood>(value)} />,
};

export const SpiritPick = defineField((f: FieldOf<string, Options & { readonly shelf: Shelf }>) => {
  const api = createPrimitive(choice, f);
  const shelf = createMemo(() => f.props.shelf);
  return (
    <div {...omit(api.listProps(), 'onKeyDown')} class="pk-chips">
      <For each={api.options()} keyed={false}>
        {(option) => {
          const name = createMemo(() => String(option().value));
          return (
            <label class="pk-chip" data-on={api.value() === option().value ? '' : undefined}>
              <input {...api.radioProps(option().value)} />
              <span class="pk-chip-art" aria-hidden="true">
                {chips[shelf()](name())}
              </span>
              <span class="pk-chip-name">{option().label}</span>
            </label>
          );
        }}
      </For>
    </div>
  );
});

const pebbles = [
  'M6 30C2 14 16 4 32 5C48 5 58 16 55 30C52 44 40 47 28 46C16 46 8 42 6 30Z',
  'M5 26C6 10 20 5 34 6C50 8 58 18 55 32C50 46 36 47 24 45C12 43 4 38 5 26Z',
  'M7 32C2 18 12 8 26 5C42 3 56 12 56 26C56 42 42 48 30 46C18 46 10 42 7 32Z',
] as const;

const Pebble = (props: { readonly coat: Coat; readonly at: number }): JSX.Element => {
  const fur = () => furs[props.coat];
  const path = () => pebbles[props.at % pebbles.length] ?? pebbles[0];
  return (
    <svg viewBox="0 0 60 52" aria-hidden="true" fill="none" stroke-linecap="round">
      <path d={path()} fill={fur().deep} transform="translate(0 3)" />
      <path d={path()} fill={fur().base} />
      <g fill={fur().mark} stroke={fur().mark}>
        <Show when={fur().pattern === 'spots'}>
          <circle cx="20" cy="30" r="4" />
          <circle cx="36" cy="20" r="5" />
          <circle cx="42" cy="35" r="3" />
        </Show>
        <Show when={fur().pattern === 'stars'}>
          <circle cx="18" cy="30" r="1" />
          <circle cx="34" cy="18" r="1.4" />
          <circle cx="43" cy="32" r="1" />
          <circle cx="29" cy="37" r="0.8" />
        </Show>
        <Show when={fur().pattern === 'bands'}>
          <path d="M9 34Q30 44 53 32M7 22Q30 32 55 21" fill="none" stroke-width="4" />
        </Show>
        <Show when={fur().pattern === 'dashes'}>
          <path d="M14 24H24M36 18H44M22 36H38" stroke-width="3" />
        </Show>
        <Show when={fur().pattern === 'flecks'}>
          <path d="M16 28q3 3 6 0M34 20q3 3 6 0M36 36q3 3 6 0" fill="none" stroke-width="3" />
        </Show>
      </g>
      <path d="M14 18C18 11 28 9 36 10" stroke={fur().light} stroke-width="5" />
    </svg>
  );
};

export const SpiritCoat = defineField(
  (f: FieldOf<string, Options & { readonly onSearch?: (query: string) => void }>) => {
    const api = createPrimitive(choice, f);
    const [query, setQuery] = createSignal('');
    const search = (next: string): void => {
      setQuery(next);
      f.props.onSearch?.(next);
    };
    const takeFirst = (): void => {
      const first = api.options()[0];
      if (first === undefined) return;
      api.select(first.value);
      search('');
    };
    return (
      <div class="pk-brook">
        <label class="pk-sign">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M13 13l5 5M8.5 14.5a6 6 0 1 0 0-12a6 6 0 0 0 0 12Z" />
          </svg>
          <input
            type="search"
            aria-label="Find a coat"
            placeholder="Find a coat"
            autocomplete="off"
            value={query()}
            onInput={(event) => search(event.currentTarget.value)}
            onKeyDown={(event) => {
              if (event.key !== 'Enter') return;
              event.preventDefault();
              takeFirst();
            }}
          />
        </label>
        <div {...omit(api.listProps(), 'onKeyDown')} class="pk-stones">
          <For each={api.options()} keyed={false}>
            {(option, index) => (
              <label class="pk-stone" data-on={api.value() === option().value ? '' : undefined}>
                <input {...api.radioProps(option().value)} />
                <Pebble coat={assume<Coat>(option().value)} at={index} />
                <span>{option().label}</span>
              </label>
            )}
          </For>
          <Show when={api.options().length === 0}>
            <p class="pk-none">No coat by that name.</p>
          </Show>
        </div>
      </div>
    );
  },
);

export const SpiritShell = defineField(
  (f: FieldOf<number, Dial>) => {
    const api = createPrimitive(slider, f);
    const turn = (): number => {
      const span = api.max() - api.min();
      return ((Number(api.value()) - api.min()) / span) * 260 - 130;
    };
    return (
      <span class="pk-shell">
        <input {...api.inputProps()} />
        <svg viewBox="-34 -34 68 68" aria-hidden="true" fill="none" stroke-linecap="round">
          <path
            d="M-22 22A31 31 0 1 1 22 22"
            stroke="#3f3a5c"
            stroke-opacity="0.22"
            stroke-width="4"
          />
          <path
            d="M-22 22A31 31 0 1 1 22 22"
            stroke="#e4753c"
            stroke-width="4"
            pathLength="100"
            stroke-dasharray={\`\${((turn() + 130) / 260) * 100} 200\`}
          />
          <g style={{ transform: \`rotate(\${turn()}deg)\` }}>
            <circle r="24" fill="#c98a4f" />
            <circle r="24" stroke="#7d4a25" stroke-width="2" />
            <path
              d="M0 -22C15 -20 20 -4 14 8C8 18 -8 17 -13 7C-17 -4 -9 -13 1 -12C9 -10 10 0 5 5C0 8 -6 5 -5 -1C-4 -4 0 -5 2 -2"
              stroke="#7d4a25"
              stroke-width="3.4"
            />
            <path d="M-17 -10C-13 -17 -7 -19 -4 -19" stroke="#ffe0b0" stroke-width="4" />
            <circle cy="-25" r="4.4" fill="#fffbe6" stroke="#7d4a25" stroke-width="2" />
          </g>
        </svg>
        <output>{Number(api.value())}</output>
      </span>
    );
  },
  { wrap: 'line' },
);

export const SpiritBody = defineField(
  (f: FieldOf<number, Dial>) => {
    const api = createPrimitive(slider, f);
    const spirit = inject(SPIRIT);
    const [tall, setTall] = createSignal(untrack(() => Number(api.value())));
    let svg: SVGSVGElement | undefined;
    const pose = springs({ squash: 0, sway: 0, x: 0, y: 0 }, (now) => {
      svg?.style.setProperty('--squash', now.squash.toFixed(4));
      svg?.style.setProperty('--sway', \`\${now.sway.toFixed(2)}deg\`);
      svg?.style.setProperty('--look-x', \`\${now.x.toFixed(2)}px\`);
      svg?.style.setProperty('--look-y', \`\${now.y.toFixed(2)}px\`);
    });
    const height = springs(
      { tall: untrack(tall) },
      (now) => setTall(Math.min(12, Math.max(-0.5, now.tall))),
      { stiffness: 260, damping: 13 },
    );
    createEffect(
      () => Number(api.value()),
      (next) => height.aim({ tall: next }),
    );
    const parts = createMemo(() => {
      const { look } = spirit();
      return [look.ears, look.eyes, look.keepsake, look.coat, look.mood].join();
    });
    const pressed = createMemo(() => spirit().pressed);
    createEffect(parts, () => pose.kick({ squash: -2.6, sway: 40 }), { defer: true });
    createEffect(pressed, () => pose.kick({ squash: 5, sway: -60 }), { defer: true });

    const watch = (event: PointerEvent): void => {
      if (svg === undefined) return;
      const box = svg.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height * 0.55);
      const far = Math.hypot(dx, dy) || 1;
      const pull = Math.min(1, far / 160);
      pose.aim({ x: (dx / far) * pull * 3.6, y: (dy / far) * pull * 3.2 });
    };
    let grip: { id: number; x: number; y: number; from: number; moved: boolean } | undefined;
    const grab = (event: PointerEvent): void => {
      if (event.button !== 0) return;
      grip = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        from: Number(api.value()),
        moved: false,
      };
      if (event.currentTarget instanceof Element)
        event.currentTarget.setPointerCapture?.(event.pointerId);
      pose.aim({ squash: -0.1 });
    };
    const drag = (event: PointerEvent): void => {
      if (grip === undefined || event.pointerId !== grip.id) return;
      const up = grip.y - event.clientY;
      const side = event.clientX - grip.x;
      if (Math.hypot(up, side) > 5) grip.moved = true;
      if (!grip.moved) return;
      api.set(grip.from + up / 14);
      const held = grip.from + up / 14;
      const over = held - Math.min(10, Math.max(1, held));
      pose.aim({ squash: over * 0.03, sway: Math.max(-16, Math.min(16, side * 0.16)) });
    };
    const drop = (event: PointerEvent): void => {
      if (grip === undefined || event.pointerId !== grip.id) return;
      pose.aim({ squash: 0, sway: 0 });
      if (!grip.moved) pose.kick({ squash: -3.4, sway: event.clientX % 2 === 0 ? 50 : -50 });
      grip = undefined;
      f.markTouched();
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('pointermove', watch, { passive: true });
      onCleanup(() => {
        window.removeEventListener('pointermove', watch);
        pose.stop();
        height.stop();
      });
    }
    return (
      <div class="pk-body">
        <div
          {...api.thumbProps(0)}
          class="pk-thumb"
          aria-orientation="vertical"
          onPointerDown={grab}
          onPointerMove={drag}
          onPointerUp={drop}
          onPointerCancel={drop}
          onBlur={() => f.markTouched()}
        >
          <svg
            ref={(element) => {
              svg = element;
            }}
            viewBox="13 44 294 315"
            class="pk-creature"
            aria-hidden="true"
          >
            <Creature look={{ ...spirit().look, stretch: tall() }} uid="pk-main" />
          </svg>
        </div>
      </div>
    );
  },
  { wrap: 'line' },
);
`;export{e as default};