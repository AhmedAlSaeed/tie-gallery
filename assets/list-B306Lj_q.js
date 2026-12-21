var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { TieListExtras } from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';

export default defineField(
  (f: FieldOf<readonly unknown[], KitFieldProps<'list'>> & TieListExtras) => (
    <ol class="spl-questions">
      <For each={f.items}>
        {(item) => (
          <li class="spl-question" data-row={item.key}>
            {item.node}
          </li>
        )}
      </For>
    </ol>
  ),
);
`;export{e as default};