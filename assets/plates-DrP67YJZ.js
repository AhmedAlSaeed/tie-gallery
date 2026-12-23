var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import { createPrimitive, inject } from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { slider } from '@tiekit/form/primitives';
import { Leaf, LemonSlice } from './art';
import { SEATS } from './data';
import { scatter, seatWord, strokes } from './logic';
import { TABLE } from './token';

const seats = Array.from({ length: SEATS }, (_, index) => index);
const mound = strokes(scatter(130, 25, 6), 4.2);
const peas = scatter(9, 21, 15);

export const Portion = () => (
  <g>
    <path
      d="M-29 4C-32 -14 -18 -29 2 -28C20 -28 31 -15 29 3C28 20 14 29 -3 28C-18 28 -28 18 -29 4Z"
      fill="#d9a03c"
    />
    <path d={mound} stroke="#fdeec2" stroke-width="4" />
    <For each={peas}>{(spot) => <circle cx={spot.x} cy={spot.y} r="3.4" fill="#86ad3c" />}</For>
    <LemonSlice at="translate(10 -8) scale(.66)" />
    <Leaf at="translate(-10 7) rotate(-30) scale(.86)" />
  </g>
);

export const Plates = defineField(
  (
    f: FieldOf<number, { readonly label?: string; readonly min?: number; readonly max?: number }>,
  ) => {
    const api = createPrimitive(slider, f);
    const table = inject(TABLE);
    const count = () => Number(api.value());
    let start: number | undefined;
    let moved = false;
    const under = (event: PointerEvent): number | undefined => {
      if (!(event.currentTarget instanceof HTMLElement)) return undefined;
      const found = Array.from(event.currentTarget.children).findIndex((child) => {
        const box = child.getBoundingClientRect();
        return (
          event.clientX >= box.left &&
          event.clientX <= box.right &&
          event.clientY >= box.top &&
          event.clientY <= box.bottom
        );
      });
      return found < 0 ? undefined : found + 1;
    };
    const press = (event: PointerEvent): void => {
      if (event.button !== 0 || !(event.currentTarget instanceof HTMLElement)) return;
      event.currentTarget.setPointerCapture?.(event.pointerId);
      start = under(event);
      moved = false;
    };
    const sweep = (event: PointerEvent): void => {
      const at = under(event);
      if (start === undefined || at === undefined || (at === start && !moved)) return;
      moved = true;
      api.set(at);
    };
    const lift = (): void => {
      if (start !== undefined && !moved) api.set(start === count() ? start - 1 : start);
      if (start !== undefined) f.markTouched();
      start = undefined;
    };
    return (
      <div
        {...api.thumbProps(0)}
        class="ah-seats"
        aria-valuetext={\`Supper for \${seatWord(count())}\`}
        onPointerDown={press}
        onPointerMove={sweep}
        onPointerUp={lift}
        onPointerCancel={() => {
          start = undefined;
        }}
        onBlur={() => f.markTouched()}
      >
        <For each={seats}>
          {(index) => (
            <div
              class="ah-seat"
              data-set={index < count() ? '' : undefined}
              data-next={index === count() ? '' : undefined}
              data-served={table().served && index < count() ? '' : undefined}
              style={{ '--seat': index }}
              ref={(element) => table().seat(index, element)}
            >
              <svg viewBox="-62 -56 124 112" fill="none" stroke-linecap="round">
                <g class="ah-spot" stroke="#a9906a" stroke-width="2">
                  <circle r="38" stroke-dasharray="5 6" />
                  <path d="M-8 0H8M0 -8V8" stroke-width="3" />
                </g>
                <g class="ah-plate">
                  <circle cx="3" cy="5" r="45" fill="#6b4e2c" opacity="0.28" />
                  <circle r="44" fill="#fbf7ee" />
                  <circle r="42.5" stroke="#7c93a0" stroke-width="2" />
                  <circle r="30" fill="#f1eadb" />
                  <path d="M-24 -17A30 30 0 0 1 8 -29" stroke="#cfc3ab" stroke-width="3" />
                  <g stroke="#8d8a83" stroke-width="3.4">
                    <path
                      d="M-54 34V-6M-54 -8V-30M-57.5 -14V-30M-50.5 -14V-30M-57.5 -14Q-54 -8 -50.5 -14"
                      stroke-width="2.2"
                    />
                    <path d="M54 34V-4" />
                    <path
                      d="M54 -2Q48 -14 53 -30Q57 -26 56 -2Z"
                      fill="#b9b5ac"
                      stroke-width="1.5"
                    />
                  </g>
                  <g class="ah-food">
                    <Portion />
                  </g>
                  <path
                    class="ah-wisp"
                    d="M-8 -4C-18 -16 2 -24 -8 -38M10 -2C0 -14 20 -22 10 -36"
                    stroke="#fff"
                    stroke-width="5"
                  />
                </g>
              </svg>
            </div>
          )}
        </For>
      </div>
    );
  },
);
`;export{e as default};