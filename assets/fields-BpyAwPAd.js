var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import {
  createPrimitive,
  FieldControl,
  FieldLabel,
  FieldWrapper,
  type WrapOf,
} from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { choice } from '@tiekit/form/primitives';
import { toneOf } from './logic';
import { Pixels, Sprite } from './pixels';

type Choices = {
  readonly label?: string;
  readonly options?: readonly (string | { value: string; label: string })[];
};

export const BurstGroup = defineField((f: WrapOf) => (
  <FieldWrapper class={\`zap-field zap-field-\${f.field.path}\`}>
    <fieldset>
      <FieldLabel as="legend" class="zap-legend" />
      <FieldControl />
    </fieldset>
  </FieldWrapper>
));

export const BurstFighter = defineField((f: FieldOf<string, Choices>) => {
  const api = createPrimitive(choice, f);
  return (
    <div {...api.listProps()} class="zap-fighters">
      <For each={api.options()} keyed={false}>
        {(option) => (
          <label
            class="zap-fighter"
            style={{
              '--tone': toneOf(option().label),
            }}
          >
            <input {...api.radioProps(option().value)} />
            <Sprite name={option().label} />
            <span>{option().label}</span>
          </label>
        )}
      </For>
    </div>
  );
});

export const BurstButtons = defineField((f: FieldOf<string, Choices>) => {
  const api = createPrimitive(choice, f);
  const lit = (): boolean => f.control.disabled !== true;
  return (
    <div
      role="group"
      aria-labelledby={f.ids.label}
      class="zap-buttons"
      data-lit={lit() ? 'true' : 'false'}
    >
      <For each={[0, 1, 2, 3]}>
        {(slot) => {
          const option = () => api.options()[slot];
          return (
            <button
              type="button"
              class={\`zap-button zap-button-\${slot + 1}\`}
              disabled={!lit()}
              aria-keyshortcuts={String(slot + 1)}
              aria-label={lit() ? option()?.label : \`Button \${slot + 1}\`}
              onClick={() => api.select(option()?.value)}
            >
              <span class="zap-cap">
                <Pixels text={lit() ? (option()?.label ?? '') : '?'} />
              </span>
              <kbd>{slot + 1}</kbd>
            </button>
          );
        }}
      </For>
    </div>
  );
});
`;export{e as default};