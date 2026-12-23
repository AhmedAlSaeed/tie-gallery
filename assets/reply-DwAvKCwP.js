var e=`/** @jsxImportSource @solidjs/web */
import { flush, For, Show } from 'solid-js';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { createReorder } from '../shared/reorder';

type Offer = {
  readonly label?: string;
  readonly kind?: string;
  readonly offers?: readonly string[];
  readonly answer?: readonly string[];
};

const LETTERS = 'ABCDEF';

export const DeckReply = defineField((f: FieldOf<readonly string[], Offer>) => {
  const reply = (): readonly string[] => f.value ?? [];
  const marked = (): boolean => (f.props.answer?.length ?? 0) > 0;
  const place = (from: number, to: number): void => {
    const next = [...reply()];
    next.splice(to, 0, ...next.splice(from, 1));
    f.setValue(next);
  };
  const order = createReorder({
    axis: 'y',
    item: '.press-rung',
    count: () => reply().length,
    move: place,
  });
  const mark = (text: string, index: number): string =>
    !marked()
      ? 'open'
      : f.props.kind === 'order'
        ? f.props.answer?.[index] === text
          ? 'right'
          : 'wrong'
        : f.props.answer?.includes(text)
          ? 'right'
          : reply().includes(text)
            ? 'wrong'
            : 'open';
  return (
    <Show
      when={f.props.kind === 'order'}
      fallback={
        <div
          class="press-offers"
          data-kind={f.props.kind}
          role="group"
          aria-labelledby={f.ids.label}
        >
          <For each={f.props.offers ?? []}>
            {(offer, index) => (
              <button
                type="button"
                class="press-offer"
                data-mark={mark(offer, index())}
                aria-pressed={reply().includes(offer) ? 'true' : 'false'}
                disabled={marked()}
                onClick={() => f.setValue([offer])}
              >
                <Show when={f.props.kind === 'choice'}>
                  <b>{LETTERS[index()]}</b>
                </Show>
                {offer}
              </button>
            )}
          </For>
        </div>
      }
    >
      <ol class="press-rungs" data-dragging={order.active() ? 'true' : 'false'}>
        <For each={reply()}>
          {(offer, index) => (
            <li
              class="press-rung"
              data-mark={mark(offer, index())}
              data-held={order.held(index()) ? 'true' : 'false'}
              style={{ '--shift': \`\${order.shiftOf(index())}px\` }}
            >
              <button
                type="button"
                class="press-grip"
                disabled={marked()}
                aria-label={\`\${offer}, place \${index() + 1}. Use the up and down arrows to move it\`}
                onPointerDown={(event) => order.start(event, index())}
                onKeyDown={(event) => {
                  const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
                  const to = index() + step;
                  if (step === 0 || to < 0 || to >= reply().length) return;
                  event.preventDefault();
                  const grip = event.currentTarget;
                  place(index(), to);
                  flush();
                  grip.focus({ preventScroll: true });
                }}
              >
                <b>{index() + 1}</b>
                <i aria-hidden="true" />
              </button>
              <span>{offer}</span>
            </li>
          )}
        </For>
      </ol>
    </Show>
  );
});
`;export{e as default};