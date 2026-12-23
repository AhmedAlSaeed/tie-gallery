var e=`/** @jsxImportSource @solidjs/web */
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  inject,
  type WrapOf,
} from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { number, slider, text, type SliderDrag, type SliderGrip } from '@tiekit/form/primitives';
import { TABLE } from './token';

export const SupperPlain = defineField((_f: WrapOf<object>) => (
  <FieldWrapper>
    <FieldLabel class="ah-sr" />
    <FieldControl />
    <FieldError class="ah-error" />
  </FieldWrapper>
));

export const Amount = defineField(
  (
    f: FieldOf<number, { readonly label?: string; readonly min?: number; readonly step?: number }>,
  ) => {
    const api = createPrimitive(number, f);
    const table = inject(TABLE);
    const name = () => table().ingredients[f.row?.index ?? -1]?.name ?? '';
    return (
      <input
        {...api.inputProps()}
        class="ah-amount"
        aria-labelledby={undefined}
        aria-label={\`\${name()} for one person\`}
        inputmode="decimal"
        autocomplete="off"
        style={{ width: \`\${Math.max(1.6, String(f.value ?? '').length + 0.5)}ch\` }}
        onFocus={(event) => event.currentTarget.select()}
      />
    );
  },
);

export const Words = defineField((f: FieldOf<string, { readonly label?: string }>) => {
  const api = createPrimitive(text, f);
  return (
    <input
      {...api.inputProps()}
      class="ah-words"
      aria-labelledby={undefined}
      aria-label={\`Step \${(f.row?.index ?? 0) + 1}\`}
      autocomplete="off"
      spellcheck={false}
    />
  );
});

export const Stretch = defineField(
  (
    f: FieldOf<
      number,
      {
        readonly label?: string;
        readonly min?: number;
        readonly max?: number;
        readonly step?: number;
      }
    >,
  ) => {
    const api = createPrimitive(slider, f, { valueText: (n) => \`\${n} minutes\` });
    const table = inject(TABLE);
    const name = () => table().steps[f.row?.index ?? -1]?.step ?? '';
    const pull = ({ element, value }: SliderGrip): SliderDrag => {
      const track = element.closest('.ah-track');
      const tall = track !== null && getComputedStyle(track).flexDirection === 'column';
      const block = element.closest('.ah-step')?.getBoundingClientRect();
      const wide = ((block?.width ?? 0) - 104) / Math.max(1, value);
      const pace = tall ? 6 : Math.max(3, wide);
      return { move: ({ dx, dy }) => value + (tall ? dy : dx) / pace };
    };
    return (
      <div
        {...api.thumbProps(0)}
        {...api.dragProps(0, pull)}
        class="ah-stretch"
        aria-labelledby={undefined}
        aria-label={\`Minutes for \${name()}\`}
      >
        <span class="ah-min">
          <b>{Number(api.value())}</b> min
        </span>
        <i />
      </div>
    );
  },
);
`;export{e as default};