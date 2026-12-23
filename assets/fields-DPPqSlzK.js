var e=`/** @jsxImportSource @solidjs/web */
import { createEffect, createMemo, Match, onCleanup, Show, Switch } from 'solid-js';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  createUploads,
  injectForm,
  type WrapOf,
} from '@tiekit/form-solid';
import { createFileControl } from '@tiekit/form-solid/controls';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { checkbox, text } from '@tiekit/form/primitives';
import { Cord, Dial } from './art';
import { MAX_BYTES, stored, type Stored } from './schema';

type Named = { readonly label?: string; readonly placeholder?: string };

export const Bare = defineField((_f: WrapOf<object>) => (
  <FieldWrapper>
    <FieldLabel class="dr-sr" />
    <FieldControl />
    <FieldError class="dr-error" />
  </FieldWrapper>
));

export const Sheet = defineField((f: FieldOf<File | Stored | undefined, Named>) => {
  const ui = createFileControl(f, () => ({
    accept: 'image/*',
    maxSize: MAX_BYTES,
    messages: {
      cancelUpload: (name) => \`Pull out \${name}\`,
      retryUpload: (name) => \`Dip \${name} again\`,
    },
  }));
  const upload = createUploads(injectForm().form, () => f.path);
  const print = createMemo(() => stored.safeParse(f.value).data);
  const sent = createMemo(() => upload().file);
  const wet = createMemo(() => {
    const file = sent();
    if (file === undefined || typeof URL.createObjectURL !== 'function') return undefined;
    const url = URL.createObjectURL(file);
    onCleanup(() => URL.revokeObjectURL(url));
    return url;
  });
  const picture = () => print()?.url ?? wet();
  const blank = () => ui.phase() === 'stored' && ui.reference() === undefined;
  let zone: HTMLDivElement | undefined;
  let held = false;
  createEffect(
    () => ui.phase(),
    (phase) => {
      if (phase === 'stored' && held && document.activeElement === document.body)
        zone?.closest('li')?.querySelector<HTMLElement>('.dr-unpeg')?.focus();
    },
  );
  return (
    <div
      {...ui.zoneProps()}
      {...ui.rowProps(0)}
      ref={(element) => (zone = element)}
      onFocusIn={() => (held = true)}
      onFocusOut={(event) => (held = event.relatedTarget === null)}
      class="dr-sheet"
      data-phase={blank() ? 'blank' : ui.phase()}
      style={{ '--bath': (ui.percent() ?? 0) / 100 }}
    >
      <div class="dr-paper">
        <span class="dr-image">
          <img src={picture() ?? ''} alt="" hidden={picture() === undefined} />
        </span>
        <i class="dr-liquid" aria-hidden="true" />
      </div>
      <Switch>
        <Match when={ui.phase() === 'uploading'}>
          <div class="dr-timer">
            <div {...ui.progressProps()} class="dr-clock">
              <Dial turn={(ui.percent() ?? 0) / 100} />
              <b>{ui.percent() ?? 0}</b>
            </div>
            <button {...ui.cancelProps()} class="dr-chip">
              Pull out
            </button>
          </div>
        </Match>
        <Match when={ui.phase() === 'failed' || ui.phase() === 'stopped'}>
          <div class="dr-timer" data-spoiled={ui.phase() === 'failed' ? '' : undefined}>
            <Show when={ui.phase() === 'stopped'}>
              <p class="dr-fate">Pulled out</p>
            </Show>
            <button {...ui.retryProps()} class="dr-chip">
              Dip again
            </button>
          </div>
        </Match>
        <Match when={blank()}>
          <div class="dr-timer">
            <button {...ui.triggerProps()} class="dr-chip">
              Expose a frame
            </button>
          </div>
        </Match>
      </Switch>
      <input {...ui.inputProps()} />
      <p {...ui.statusProps()} class="dr-sr">
        {ui.status()}
      </p>
    </div>
  );
});

export const Margin = defineField((f: FieldOf<string, Named>) => {
  const api = createPrimitive(text, f);
  return <input {...api.inputProps()} class="dr-tape" autocomplete="off" spellcheck={false} />;
});

export const Title = defineField((f: FieldOf<string, Named>) => {
  const api = createPrimitive(text, f);
  return <input {...api.inputProps()} class="dr-pencil" autocomplete="off" spellcheck={false} />;
});

export const Lamp = defineField(
  (f: FieldOf<boolean, Named>) => {
    const api = createPrimitive(checkbox, f);
    return (
      <label class="dr-cord" data-on={f.value === true ? '' : undefined}>
        <input {...api.inputProps()} aria-label={f.props.label} />
        <Cord />
        <span aria-hidden="true">{f.value === true ? 'Room light' : 'Safelight'}</span>
      </label>
    );
  },
  { wrap: 'none' },
);
`;export{e as default};