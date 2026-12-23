var e=`/** @jsxImportSource @solidjs/web */
import { onSettled } from 'solid-js';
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
import { slider, text } from '@tiekit/form/primitives';
import { fruits, pulps, type Fruit } from './data';
import { FruitIcon } from './fruit';
import { tagTops } from './logic';
import { BAR } from './token';

export const BlendPlain = defineField((f: WrapOf<object>) => (
  <FieldWrapper class={\`pp-field pp-\${f.field.path}\`}>
    <FieldLabel class="pp-sr" />
    <FieldControl />
    <FieldError class="pp-error" render={(view) => view.errors[0]} />
  </FieldWrapper>
));

export const BlendPoster = defineField(
  (f: FieldOf<string, { readonly label?: string; readonly placeholder?: string }>) => {
    const field = createPrimitive(text, f);
    const letters = () => Math.max(7, String(f.value ?? '').length);
    return (
      <div class="pp-title">
        <input
          {...field.inputProps()}
          class="pp-poster"
          autocomplete="off"
          spellcheck={false}
          style={{ '--letters': letters() }}
        />
        <svg viewBox="0 0 30 30" aria-hidden="true">
          <path d="M4 26L6 18L20 4L26 10L12 24ZM17 7L23 13" />
        </svg>
      </div>
    );
  },
);

export const BlendPulp = defineField(
  (
    f: FieldOf<
      number,
      {
        readonly label?: string;
        readonly fruit: Fruit;
        readonly min?: number;
        readonly max?: number;
        readonly step?: number;
      }
    >,
  ) => {
    const api = createPrimitive(slider, f);
    const bar = inject(BAR);
    const pulp = () => pulps[f.props.fruit];
    onSettled(() => bar().mixer.setter(f.props.fruit, (amount) => api.set(amount)));
    let grip: { y: number; from: number; unit: number } | undefined;
    const grab = (event: PointerEvent): void => {
      if (event.button !== 0 || !(event.currentTarget instanceof HTMLElement)) return;
      event.currentTarget.setPointerCapture?.(event.pointerId);
      const tall =
        event.currentTarget.closest('.pp-machine')?.getBoundingClientRect().height ?? 560;
      grip = { y: event.clientY, from: Number(api.value()), unit: (560 / tall) * 2.4 };
    };
    const drag = (event: PointerEvent): void => {
      if (grip !== undefined) api.set(grip.from + (grip.y - event.clientY) * grip.unit);
    };
    const drop = (): void => {
      if (grip !== undefined) f.markTouched();
      grip = undefined;
    };
    return (
      <div
        {...api.thumbProps(0)}
        class="pp-tag"
        aria-orientation="vertical"
        aria-valuetext={\`\${Number(api.value())} millilitres\`}
        style={{
          '--tag': pulp().colour,
          '--tag-ink': pulp().ink,
          '--tag-deep': pulp().shade,
          '--at': tagTops(bar().pour)[f.props.fruit],
          'z-index': 4 - fruits.indexOf(f.props.fruit),
        }}
        onPointerDown={grab}
        onPointerMove={drag}
        onPointerUp={drop}
        onPointerCancel={drop}
        onBlur={() => f.markTouched()}
      >
        <FruitIcon fruit={f.props.fruit} />
        <span>
          <b>{Number(api.value())}</b>
          <small>{pulp().label}</small>
        </span>
        <svg class="pp-tug" viewBox="0 0 14 26" aria-hidden="true">
          <path d="M2 9L7 3L12 9M2 17L7 23L12 17" />
        </svg>
      </div>
    );
  },
);
`;export{e as default};