var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type TieSectionProps,
  type WrapOf,
} from '@tiekit/form-solid';
import { choice, number } from '@tiekit/form/primitives';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { ThumbArt } from './art';
import { UNIT_PRICE, money, shippingInfo } from './logic';

export const CheckoutFrame = defineField((_f: WrapOf) => {
  return (
    <FieldWrapper class="cko-field">
      <FieldLabel />
      <FieldControl />
      <FieldError class="cko-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
});

export const CheckoutInlineFrame = defineField((f: WrapOf<{ quantity?: boolean }>) => {
  return (
    <Show
      when={f.props.quantity}
      fallback={
        <FieldWrapper>
          <fieldset class="cko-fieldset" aria-describedby={f.field.control['aria-describedby']}>
            <FieldLabel as="legend" />
            <FieldControl />
            <FieldError class="cko-error" render={(view) => view.errors[0]} />
          </fieldset>
        </FieldWrapper>
      }
    >
      <FieldWrapper class="cko-bag">
        <div class="cko-thumb" aria-hidden="true">
          <ThumbArt />
        </div>
        <div class="cko-bag-info">
          <strong>Sōl 02 table light</strong>
          <span>Opal glass / Moss base</span>
          <span class="cko-unit">{money(UNIT_PRICE)} each</span>
        </div>
        <FieldLabel class="cko-visually-hidden" />
        <FieldControl class="cko-bag-qty" />
        <FieldError class="cko-error" render={(view) => view.errors[0]} />
      </FieldWrapper>
    </Show>
  );
});

export const CheckoutText = defineField((f: FieldOf<string, KitFieldProps<'text'>>) => (
  <input
    {...f.control}
    type={f.props.inputType ?? 'text'}
    autocomplete={f.props.autocomplete}
    placeholder={f.props.placeholder}
    value={f.value ?? ''}
    onInput={(event) => f.setValue(event.currentTarget.value)}
    onBlur={() => f.markTouched()}
  />
));

export const CheckoutQuantity = defineField(
  (f: FieldOf<number, KitFieldProps<'number'>>) => {
    const amount = createPrimitive(number, f);
    return (
      <div
        class="cko-qty"
        role="group"
        aria-labelledby={f.ids.label}
        aria-describedby={f.control['aria-describedby']}
        aria-invalid={f.control['aria-invalid']}
      >
        <button {...amount.decrementProps()} tabindex={0} aria-label="Decrease quantity">
          −
        </button>
        <output id={f.control.id} aria-live="polite">
          {amount.value()}
        </output>
        <button {...amount.incrementProps()} tabindex={0} aria-label="Increase quantity">
          +
        </button>
      </div>
    );
  },
  { wrap: 'inline' },
);

export const CheckoutShipping = defineField(
  (f: FieldOf<string, KitFieldProps<'radio'>>) => {
    const field = createPrimitive(choice, f);
    return (
      <div class="cko-shipping">
        <For each={f.props.options ?? []}>
          {(option) => {
            const id = String(option.value);
            const info = shippingInfo(id);
            return (
              <label class={f.value === id ? 'cko-ship is-active' : 'cko-ship'}>
                <input
                  {...field.itemProps(id)}
                  type="radio"
                  name={f.control.name}
                  value={id}
                  checked={f.value === id}
                  aria-invalid={f.control['aria-invalid']}
                  onBlur={() => f.markTouched()}
                />
                <span class="cko-ship-main">
                  <strong>{option.label}</strong>
                  <small>{info.note}</small>
                </span>
                <span class="cko-ship-price">{info.price}</span>
              </label>
            );
          }}
        </For>
      </div>
    );
  },
  { wrap: 'inline' },
);

export function CheckoutSection(props: TieSectionProps): JSX.Element {
  return (
    <section class="cko-section" aria-labelledby={props.headingId}>
      <h2 id={props.headingId} class="cko-visually-hidden">
        {props.title}
      </h2>
      {props.children}
    </section>
  );
}
`;export{e as default};