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
  type TieWrapperProps,
} from '@tiekit/form-solid';
import { choice, number } from '@tiekit/form/primitives';
import { createFieldFactory, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { ThumbArt } from './art';
import { UNIT_PRICE, money, shippingInfo } from './logic';

const AUTOCOMPLETE: Readonly<Record<string, string>> = {
  email: 'email',
  name: 'name',
  address: 'street-address',
  city: 'address-level2',
  zip: 'postal-code',
};

function CheckoutFrame(props: TieWrapperProps): JSX.Element {
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink} class="cko-field">
      <FieldLabel />
      <FieldControl>{props.children}</FieldControl>
      <FieldError class="cko-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
}

function CheckoutInlineFrame(props: TieWrapperProps): JSX.Element {
  return (
    <Show
      when={props.f.path === 'qty'}
      fallback={
        <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink}>
          <fieldset class="cko-fieldset" aria-describedby={props.f.control['aria-describedby']}>
            <FieldLabel as="legend" />
            <FieldControl>{props.children}</FieldControl>
            <FieldError class="cko-error" render={(view) => view.errors[0]} />
          </fieldset>
        </FieldWrapper>
      }
    >
      <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink} class="cko-bag">
        <div class="cko-thumb" aria-hidden="true">
          <ThumbArt />
        </div>
        <div class="cko-bag-info">
          <strong>Sōl 02 table light</strong>
          <span>Opal glass / Moss base</span>
          <span class="cko-unit">{money(UNIT_PRICE)} each</span>
        </div>
        <FieldLabel class="cko-visually-hidden" />
        <FieldControl class="cko-bag-qty">{props.children}</FieldControl>
        <FieldError class="cko-error" render={(view) => view.errors[0]} />
      </FieldWrapper>
    </Show>
  );
}

const checkoutField = createFieldFactory({
  wrappers: { field: CheckoutFrame, inline: CheckoutInlineFrame },
});

export const CheckoutText = checkoutField((f: FieldOf<string, KitFieldProps<'text'>>) => (
  <input
    {...f.control}
    type={f.props.inputType ?? 'text'}
    autocomplete={AUTOCOMPLETE[f.path]}
    placeholder={f.props.placeholder}
    value={f.value ?? ''}
    onInput={(event) => f.setValue(event.currentTarget.value)}
    onBlur={() => f.markTouched()}
  />
));

export const CheckoutQuantity = checkoutField(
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
  { wrapper: 'inline' },
);

export const CheckoutShipping = checkoutField(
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
  { wrapper: 'inline' },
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