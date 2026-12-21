var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type TieWrapperProps,
} from '@tiekit/form-solid';
import { createFieldFactory, type FieldOf } from '@tiekit/form-solid/define-field';
import { checkboxGroup, choice, number } from '@tiekit/form/primitives';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { COLUMN_LABELS, STATUS_LABELS, TAG_LABELS } from './data';

const FIELD_SLOTS: Readonly<Record<string, string>> = {
  'filters.q': 'grid-field--search',
  'filters.status': 'grid-field--status',
  'filters.from': 'grid-field--date',
  'filters.to': 'grid-field--date',
  'filters.min': 'grid-field--score',
  'filters.max': 'grid-field--score',
  'sort.by': 'grid-field--sort',
  'sort.dir': 'grid-field--direction',
  'page.size': 'grid-field--size',
};

function optionLabel(path: string, value: unknown): string {
  const key = typeof value === 'string' ? value : '';
  if (path === 'filters.status')
    return key === 'all'
      ? 'All statuses'
      : (STATUS_LABELS[key as keyof typeof STATUS_LABELS] ?? key);
  if (path === 'sort.by') return COLUMN_LABELS[key as keyof typeof COLUMN_LABELS] ?? key;
  if (path === 'sort.dir') return key === 'asc' ? 'Ascending' : 'Descending';
  if (path === 'filters.tags') return TAG_LABELS[key as keyof typeof TAG_LABELS] ?? key;
  return key;
}

function GridFrame(props: TieWrapperProps): JSX.Element {
  const tags = (): boolean => props.f.path === 'filters.tags';
  const slot = (): string => FIELD_SLOTS[props.f.path] ?? '';
  return (
    <FieldWrapper
      f={props.f}
      wrapper={props.wrapper}
      errorSink={props.errorSink}
      class={tags() ? 'grid-tags' : \`grid-field \${slot()}\`}
      role={tags() ? 'group' : undefined}
      aria-labelledby={tags() ? props.f.ids.label : undefined}
    >
      <FieldLabel
        class={tags() ? 'grid-tags-label' : undefined}
        render={
          tags()
            ? () => (
                <>
                  Tags <span>match any</span>
                </>
              )
            : undefined
        }
      />
      <FieldControl>{props.children}</FieldControl>
      <FieldError class="grid-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
}

const gridField = createFieldFactory({ wrappers: { field: GridFrame } });

export const GridText = gridField((f: FieldOf<string, KitFieldProps<'text'>>) => (
  <div class="grid-search">
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="8.5" cy="8.5" r="5.5" />
      <path d="m13 13 4 4" />
    </svg>
    <input
      {...f.control}
      type="search"
      placeholder={f.props.placeholder}
      value={f.value ?? ''}
      onInput={(event) => f.setValue(event.currentTarget.value)}
      onBlur={() => f.markTouched()}
    />
  </div>
));

export const GridSelect = gridField((f: FieldOf<string, KitFieldProps<'select'>>) => {
  const field = createPrimitive(choice, f);
  return (
    <select {...field.selectProps()}>
      <For each={field.options()} keyed={false}>
        {(option) => (
          <option {...field.optionProps(option().value)}>
            {optionLabel(f.path, option().value)}
          </option>
        )}
      </For>
    </select>
  );
});

export const GridNumber = gridField((f: FieldOf<number, KitFieldProps<'number'>>) => {
  const field = createPrimitive(number, f, { clampOnCommit: true });
  return (
    <input
      {...field.inputProps()}
      min={field.min()}
      max={field.max()}
      step={f.path === 'page.size' ? 3 : undefined}
      placeholder={f.props.placeholder}
    />
  );
});

export const GridDate = gridField((f: FieldOf<string, KitFieldProps<'date'>>) => (
  <input
    {...f.control}
    type="date"
    value={f.value ?? ''}
    onChange={(event) => {
      const value = event.currentTarget.value;
      if (value !== '') f.setValue(value);
    }}
    onBlur={() => f.markTouched()}
  />
));

export const GridTags = gridField((f: FieldOf<readonly string[], KitFieldProps<'multiSelect'>>) => {
  const field = createPrimitive(checkboxGroup, f);
  const checked = (value: unknown): boolean =>
    (f.value ?? []).some((selected) => selected === value);
  return (
    <div class="grid-tag-list">
      <For each={field.options()} keyed={false}>
        {(option) => {
          const item = (): Record<string, unknown> => field.itemProps(option().value);
          const id = (): string => String(item()['id']);
          return (
            <label class={checked(option().value) ? 'grid-tag-chip is-on' : 'grid-tag-chip'}>
              <input
                {...item()}
                id={id()}
                type="checkbox"
                checked={checked(option().value)}
                onChange={() => field.toggle(option().value)}
              />
              <span>{optionLabel(f.path, option().value)}</span>
            </label>
          );
        }}
      </For>
    </div>
  );
});
`;export{e as default};