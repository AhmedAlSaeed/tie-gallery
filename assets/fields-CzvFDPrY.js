var e=`/** @jsxImportSource @solidjs/web */
import { For, omit } from 'solid-js';
import { assume } from '@tiekit/core';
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
import { choice, slider } from '@tiekit/form/primitives';
import { Button, Swatch } from './cloth';
import { dyes, type Cloth } from './data';
import { forceName, windAngle } from './logic';
import { AIR } from './token';

type Range = {
  readonly label?: string;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
};

export const KiteBare = defineField((f: WrapOf<object>) => (
  <FieldWrapper class={\`ks-field ks-\${f.field.path}\`}>
    <FieldLabel class="ks-label" />
    <FieldControl />
    <FieldError class="ks-error" render={(view) => view.errors[0]} />
  </FieldWrapper>
));

const spot = (event: PointerEvent, element: Element): { x: number; y: number } => {
  const edge = element.closest('.ks-air')?.getBoundingClientRect();
  return { x: event.clientX - (edge?.left ?? 0), y: event.clientY - (edge?.top ?? 0) };
};

const held = (event: PointerEvent): Element | undefined =>
  event.currentTarget instanceof Element && event.currentTarget.hasPointerCapture?.(event.pointerId)
    ? event.currentTarget
    : undefined;

const grab = (event: PointerEvent): void => {
  if (event.button === 0 && event.currentTarget instanceof Element)
    event.currentTarget.setPointerCapture?.(event.pointerId);
};

export const KiteWings = defineField((f: FieldOf<number, Range>) => {
  const api = createPrimitive(slider, f);
  const air = inject(AIR);
  const dye = () => dyes[air().plan.cloth];
  const drag = (event: PointerEvent): void => {
    const element = held(event);
    if (element === undefined) return;
    const { x, y } = spot(event, element);
    api.set(air().sky.spanAt(x, y));
  };
  return (
    <>
      <div
        class="ks-grip"
        aria-hidden="true"
        ref={(element) => air().sky.attach('twin', element)}
        onPointerDown={grab}
        onPointerMove={drag}
      >
        <Button dye={dye()} />
      </div>
      <div
        {...api.thumbProps(0)}
        aria-valuetext={\`\${Number(api.value())} centimetres\`}
        class="ks-grip"
        ref={(element) => air().sky.attach('tip', element)}
        onPointerDown={grab}
        onPointerMove={drag}
        onBlur={() => f.markTouched()}
      >
        <Button dye={dye()} />
        <span class="ks-tag">{Number(api.value())} cm</span>
      </div>
    </>
  );
});

export const KiteRibbon = defineField((f: FieldOf<number, Range>) => {
  const api = createPrimitive(slider, f);
  const air = inject(AIR);
  const drag = (event: PointerEvent): void => {
    const element = held(event);
    if (element === undefined) return;
    const { x, y } = spot(event, element);
    air().sky.pinEnd({ x, y });
    api.set(air().sky.tailAt(x, y));
  };
  const release = (): void => {
    air().sky.pinEnd(undefined);
    f.markTouched();
  };
  return (
    <div
      {...api.thumbProps(0)}
      aria-valuetext={\`\${Number(api.value())} metres\`}
      class="ks-grip"
      ref={(element) => air().sky.attach('end', element)}
      onPointerDown={grab}
      onPointerMove={drag}
      onPointerUp={release}
      onPointerCancel={release}
      onBlur={() => f.markTouched()}
    >
      <Button dye={dyes[air().plan.cloth]} />
      <span class="ks-tag">{Number(api.value())} m</span>
    </div>
  );
});

export const KiteLine = defineField(
  (
    f: FieldOf<
      string,
      {
        readonly label?: string;
        readonly options?: readonly { readonly value: string; readonly label: string }[];
      }
    >,
  ) => {
    const api = createPrimitive(choice, f);
    return (
      <div {...omit(api.listProps(), 'onKeyDown')} class="ks-swatches">
        <For each={api.options()} keyed={false}>
          {(option) => (
            <label class="ks-swatch" data-on={api.value() === option().value ? '' : undefined}>
              <input {...api.radioProps(option().value)} />
              <Swatch cloth={assume<Cloth>(option().value)} />
              <span>{option().label}</span>
            </label>
          )}
        </For>
      </div>
    );
  },
);

const bands = [0, 1, 2, 3, 4] as const;

export const KiteSock = defineField((f: FieldOf<number, Range>) => {
  const api = createPrimitive(slider, f);
  const wind = () => Number(api.value());
  const turn = (event: PointerEvent): void => {
    const element = held(event);
    if (element === undefined) return;
    const edge = element.closest('.ks-mast')?.getBoundingClientRect();
    if (edge === undefined) return;
    const x = event.clientX - (edge.left + 24);
    const y = event.clientY - (edge.top + 24);
    const angle = (Math.atan2(y, Math.max(1, x)) * 180) / Math.PI;
    api.set((78 - angle) / 9.6);
  };
  return (
    <div class="ks-mast">
      <svg class="ks-pole" viewBox="0 0 24 230" preserveAspectRatio="none" aria-hidden="true">
        <path d="M12 6V230" stroke="#0f3a5c" stroke-width="7" stroke-linecap="round" />
        <path d="M11 8V230" stroke="#fff" stroke-width="3.4" />
        <circle cx="12" cy="8" r="7" fill="#ffc42e" stroke="#0f3a5c" stroke-width="2.4" />
      </svg>
      <div
        {...api.thumbProps(0)}
        aria-valuetext={\`Force \${wind()}, \${forceName(wind())}\`}
        class="ks-sock"
        style={{ transform: \`rotate(\${windAngle(wind())}deg)\` }}
        onPointerDown={grab}
        onPointerMove={turn}
        onBlur={() => f.markTouched()}
      >
        <svg viewBox="0 0 130 60" aria-hidden="true">
          <g class="ks-sock-cloth">
            <For each={bands}>
              {(band) => {
                const x = 6 + band * 23;
                const a = 25 - band * 2.8;
                const b = 25 - (band + 1) * 2.8;
                return (
                  <path
                    d={\`M\${x} \${30 - a}Q\${x + 11} \${30 - a + 3} \${x + 24} \${30 - b}V\${30 + b}Q\${x + 11} \${30 + a - 3} \${x} \${30 + a}Z\`}
                    fill={band % 2 === 0 ? '#ff5a36' : '#fffdf6'}
                    stroke="#0f3a5c"
                    stroke-width="2"
                    stroke-linejoin="round"
                  />
                );
              }}
            </For>
            <path d="M8 13Q60 18 116 23" stroke="#fff" stroke-width="4" opacity="0.6" fill="none" />
          </g>
          <ellipse
            cx="7"
            cy="30"
            rx="6"
            ry="25"
            fill="#c93a1c"
            stroke="#0f3a5c"
            stroke-width="2.4"
          />
        </svg>
      </div>
      <p class="ks-force">
        <b>{wind()}</b> {forceName(wind())}
      </p>
    </div>
  );
});
`;export{e as default};