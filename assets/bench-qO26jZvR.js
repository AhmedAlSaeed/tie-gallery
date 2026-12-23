var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, For, Show } from 'solid-js';
import { inject, injectForm, ROW, type TieListExtras } from '@tiekit/form-solid';
import { defineField, type FieldOf, type NodeOf } from '@tiekit/form-solid/define-field';
import { Peg } from './art';
import { negatives } from './data';
import { negativeFile, negativeUrl, refusal } from './lab';
import { MAX_PRINTS } from './schema';

type RowsField = FieldOf<readonly unknown[], { readonly label?: string }> & TieListExtras;

const titleOf = (file: File): string =>
  file.name
    .replace(/\\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .slice(0, 16);

export const Bench = defineField((f: RowsField) => {
  const { form } = injectForm();
  const [note, setNote] = createSignal('');
  const [over, setOver] = createSignal(false);
  const free = () => Array.from({ length: Math.max(0, MAX_PRINTS - f.items.length) });
  const expose = (files: readonly File[], caption?: string): void => {
    let next = f.items.length;
    const notes: string[] = [];
    for (const file of files) {
      const refused = refusal(file);
      if (refused !== undefined) {
        notes.push(refused);
        continue;
      }
      if (next >= MAX_PRINTS) {
        notes.push(\`The line holds \${MAX_PRINTS} prints. \${file.name} stays in its sleeve.\`);
        continue;
      }
      f.append({ caption: caption ?? titleOf(file) });
      void form.uploads(\`\${f.path}.\${next}.sheet\`).upload(file);
      next += 1;
    }
    setNote(notes.join(' '));
  };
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
      <div
        class="dr-strip"
        data-over={over() ? '' : undefined}
        onDragOver={(event) => {
          event.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setOver(false);
          expose(Array.from(event.dataTransfer?.files ?? []));
        }}
      >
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
                  onClick={() => expose([negativeFile(negative)], negative.name)}
                >
                  <img src={negativeUrl(negative)} alt="" />
                  <span class="dr-sr">Expose {negative.name}</span>
                  <i aria-hidden="true">{index() + 4}A</i>
                </button>
              </li>
            )}
          </For>
          <li>
            <label class="dr-frame dr-own" data-off={f.canAppend ? undefined : ''}>
              <input
                type="file"
                accept="image/*"
                multiple
                class="dr-sr"
                disabled={!f.canAppend}
                onChange={(event) => {
                  expose(Array.from(event.currentTarget.files ?? []));
                  event.currentTarget.value = '';
                }}
              />
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 5V19M5 12H19" />
              </svg>
              <span>Your own</span>
            </label>
          </li>
        </ul>
        <p class="dr-note" role="status">
          <Show when={note()} fallback={over() ? 'Drop them under the enlarger.' : ''}>
            {note()}
          </Show>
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
            slot?.closest('.dr-lab')?.querySelector<HTMLElement>('.dr-own input');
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