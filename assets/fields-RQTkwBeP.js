var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, flush, For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { assume } from '@tiekit/core';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  inject,
  ROW,
  type NodeOf,
  type TieGroupExtras,
  type TieListExtras,
  type WrapOf,
} from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { checkbox, choice, slider, text } from '@tiekit/form/primitives';
import { createReorder } from '../shared/reorder';
import { Glyph, Motif, Star } from './art';
import { blankCard, type Card } from './data';
import { DESK } from './desk';
import { shuffled } from './logic';

type Named = { readonly label?: string; readonly placeholder?: string };
type Listed = FieldOf<readonly unknown[], Named> & TieListExtras;
type Choices = Named & {
  readonly options?: readonly { readonly value: string; readonly label: string }[];
};

const LETTERS = 'ABCDEF';
const cardOf = (value: unknown): Card => ({
  ...blankCard(),
  ...assume<Partial<Card>>(value ?? {}),
});

const turnOver = (button: HTMLElement, turn: () => void): void => {
  const card = button.closest('.press-turn');
  turn();
  flush();
  card
    ?.querySelector<HTMLElement>('.press-face:not([inert]) .press-flip')
    ?.focus({ preventScroll: true });
};

export const DeckFrame = defineField((f: WrapOf) => (
  <FieldWrapper class={\`press-field press-field-\${f.field.path.split('.').at(-1)}\`}>
    <fieldset aria-describedby={f.field.control['aria-describedby']}>
      <FieldLabel as="legend" class="press-legend" />
      <FieldControl />
      <FieldError class="press-error" render={(view) => view.errors[0]} />
    </fieldset>
  </FieldWrapper>
));

export const DeckGroup = defineField((f: FieldOf<object> & TieGroupExtras) => <>{f.children}</>, {
  wrap: 'none',
});

export const DeckFront = defineField((f: NodeOf) => {
  const desk = inject(DESK)();
  const row = inject(ROW)();
  const card = createMemo(() => cardOf(row.value));
  return (
    <div class="press-face press-front" inert={desk.flipped()}>
      <Motif kind={card().kind} />
      <span class="press-number">No. {row.index + 1}</span>
      {f.children}
      <ul
        class="press-preview"
        data-kind={card().kind}
        aria-label="How the answers look to a player"
      >
        <For each={shuffled(card())} keyed={false}>
          {(answer, index) => (
            <li>
              <b>
                {card().kind === 'choice' ? LETTERS[index] : card().kind === 'order' ? '?' : ''}
              </b>
              {answer() || 'Blank'}
            </li>
          )}
        </For>
      </ul>
      <button
        type="button"
        class="press-flip"
        onClick={(event) => turnOver(event.currentTarget, () => desk.flip(true))}
      >
        Set the answer
      </button>
    </div>
  );
});

export const DeckBack = defineField((f: NodeOf) => {
  const desk = inject(DESK)();
  const row = inject(ROW)();
  const kind = (): string => cardOf(row.value).kind;
  return (
    <div class="press-face press-back" data-kind={kind()} inert={!desk.flipped()}>
      <p class="press-ask">
        {kind() === 'choice'
          ? 'Tap the stamp beside the right one'
          : kind() === 'truth'
            ? 'Tap the half that is right'
            : 'Drag the rows into the right order'}
      </p>
      {f.children}
      <button
        type="button"
        class="press-flip"
        onClick={(event) => turnOver(event.currentTarget, () => desk.flip(false))}
      >
        Back to the question
      </button>
    </div>
  );
});

export const DeckTabs = defineField((f: FieldOf<string, Choices>) => {
  const api = createPrimitive(choice, f);
  return (
    <div {...api.listProps()} class="press-tabs">
      <For each={api.options()} keyed={false}>
        {(option) => (
          <label class="press-tab" data-kind={option().value}>
            <input {...api.radioProps(option().value)} />
            <Glyph kind={String(option().value)} />
            <span>{option().label}</span>
          </label>
        )}
      </For>
    </div>
  );
});

export const DeckPrompt = defineField((f: FieldOf<string, Named>) => {
  const api = createPrimitive(text, f);
  return <textarea {...api.inputProps()} rows={3} spellcheck={false} />;
});

export const DeckText = defineField(
  (f: FieldOf<string, Named>) => {
    const api = createPrimitive(text, f);
    const row = inject(ROW, { optional: true })();
    return (
      <input
        {...api.inputProps()}
        class="press-line"
        autocomplete="off"
        spellcheck={false}
        placeholder="Write here"
        aria-label={\`\${f.props.label} \${(row?.index ?? 0) + 1}\`}
      />
    );
  },
  { wrap: 'none' },
);

export const DeckStars = defineField(
  (
    f: FieldOf<
      number,
      Named & { readonly min?: number; readonly max?: number; readonly step?: number }
    >,
  ) => {
    const api = createPrimitive(slider, f);
    const count = (): number => Number(api.value() ?? 1);
    return (
      <span class="press-stars">
        <input {...api.inputProps()} aria-valuetext={\`\${count()} points\`} />
        <span aria-hidden="true">
          <For each={[1, 2, 3, 4, 5]}>{(at) => <Star off={at > count()} />}</For>
        </span>
      </span>
    );
  },
);

export const DeckRight = defineField(
  (f: FieldOf<boolean, Named>) => {
    const api = createPrimitive(checkbox, f);
    const row = inject(ROW)();
    return (
      <label class="press-stamp">
        <input {...api.inputProps()} type="radio" aria-label={\`Choice \${row.index + 1} is right\`} />
        <span aria-hidden="true">{f.value === true ? 'Right' : LETTERS[row.index]}</span>
      </label>
    );
  },
  { wrap: 'none' },
);

export const DeckHalves = defineField((f: FieldOf<boolean, Named>) => (
  <div class="press-halves" role="radiogroup" aria-labelledby={f.ids.label}>
    <For each={[true, false]}>
      {(side) => (
        <label class="press-half" data-side={side ? 'true' : 'false'}>
          <input
            type="radio"
            name={f.control.name}
            checked={f.value === side}
            onChange={() => f.setValue(side)}
          />
          <span>{side ? 'True' : 'False'}</span>
          <em aria-hidden="true">Right</em>
        </label>
      )}
    </For>
  </div>
));

const PileError = (props: { readonly f: Listed }): JSX.Element => (
  <p class="press-error" role="alert" id={props.f.ids.error}>
    {props.f.state.invalid ? props.f.issues[0]?.message : undefined}
  </p>
);

export const DeckChoices = defineField(
  (f: Listed) => {
    return (
      <div class="press-pile">
        <div class="press-choices" data-tie-list={f.path}>
          <For each={f.items}>
            {(item): JSX.Element => (
              <div
                class="press-choice"
                data-tie-row={item.key}
                data-right={
                  assume<Card['choices']>(f.value ?? [])[item.index]?.right ? 'true' : 'false'
                }
              >
                {item.node}
              </div>
            )}
          </For>
        </div>
        <PileError f={f} />
      </div>
    );
  },
  { wrap: 'none' },
);

export const DeckSteps = defineField(
  (f: Listed) => {
    const order = createReorder({
      axis: 'y',
      item: '.press-step',
      count: () => f.items.length,
      move: (from, to) => f.move(from, to),
    });
    return (
      <div class="press-pile">
        <div
          class="press-steps"
          data-tie-list={f.path}
          data-dragging={order.active() ? 'true' : 'false'}
        >
          <For each={f.items}>
            {(item) => (
              <div
                class="press-step"
                data-tie-row={item.key}
                data-held={order.held(item.index) ? 'true' : 'false'}
                style={{ '--shift': \`\${order.shiftOf(item.index)}px\` }}
              >
                <button
                  type="button"
                  class="press-grip"
                  aria-label={\`Step \${item.index + 1}. Use the up and down arrows to move it\`}
                  onPointerDown={(event) => order.start(event, item.index)}
                  onKeyDown={(event) => {
                    const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
                    const to = item.index + step;
                    if (step === 0 || to < 0 || to >= f.items.length) return;
                    event.preventDefault();
                    const grip = event.currentTarget;
                    f.move(item.index, to);
                    flush();
                    grip.focus({ preventScroll: true });
                  }}
                >
                  <b>{item.index + 1}</b>
                  <i aria-hidden="true" />
                </button>
                {item.node}
                <button
                  type="button"
                  class="press-drop"
                  aria-label={\`Remove step \${item.index + 1}\`}
                  disabled={f.items.length <= 2}
                  onClick={() => f.remove(item.index)}
                >
                  ×
                </button>
              </div>
            )}
          </For>
          <Show when={f.items.length < 5}>
            <button type="button" class="press-more" onClick={() => f.append()}>
              Add a step
            </button>
          </Show>
        </div>
        <PileError f={f} />
      </div>
    );
  },
  { wrap: 'none' },
);

export const DeckCards = defineField(
  (f: Listed) => {
    const desk = inject(DESK)();
    const middle = (): number => f.items.length / 2;
    const order = createReorder({
      axis: 'x',
      item: '.press-mini',
      count: () => f.items.length,
      move: (from, to) => {
        f.move(from, to);
        desk.show(to);
      },
    });
    const focusMini = (index: number): void => {
      flush();
      document.querySelector<HTMLElement>(\`[data-mini="\${index}"]\`)?.focus({ preventScroll: true });
    };
    const add = (card: unknown): void => {
      f.append();
      flush();
      f.replaceAt(f.items.length - 1, card);
      desk.show(f.items.length - 1);
    };
    const move = (step: number): void => {
      const to = desk.current() + step;
      if (to < 0 || to >= f.items.length) return;
      f.move(desk.current(), to);
      desk.show(to);
    };
    return (
      <div class="press-list" data-tie-list={f.path}>
        <div class="press-stack" data-flipped={desk.flipped() ? 'true' : 'false'}>
          <i class="press-sheet" aria-hidden="true" />
          <i class="press-sheet press-sheet-2" aria-hidden="true" />
          <For each={f.items}>
            {(item) => (
              <article
                class="press-card"
                data-tie-row={item.key}
                data-current={item.index === desk.current() ? 'true' : 'false'}
                data-kind={cardOf(f.value?.[item.index]).kind}
                aria-label={\`Card \${item.index + 1}\`}
              >
                <div class="press-turn">{item.node}</div>
              </article>
            )}
          </For>
        </div>
        <div class="press-tools">
          <button
            type="button"
            disabled={!f.canAppend}
            onClick={() => add(f.value?.[desk.current()])}
          >
            Copy card
          </button>
          <button type="button" disabled={desk.current() === 0} onClick={() => move(-1)}>
            Move left
          </button>
          <button
            type="button"
            disabled={desk.current() >= f.items.length - 1}
            onClick={() => move(1)}
          >
            Move right
          </button>
          <button
            type="button"
            disabled={f.items.length < 2 || !f.canRemove}
            onClick={() => {
              const at = desk.current();
              desk.show(Math.max(0, at - 1));
              f.remove(at);
            }}
          >
            Throw away
          </button>
        </div>
        <div
          class="press-fan"
          role="group"
          aria-label="Cards in the deck"
          data-dragging={order.active() ? 'true' : 'false'}
          style={{ '--count': String(f.items.length) }}
        >
          <For each={f.items}>
            {(item) => {
              const card = () => cardOf(f.value?.[item.index]);
              return (
                <button
                  type="button"
                  class="press-mini"
                  data-mini={item.index}
                  data-kind={card().kind}
                  data-held={order.held(item.index) ? 'true' : 'false'}
                  aria-current={item.index === desk.current() ? 'true' : undefined}
                  aria-label={\`Card \${item.index + 1}: \${card().prompt || 'no question yet'}\`}
                  tabindex={item.index === desk.current() ? 0 : -1}
                  style={{
                    '--slot': String(item.index - middle()),
                    '--shift': \`\${order.shiftOf(item.index)}px\`,
                  }}
                  onPointerDown={(event) => order.start(event, item.index)}
                  onClick={() => {
                    if (!order.wasDrag()) desk.show(item.index);
                  }}
                  onKeyDown={(event) => {
                    const step =
                      event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
                    const to = item.index + step;
                    if (step === 0 || to < 0 || to >= f.items.length) return;
                    event.preventDefault();
                    desk.show(to);
                    focusMini(to);
                  }}
                >
                  <span class="press-mini-top">
                    <b>{item.index + 1}</b>
                    <Glyph kind={card().kind} />
                  </span>
                  <span class="press-mini-text">{card().prompt || 'New card'}</span>
                  <span class="press-mini-points">
                    <For each={Array.from({ length: card().points })}>{() => <Star />}</For>
                  </span>
                </button>
              );
            }}
          </For>
          <button
            type="button"
            class="press-mini press-add"
            disabled={!f.canAppend || f.items.length >= 9}
            style={{ '--slot': String(f.items.length - middle()), '--shift': '0px' }}
            onClick={() => add(blankCard())}
          >
            <b aria-hidden="true">+</b>
            <span>New card</span>
          </button>
        </div>
      </div>
    );
  },
  { wrap: 'none' },
);
`;export{e as default};