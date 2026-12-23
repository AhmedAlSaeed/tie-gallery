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
import { slider, text, type SliderDrag, type SliderGrip } from '@tiekit/form/primitives';
import { fruits, pulps, type Fruit } from './data';
import { FruitIcon } from './fruit';
import { tagTops } from './logic';
import { BAR } from './token';

export const BlendPlain = defineField((_f: WrapOf<object>) => (
  <FieldWrapper>
    <FieldLabel class="pp-sr" />
    <FieldControl />
    <FieldError class="pp-error" />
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
    const api = createPrimitive(slider, f, {
      orientation: 'vertical',
      valueText: (n) => \`\${n} millilitres\`,
    });
    const bar = inject(BAR);
    const pulp = () => pulps[f.props.fruit];
    onSettled(() => bar().mixer.setter(f.props.fruit, (amount) => api.set(amount)));
    const pour = ({ element, value }: SliderGrip): SliderDrag => {
      const tall = element.closest('.pp-machine')?.getBoundingClientRect().height ?? 560;
      return { move: ({ dy }) => value - dy * (560 / tall) * 2.4 };
    };
    return (
      <div
        {...api.thumbProps(0)}
        {...api.dragProps(0, pour)}
        class="pp-tag"
        style={{
          '--tag': pulp().colour,
          '--tag-ink': pulp().ink,
          '--tag-deep': pulp().shade,
          '--at': tagTops(bar().pour)[f.props.fruit],
          'z-index': 4 - fruits.indexOf(f.props.fruit),
        }}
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