var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import { inject, ROW, type TieListExtras } from '@tiekit/form-solid';
import { createUploadList } from '@tiekit/form-solid/controls';
import { defineField, type FieldOf, type NodeOf } from '@tiekit/form-solid/define-field';
import { Peg } from './art';
import { negatives } from './data';
import { negativeFile, negativeUrl, refusal } from './lab';
import { MAX_BYTES, MAX_PRINTS, type Roll } from './schema';

type RowsField = FieldOf<Roll['prints'], { readonly label?: string }> & TieListExtras;

const titleOf = (file: File): string =>
  file.name
    .replace(/\\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .slice(0, 16);

export const Bench = defineField((f: RowsField) => {
  const ui = createUploadList(f, () => ({
    file: 'sheet',
    row: (file) => ({ caption: titleOf(file) }),
    accept: 'image/*',
    maxSize: MAX_BYTES,
    refusal,
    messages: { addedFile: () => '', addedFiles: () => '' },
  }));
  const free = () => Array.from({ length: Math.max(0, MAX_PRINTS - f.items.length) });
  return (
    <div class="dr-lab">
      <ol class="dr-bench" aria-label={f.props.label}>
        <For each={f.items}>{(item) => <li class="dr-slot">{item.node}</li>}</For>
        <For each={free()}>
          {() => (
            <li class="dr-slot dr-free" aria-hidden="true">
              <Peg />
            </li>
          )}
        </For>
      </ol>
      <div {...ui.zoneProps()} class="dr-strip" data-over={ui.dragging() ? '' : undefined}>
        <p class="dr-strip-name" id="dr-strip-name">
          Negatives
        </p>
        <ul class="dr-frames" aria-labelledby="dr-strip-name">
          <For each={negatives}>
            {(negative, index) => (
              <li>
                <button
                  type="button"
                  class="dr-frame"
                  disabled={!f.canAppend}
                  onClick={() => ui.add(negativeFile(negative), () => ({ caption: negative.name }))}
                >
                  <img src={negativeUrl(negative)} alt="" />
                  <span class="dr-sr">Expose {negative.name}</span>
                  <i aria-hidden="true">{index() + 4}A</i>
                </button>
              </li>
            )}
          </For>
          <li>
            <button
              {...ui.triggerProps()}
              class="dr-frame dr-own"
              data-off={f.canAppend ? undefined : ''}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 5V19M5 12H19" />
              </svg>
              <span>Your own</span>
            </button>
            <input {...ui.inputProps()} />
          </li>
        </ul>
        <p {...ui.statusProps()} class="dr-note">
          {ui.status() || (ui.dragging() ? 'Drop them under the enlarger.' : '')}
        </p>
      </div>
    </div>
  );
});

export const Slot = defineField((f: NodeOf<object>) => {
  const row = inject(ROW);
  return (
    <>
      <Peg />
      {f.children}
      <button
        type="button"
        class="dr-unpeg"
        aria-label={\`Take print \${row().index + 1} off the line\`}
        onClick={(event) => {
          const slot = event.currentTarget.closest('li');
          const next =
            slot?.nextElementSibling?.querySelector<HTMLElement>('.dr-unpeg') ??
            slot?.previousElementSibling?.querySelector<HTMLElement>('.dr-unpeg') ??
            slot?.closest('.dr-lab')?.querySelector<HTMLElement>('.dr-own');
          row().remove();
          next?.focus();
        }}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4 4L12 12M12 4L4 12" />
        </svg>
      </button>
    </>
  );
});
`;export{e as default};