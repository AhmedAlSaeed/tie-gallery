var e=`/** @jsxImportSource @solidjs/web */
import { createEffect, For } from 'solid-js';
import { assume } from '@tiekit/core';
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
import { choice, number, text } from '@tiekit/form/primitives';
import { Dial, StampArt } from './art';
import { needleOf, type Service } from './logic';
import type { Text } from '@tiekit/form';
import { knows, plain, word } from './words';

type Named = { readonly label?: string; readonly placeholder?: string };

export const Line = defineField((_f: WrapOf<object>) => {
  const form = injectForm();
  return (
    <FieldWrapper>
      <FieldLabel class="am-label" />
      <FieldControl />
      <FieldError class="am-error">
        {(view) => {
          const issue = view.issues[0];
          const draft = view.errors.length > view.issues.length ? view.errors.at(-1) : undefined;
          if (draft !== undefined) return knows(draft) ? word(form, draft) : draft;
          if (issue === undefined) return '';
          return issue.code !== undefined && knows(issue.code) && issue.source !== 'check'
            ? word(form, issue.code, assume<Readonly<Record<string, number>>>(issue.params))
            : issue.message;
        }}
      </FieldError>
    </FieldWrapper>
  );
});

export const Envelope = defineField((f: NodeOf<{ readonly sticker?: Text }>) => (
  <div class="am-envelope">
    {f.children}
    <span class="am-sticker" aria-hidden="true">
      {plain(f.props.sticker)}
    </span>
  </div>
));

export const Ink = defineField((f: FieldOf<string, Named>) => {
  const api = createPrimitive(text, f);
  return <input {...api.inputProps()} class="am-ink" autocomplete="off" spellcheck={false} />;
});

export const Entry = defineField((f: FieldOf<string, Named>) => {
  const api = createPrimitive(text, f);
  return <input {...api.inputProps()} class="am-entry" autocomplete="off" spellcheck={false} />;
});

export const Stamps = defineField(
  (
    f: FieldOf<
      string,
      Named & { readonly options?: readonly { readonly value: string; readonly label: string }[] }
    >,
  ) => {
    const api = createPrimitive(choice, f);
    return (
      <div {...api.listProps()} class="am-stamps">
        <For each={api.options()} keyed={false}>
          {(option) => (
            <label class="am-stamp" data-on={api.value() === option().value ? '' : undefined}>
              <input {...api.radioProps(option().value)} />
              <StampArt service={assume<Service>(option().value)} />
              <span>{option().label}</span>
            </label>
          )}
        </For>
      </div>
    );
  },
);

export const Scale = defineField(
  (f: FieldOf<number | undefined, Named & { readonly unit?: Text }>) => {
    const api = createPrimitive(number, f, () => ({ messages: { invalid: 'unreadable' } }));
    const form = injectForm();
    createEffect(
      () => [form.locale, api.invalid() && !f.state.invalid] as const,
      ([, unread]) => {
        if (unread) f.setDraftIssue('unreadable');
      },
    );
    return (
      <div class="am-scale">
        <Dial turn={needleOf(f.value)} />
        <div class="am-readout">
          <input {...api.inputProps()} class="am-weight" />
          <span aria-hidden="true">{plain(f.props.unit)}</span>
        </div>
      </div>
    );
  },
);

type Rows = FieldOf<
  readonly unknown[],
  Named & { readonly add?: Text; readonly minItems?: number; readonly maxItems?: number }
> &
  TieListExtras;

export const Customs = defineField((f: Rows) => {
  const form = injectForm();
  let list: HTMLOListElement | undefined;
  const rows = (): HTMLInputElement[] => [
    ...(list?.querySelectorAll<HTMLInputElement>('.am-entry') ?? []),
  ];
  const settle = (index: number, before = rows().length, tries = 30): void => {
    requestAnimationFrame(() => {
      const now = rows();
      if (now.length === before && tries > 0) return settle(index, before, tries - 1);
      now[Math.min(index, now.length - 1)]?.focus();
    });
  };
  return (
    <div class="am-customs">
      <ol
        class="am-items"
        ref={(element) => {
          list = element;
        }}
      >
        <For each={f.items}>
          {(item) => (
            <li>
              {item.node}
              <button
                type="button"
                class="am-strike"
                disabled={!f.canRemove}
                aria-label={word(form, 'remove', { n: item.index + 1 })}
                onClick={() => {
                  f.remove(item.index);
                  settle(item.index);
                }}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 4L12 12M12 4L4 12" />
                </svg>
              </button>
            </li>
          )}
        </For>
      </ol>
      <div class="am-customs-foot">
        <button
          type="button"
          class="am-add"
          disabled={!f.canAppend}
          onClick={() => {
            f.append();
            settle(Infinity);
          }}
        >
          {plain(f.props.add)}
        </button>
        <p role="status">{word(form, 'count', { count: f.items.length })}</p>
      </div>
    </div>
  );
});
`;export{e as default};