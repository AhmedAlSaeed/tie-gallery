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
import { number, slider, text } from '@tiekit/form/primitives';
import { TABLE } from './token';

const rowAt = (path: string): number => Number(path.split('.').at(-2));

export const SupperPlain = defineField((f: WrapOf<object>) => (
  <FieldWrapper class={\`ah-field ah-is-\${f.field.path.split('.').at(-1) ?? ''}\`}>
    <FieldLabel class="ah-sr" />
    <FieldControl />
    <FieldError class="ah-error" render={(view) => view.errors[0]} />
  </FieldWrapper>
));

export const Amount = defineField(
  (
    f: FieldOf<number, { readonly label?: string; readonly min?: number; readonly step?: number }>,
  ) => {
    const api = createPrimitive(number, f);
    const table = inject(TABLE);
    const name = () => table().ingredients[rowAt(f.path)]?.name ?? '';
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
      aria-label={\`Step \${rowAt(f.path) + 1}\`}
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
    const api = createPrimitive(slider, f);
    const table = inject(TABLE);
    const name = () => table().steps[rowAt(f.path)]?.step ?? '';
    let grip: { at: number; from: number; pace: number; tall: boolean } | undefined;
    const spot = (event: PointerEvent, tall: boolean): number =>
      tall ? event.clientY : event.clientX;
    const grab = (event: PointerEvent): void => {
      if (event.button !== 0 || !(event.currentTarget instanceof HTMLElement)) return;
      event.stopPropagation();
      event.currentTarget.setPointerCapture?.(event.pointerId);
      const track = event.currentTarget.closest('.ah-track');
      const style = track === null ? undefined : getComputedStyle(track);
      const tall = style?.flexDirection === 'column';
      const block = event.currentTarget.closest('.ah-step')?.getBoundingClientRect();
      const wide = ((block?.width ?? 0) - 104) / Math.max(1, Number(api.value()));
      const pace = tall ? 6 : Math.max(3, wide);
      grip = { at: spot(event, tall), from: Number(api.value()), pace, tall };
    };
    const pull = (event: PointerEvent): void => {
      if (grip !== undefined) api.set(grip.from + (spot(event, grip.tall) - grip.at) / grip.pace);
    };
    const drop = (): void => {
      if (grip !== undefined) f.markTouched();
      grip = undefined;
    };
    return (
      <div
        {...api.thumbProps(0)}
        class="ah-stretch"
        aria-labelledby={undefined}
        aria-label={\`Minutes for \${name()}\`}
        aria-valuetext={\`\${Number(api.value())} minutes\`}
        onPointerDown={grab}
        onPointerMove={pull}
        onPointerUp={drop}
        onPointerCancel={drop}
        onBlur={() => f.markTouched()}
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