var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { inject } from '@tiekit/form-solid';
import { BowlArt } from './art';
import type { Ingredient } from './schema';
import type { RowsField } from './rows';
import { TABLE } from './token';

export const Bowls = (props: { readonly field: RowsField }): JSX.Element => {
  const f = props.field;
  const table = inject(TABLE);
  const row = (index: number): Ingredient | undefined => table().ingredients[index];
  return (
    <div class="ah-bowls" role="group" aria-label={f.props.label}>
      <For each={f.items}>
        {(item) => {
          const kind = () => row(item.index)?.name ?? 'rice';
          return (
            <div class="ah-bowl" data-kind={kind()}>
              <BowlArt kind={kind()} amount={row(item.index)?.amount ?? 0} />
              <div
                class="ah-tag"
                onClick={(event) => event.currentTarget.querySelector('input')?.focus()}
              >
                <span>{kind()}</span>
                <span class="ah-measure">
                  {item.node}
                  <em>{row(item.index)?.unit}</em>
                </span>
              </div>
            </div>
          );
        }}
      </For>
    </div>
  );
};
`;export{e as default};