var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import { createPrimitive } from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { sortable } from '@tiekit/form/sortable';
import { GLIDE } from './desk';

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
  const rungs = {
    get items() {
      return reply().map((key) => ({ key }));
    },
    get state() {
      return { disabled: marked(), readonly: false };
    },
    move: (from: number, to: number): void => {
      const next = [...reply()];
      next.splice(to, 0, ...next.splice(from, 1));
      f.setValue(next);
    },
  };
  const sort = createPrimitive(sortable, rungs, {
    axis: 'y',
    animate: GLIDE,
    label: ({ key }) => key,
    messages: {
      handle: ({ label, position }) =>
        \`\${label}, place \${position}. Use the up and down arrows to move it\`,
      moved: ({ label, position }) => \`\${label} is now in place \${position}.\`,
    },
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
      <ol {...sort.listProps()} class="press-rungs">
        <For each={reply()}>
          {(offer, index) => (
            <li
              {...sort.itemProps({ key: offer })}
              class="press-rung"
              data-mark={mark(offer, index())}
            >
              <button {...sort.handleProps({ key: offer })} class="press-grip" disabled={marked()}>
                <b>{sort.placeOf({ key: offer }) + 1}</b>
                <i aria-hidden="true" />
              </button>
              <span>{offer}</span>
            </li>
          )}
        </For>
      </ol>
      <p {...sort.statusProps()} class="press-said">
        {sort.status()}
      </p>
    </Show>
  );
});
`;export{e as default};