var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import { sortable } from '@tiekit/form/sortable';
import { createPrimitive, inject } from '@tiekit/form-solid';
import { defineField } from '@tiekit/form-solid/define-field';
import { StepGlyph } from './art';
import type { Step } from './schema';
import { minutesOf, startsOf } from './logic';
import type { RowsField } from './rows';
import { TABLE } from './token';

export const Method = defineField(
  (f: RowsField) => {
    const table = inject(TABLE);
    const rows = (): readonly Step[] => table().steps;
    const sort = createPrimitive(sortable, f, {
      label: (_item, index) => rows()[index]?.step ?? 'step',
      messages: {
        handle: ({ label, position, count }) => \`Move \${label}, step \${position} of \${count}\`,
        moved: ({ label, position, count }) => \`\${label} is now step \${position} of \${count}.\`,
        canceled: ({ label, position, count }) => \`\${label} is still step \${position} of \${count}.\`,
      },
    });
    const starts = () => {
      const order = [...f.items].sort((a, b) => sort.placeOf(a) - sort.placeOf(b));
      return startsOf(order.flatMap((item) => rows()[item.index] ?? []));
    };

    return (
      <div class="ah-method" role="group" aria-label={f.props.label}>
        <div
          {...sort.listProps()}
          class="ah-track"
          role="list"
          style={{ '--total': minutesOf(rows()), '--count': rows().length }}
        >
          <For each={f.items}>
            {(item) => {
              const row = () => rows()[item.index];
              return (
                <div
                  {...sort.itemProps(item)}
                  class="ah-step"
                  role="listitem"
                  data-art={row()?.art}
                  style={{ '--minutes': row()?.minutes ?? 1 }}
                >
                  <button
                    {...sort.handleProps(item)}
                    class="ah-grip"
                    aria-keyshortcuts="ArrowLeft ArrowRight"
                  >
                    <StepGlyph art={row()?.art ?? 'oil'} />
                    <svg class="ah-dots" viewBox="0 0 10 22" aria-hidden="true">
                      <path d="M2 3h.01M8 3h.01M2 11h.01M8 11h.01M2 19h.01M8 19h.01" />
                    </svg>
                  </button>
                  {item.node}
                  <span class="ah-start" aria-hidden="true">
                    {starts()[sort.placeOf(item)]}
                  </span>
                </div>
              );
            }}
          </For>
          <span class="ah-end" aria-hidden="true">
            {minutesOf(rows())} min
          </span>
        </div>
        <p {...sort.statusProps()} class="ah-sr">
          {sort.status()}
        </p>
      </div>
    );
  },
  { wrap: 'none' },
);
`;export{e as default};