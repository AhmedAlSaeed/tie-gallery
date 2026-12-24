var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  injectForm,
  type TieListExtras,
} from '@tiekit/form-solid';
import {
  defineField,
  type FieldOf,
  type NodeOf,
  type WrapOf,
} from '@tiekit/form-solid/define-field';
import { text } from '@tiekit/form/primitives';
import {
  isLevel,
  LENGTH,
  LIMITS,
  MAX_ARMS,
  NARROW,
  pickerBox,
  PILL,
  placeBeside,
  sideOf,
  STUFFS,
  type Point,
  type Rig,
  type Stuff as Kind,
} from './balance';
import { at, Glyph, PlaceContext, spotOf, usePlace, useRig, useSpot, type Spot } from './scene';

type Named = { readonly label?: string };

const nameOf = (spot: Spot): string => (spot === 'last' ? 'Last piece' : \`Arm \${spot + 1}\`);

export const Tag = defineField((_f: WrapOf<object>) => (
  <FieldWrapper>
    <FieldLabel class="cp-label" />
    <FieldControl />
    <FieldError class="cp-error" />
  </FieldWrapper>
));

export const Tail = defineField((f: NodeOf<object>) => (
  <div role="group" aria-label="Last piece">
    {f.children}
  </div>
));

export const Card = defineField((f: NodeOf<object>) => <div class="cp-card">{f.children}</div>);

export const Title = defineField((f: FieldOf<string, Named>) => {
  const api = createPrimitive(text, f);
  return (
    <input
      {...api.inputProps()}
      class="cp-title"
      placeholder="Name it"
      autocomplete="off"
      spellcheck={false}
    />
  );
});

function AtPiece(props: { readonly class: string; readonly children: JSX.Element }): JSX.Element {
  const rig = useRig();
  const spot = useSpot();
  const hung = () => spotOf(rig.rig(), spot());
  return (
    <div
      class={props.class}
      data-active={rig.active() === spot() ? '' : undefined}
      style={{
        ...at(hung(), rig.room()),
        '--size': \`\${(hung().size / rig.room().width) * 100}cqw\`,
      }}
      onFocusIn={() => rig.hold(spot())}
    >
      {props.children}
    </div>
  );
}

export const Stuff = defineField((f: FieldOf<Kind, Named>) => {
  const rig = useRig();
  const place = usePlace();
  const spot = () => place().spot;
  const picker = (): Point => {
    const rest: Rig = rig.rest();
    return placeBeside(rest, spotOf(rest, spot()), PILL, rig.room(), rig.pixels());
  };
  return (
    <AtPiece class="cp-stuffs">
      <div class="cp-pill" style={{ '--dx': \`\${picker().x}px\`, '--dy': \`\${picker().y}px\` }}>
        <div role="radiogroup" aria-label={\`\${nameOf(spot())}, made of\`}>
          <For each={STUFFS}>
            {(stuff, index) => (
              <label data-on={f.value === stuff ? '' : undefined} title={stuff}>
                <input
                  {...f.control}
                  id={index() === 0 ? f.control.id : \`\${f.control.id}-\${stuff}\`}
                  type="radio"
                  value={stuff}
                  checked={f.value === stuff}
                  aria-label={stuff}
                  onChange={() => f.setValue(stuff)}
                />
                <Glyph stuff={stuff} />
              </label>
            )}
          </For>
        </div>
        <Show when={place().drop}>
          {(drop) => (
            <button
              type="button"
              class="cp-snip"
              aria-label={\`Take \${nameOf(spot()).toLowerCase()} down\`}
              onClick={() => drop()()}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4.500 10L12.500 2M11.500 10L3.500 2M3.500 14A2 2 0 1 0 3.400 10.200A2 2 0 0 0 3.500 14M12.500 14A2 2 0 1 0 12.400 10.200A2 2 0 0 0 12.500 14" />
              </svg>
            </button>
          )}
        </Show>
      </div>
    </AtPiece>
  );
});

function dragged(
  move: (dx: number, dy: number) => void,
): (event: PointerEvent & { readonly currentTarget: HTMLElement }) => void {
  return (event) => {
    if (event.button !== 0) return;
    const { clientX, clientY, currentTarget: held, pointerId } = event;
    event.preventDefault();
    held.querySelector('input')?.focus({ preventScroll: true });
    held.setPointerCapture(pointerId);
    const follow = (next: PointerEvent): void =>
      move(next.clientX - clientX, next.clientY - clientY);
    const stop = (): void => {
      held.removeEventListener('pointermove', follow);
      held.removeEventListener('pointerup', stop);
      held.removeEventListener('pointercancel', stop);
    };
    held.addEventListener('pointermove', follow);
    held.addEventListener('pointerup', stop);
    held.addEventListener('pointercancel', stop);
  };
}

const clamp = (value: number, least: number, most: number): number =>
  Math.max(least, Math.min(most, value));

export const Grams = defineField((f: FieldOf<number, Named>) => {
  const rig = useRig();
  const spot = useSpot();
  const stuff = (): Kind => {
    const place = spot();
    const { arms, last } = rig.now();
    return (place === 'last' ? last : arms[place]?.piece)?.stuff ?? 'tin';
  };
  const grams = () => f.value ?? 1;
  const error = (): Point => {
    const rest: Rig = rig.rest();
    const [room, scale, active] = [rig.room(), rig.pixels(), rig.active()];
    const size = { width: room === NARROW ? 150 : 200, height: 54 };
    const picker = active === undefined ? [] : [pickerBox(rest, spotOf(rest, active), room, scale)];
    return placeBeside(rest, spotOf(rest, spot()), size, room, scale, picker);
  };
  return (
    <AtPiece class="cp-piece">
      <div
        class="cp-grip"
        onPointerDown={(event) => {
          const from = grams();
          const [least, most] = LIMITS[stuff()];
          rig.hold(spot());
          dragged((_dx, dy) => f.setValue(clamp(from + Math.round(dy / 16), least, most)))(event);
        }}
      >
        <input
          {...f.control}
          type="range"
          min={1}
          max={12}
          step={1}
          value={grams()}
          aria-label={\`\${nameOf(spot())}, weight\`}
          aria-valuetext={\`\${grams()} grams of \${stuff()}\`}
          onInput={(event) => f.setValue(event.currentTarget.valueAsNumber)}
          onBlur={f.markTouched}
        />
      </div>
      <span class="cp-weight" aria-hidden="true">
        {grams()} g
      </span>
      <div class="cp-trouble" style={{ '--dx': \`\${error().x}px\`, '--dy': \`\${error().y}px\` }}>
        <FieldError class="cp-error" />
      </div>
    </AtPiece>
  );
});

export const Rod = defineField((f: FieldOf<number, Named>) => {
  const rig = useRig();
  const spot = useSpot();
  const index = (): number => {
    const place = spot();
    return place === 'last' ? 0 : place;
  };
  const arm = () => rig.rig().arms[index()];
  const hold = () => f.value ?? LENGTH / 2;
  const unit = () => rig.room().unit * 0.9 ** index();
  const tilt = () => rig.tilts()[index()] ?? 0;
  const words = (): string => {
    if (isLevel(tilt())) return 'level';
    const degrees = Math.round(Math.abs(tilt()));
    return \`tips \${degrees} degrees towards \${tilt() > 0 ? 'the arms below' : 'its own piece'}\`;
  };
  const form = injectForm();
  const blamed = () => !isLevel(tilt()) && form.fieldState('arms').issues.length > 0;
  const left = () => (sideOf(index()) === 1 ? hold() : LENGTH - hold());
  return (
    <Show when={arm()}>
      {(rigged) => (
        <div
          class="cp-slide"
          data-level={isLevel(tilt()) ? '' : undefined}
          style={{
            ...at(rigged().pivot, rig.room()),
            '--turn': \`\${rigged().angle}deg\`,
            '--wide': \`\${((LENGTH * unit()) / rig.room().width) * 100}cqw\`,
            '--left': \`\${((left() * unit()) / rig.room().width) * 100}cqw\`,
          }}
          onFocusIn={() => rig.hold(spot())}
          onPointerDown={(event) => {
            const from = hold();
            const side = sideOf(index());
            const step = unit() * rig.pixels();
            dragged((dx) =>
              f.setValue(clamp(Math.round((from - (side * dx) / step) * 2) / 2, 1, LENGTH - 1)),
            )(event);
          }}
        >
          <input
            {...f.control}
            type="range"
            min={1}
            max={LENGTH - 1}
            step={0.5}
            value={hold()}
            aria-invalid={blamed() ? 'true' : undefined}
            aria-label={\`\${nameOf(spot())}, where the rod hangs\`}
            aria-valuetext={\`\${hold()} of \${LENGTH} from its piece, \${words()}\`}
            onInput={(event) => f.setValue(event.currentTarget.valueAsNumber)}
            onBlur={f.markTouched}
          />
        </div>
      )}
    </Show>
  );
});

export const Arms = defineField((f: FieldOf<readonly unknown[], Named> & TieListExtras) => {
  const rig = useRig();
  let more: HTMLButtonElement | undefined;
  const full = () => f.items.length >= MAX_ARMS;
  const drop = (index: number): void => {
    f.remove(index);
    rig.hold(undefined);
    more?.focus();
  };
  return (
    <div class="cp-arms" role="group" aria-label="Arms, from the top">
      <For each={f.items}>
        {(item) => (
          <div role="group" aria-label={nameOf(item.index)}>
            <PlaceContext
              value={() => ({
                spot: item.index,
                drop: f.items.length === 1 ? undefined : () => drop(item.index),
              })}
            >
              {item.node}
            </PlaceContext>
          </div>
        )}
      </For>
      <div class="cp-more">
        <p>Slide a rod through its loop. Pull a piece down to make it heavier.</p>
        <button
          type="button"
          ref={(element) => {
            more = element;
          }}
          aria-disabled={full() ? 'true' : undefined}
          onClick={() => {
            if (!full()) f.append();
          }}
        >
          {full() ? 'No room for more' : 'Add an arm'}
        </button>
      </div>
    </div>
  );
});
`;export{e as default};