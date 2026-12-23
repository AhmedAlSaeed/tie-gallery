var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, flush, For, onCleanup } from 'solid-js';
import { keepFocusAcross } from '@tiekit/form/primitives';
import { inject } from '@tiekit/form-solid';
import { defineField } from '@tiekit/form-solid/define-field';
import { StepGlyph } from './art';
import type { Step } from './schema';
import { minutesOf, startsOf } from './logic';
import type { RowsField } from './rows';
import { TABLE } from './token';

export const Method = defineField(
  (f: RowsField) => {
    const table = inject(TABLE);
    const [held, setHeld] = createSignal<string>();
    const [said, setSaid] = createSignal('');
    const rows = (): readonly Step[] => table().steps;
    const starts = () => startsOf(rows());
    let track: HTMLElement | undefined;
    let release = (): void => {};

    const move = (from: number, to: number): void => {
      if (to < 0 || to >= rows().length || f.control.disabled === true) return;
      const name = rows()[from]?.step ?? 'Step';
      keepFocusAcross(
        () => f.move(from, to),
        track ?? null,
        (restore) => {
          flush();
          restore();
        },
      );
      setSaid(\`\${name} is now step \${to + 1} of \${rows().length}.\`);
    };

    const grab = (event: PointerEvent, key: string): void => {
      if (event.button !== 0 || !(event.currentTarget instanceof HTMLElement)) return;
      const block = event.currentTarget.closest('.ah-step');
      if (!(block instanceof HTMLElement) || track === undefined) return;
      const tall = getComputedStyle(track).flexDirection === 'column';
      const at = (moveEvent: PointerEvent): number =>
        tall ? moveEvent.clientY : moveEvent.clientX;
      const edge = (element: Element): readonly [number, number] => {
        const box = element.getBoundingClientRect();
        return tall ? [box.top, box.bottom] : [box.left, box.right];
      };
      let shift = 0;
      const [first] = edge(block);
      const hold = at(event) - first;
      const follow = (pointer: number): void => {
        const [now] = edge(block);
        shift += pointer - hold - now;
        block.style.translate = tall ? \`0 \${shift}px\` : \`\${shift}px 0\`;
      };
      const drag = (moveEvent: PointerEvent): void => {
        if (moveEvent.pointerId !== event.pointerId) return;
        const pointer = at(moveEvent);
        follow(pointer);
        const index = f.items.findIndex((item) => item.key === key);
        const [low, high] = edge(block);
        const before = block.previousElementSibling;
        const after = block.nextElementSibling;
        if (before !== null) {
          const [start, end] = edge(before);
          if (low < (start + end) / 2) {
            move(index, index - 1);
            follow(pointer);
            return;
          }
        }
        if (after !== null) {
          const [start, end] = edge(after);
          if (high > (start + end) / 2) {
            move(index, index + 1);
            follow(pointer);
          }
        }
      };
      release = (): void => {
        window.removeEventListener('pointermove', drag);
        window.removeEventListener('pointerup', release);
        window.removeEventListener('pointercancel', release);
        block.style.translate = '';
        setHeld(undefined);
        release = () => {};
      };
      window.addEventListener('pointermove', drag);
      window.addEventListener('pointerup', release);
      window.addEventListener('pointercancel', release);
      setHeld(key);
    };
    onCleanup(() => release());

    return (
      <div class="ah-method" role="group" aria-label={f.props.label}>
        <div
          class="ah-track"
          role="list"
          style={{ '--total': minutesOf(rows()), '--count': rows().length }}
          ref={(element) => {
            track = element;
          }}
        >
          <For each={f.items}>
            {(item) => {
              const row = () => rows()[item.index];
              return (
                <div
                  class="ah-step"
                  role="listitem"
                  data-art={row()?.art}
                  data-held={held() === item.key ? '' : undefined}
                  style={{ '--minutes': row()?.minutes ?? 1 }}
                >
                  <button
                    type="button"
                    class="ah-grip"
                    aria-label={\`Move \${row()?.step ?? 'step'}, step \${item.index + 1} of \${rows().length}\`}
                    aria-keyshortcuts="ArrowLeft ArrowRight"
                    onPointerDown={(event) => grab(event, item.key)}
                    onKeyDown={(event) => {
                      const by = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[
                        event.key
                      ];
                      if (by === undefined) return;
                      event.preventDefault();
                      move(item.index, item.index + by);
                    }}
                  >
                    <StepGlyph art={row()?.art ?? 'oil'} />
                    <svg class="ah-dots" viewBox="0 0 10 22" aria-hidden="true">
                      <path d="M2 3h.01M8 3h.01M2 11h.01M8 11h.01M2 19h.01M8 19h.01" />
                    </svg>
                  </button>
                  {item.node}
                  <span class="ah-start" aria-hidden="true">
                    {starts()[item.index]}
                  </span>
                </div>
              );
            }}
          </For>
          <span class="ah-end" aria-hidden="true">
            {minutesOf(rows())} min
          </span>
        </div>
        <p class="ah-sr" role="status">
          {said()}
        </p>
      </div>
    );
  },
  { wrap: 'none' },
);
`;export{e as default};