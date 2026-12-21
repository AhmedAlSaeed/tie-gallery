var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { TieListExtras } from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';

export default defineField(
  (f: FieldOf<readonly unknown[], KitFieldProps<'list'>> & TieListExtras) => (
    <div class="srv-form">
      <For each={f.items}>{(item) => item.node}</For>
    </div>
  ),
);
`;export{e as default};