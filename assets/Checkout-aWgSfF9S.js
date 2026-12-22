var e=`/** @jsxImportSource @solidjs/web */
import { Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as z from 'zod';
import { type InferActionResult } from '@tiekit/form';
import { createTieForm, injectForm, Provide } from '@tiekit/form-solid';
import styles from './Checkout.css?inline';
import { CHECKOUT } from './Checkout/agent';
import { SHIPPING } from './Checkout/data';
import {
  CRATE_QTY,
  money,
  orderCode,
  shippingIdOf,
  subtotalFor,
  deliveryFor,
} from './Checkout/logic';
import {
  CheckoutConfirm,
  CheckoutPanelFoot,
  CheckoutSteps,
  CheckoutTotals,
  CheckoutVisual,
} from './Checkout/parts';
import { CheckoutAssistant } from './Checkout/assistant';
import { CheckoutForm, checkoutField, checkoutTie } from './Checkout/registry';

const orderSchema = z.object({
  qty: checkoutField({
    schema: z
      .number('Choose 1 to 4 lights.')
      .int('Choose 1 to 4 lights.')
      .min(1, 'Choose 1 to 4 lights.')
      .max(4, 'Choose 1 to 4 lights.'),
    type: 'number',
    wrap: { inline: { quantity: true } },
    props: { label: 'Quantity' },
  }),
  email: checkoutField({
    schema: z.string('Required').trim().pipe(z.email('Enter a valid email address')),
    type: 'text',
    props: {
      autocomplete: 'email',
      label: 'Email',
      inputType: 'email',
      placeholder: 'you@example.com',
    },
  }),
  name: checkoutField({
    schema: z.string('Required').trim().min(1, 'Required'),
    type: 'text',
    props: { autocomplete: 'name', label: 'Full name', placeholder: 'Noor Haddad' },
  }),
  address: checkoutField({
    schema: z.string('Required').trim().min(1, 'Required'),
    type: 'text',
    props: {
      autocomplete: 'street-address',
      label: 'Street address',
      placeholder: '24 Linden Strasse',
    },
  }),
  city: checkoutField({
    schema: z.string('Required').trim().min(1, 'Required'),
    type: 'text',
    props: { autocomplete: 'address-level2', label: 'City', placeholder: 'Zürich' },
  }),
  zip: checkoutField({
    schema: z.string('Required').trim().min(1, 'Required'),
    type: 'text',
    props: {
      autocomplete: 'postal-code',
      label: 'Postal code',
      description: 'Use the postal code for the delivery address.',
      placeholder: '8004',
    },
  }),
  shipping: checkoutField({
    schema: z.enum(['standard', 'express'], 'Choose a delivery option.'),
    type: 'radio',
    props: {
      label: 'Delivery',
      options: SHIPPING.map((item) => ({ value: item.id, label: item.label })),
    },
  }),
});

export const order = checkoutTie
  .schema(orderSchema)
  .fields(({ value: { qty, shipping }, computed }) => [
    { key: 'qty' },
    {
      type: 'section',
      props: { title: 'Order details' },
      fields: [
        {
          type: 'grid',
          props: { columns: { base: 2 } },
          fields: [
            { key: 'email', span: { base: 1, sm: 2 } },
            { key: 'name', span: { base: 1, sm: 2 } },
            { key: 'address', span: { base: 1, sm: 2 } },
            { key: 'city' },
            { key: 'zip' },
          ],
        },
        { key: 'shipping' },
      ],
    },
    {
      key: 'subtotal',
      type: 'number',
      hidden: true,
      value: computed(() => subtotalFor(qty() ?? 1)),
    },
    {
      key: 'delivery',
      type: 'number',
      hidden: true,
      value: computed(() => deliveryFor(shippingIdOf(shipping()))),
    },
  ])
  .states(({ value: { qty, subtotal, delivery }, computed }) => ({
    total: { value: computed(() => (subtotal() ?? 0) + (delivery() ?? 0)) },
    shipping: { readonly: computed(() => (qty() ?? 1) >= CRATE_QTY) },
  }))
  .defaults({ qty: 1, shipping: 'standard' })
  .build({
    place: (value) => ({
      order: orderCode(value.qty, value.shipping),
      name: value.name,
      email: value.email,
      shipping: value.shipping,
      qty: value.qty,
      total: value.total,
    }),
  });

export default function Checkout(): JSX.Element {
  const form = createTieForm(order);
  const live = injectForm(form);
  const placed = (): InferActionResult<typeof order, 'place'> | undefined =>
    live.actions.place.result();

  const reset = (): void => {
    form.reset();
  };

  return (
    <section data-showcase="checkout" class="cko-stage" aria-labelledby="cko-title">
      <style>{styles}</style>
      <CheckoutVisual />

      <Provide value={CHECKOUT.is(live)}>
        <div class="cko-panel">
          <CheckoutSteps done={placed() !== undefined} />

          <Show
            when={placed()}
            keyed
            fallback={
              <>
                <div class="cko-heading">
                  <h3>Checkout</h3>
                  <p>One item, packed in recycled pulp and sent from the studio.</p>
                </div>
                <CheckoutForm form={form} idPrefix="cko" class="cko-form" action="place">
                  <CheckoutTotals />
                  <button class="cko-submit" type="submit" disabled={live.actions.place.pending}>
                    <span>Place demo order</span>
                    <span class="cko-submit-total">{money(live.value.total() ?? 0)}</span>
                  </button>
                  <p class="cko-note">
                    Demo checkout. No payment details are requested and nothing is charged.
                  </p>
                </CheckoutForm>
              </>
            }
          >
            {(done) => <CheckoutConfirm placed={done} onReset={reset} />}
          </Show>

          <CheckoutAssistant />
          <CheckoutPanelFoot />
        </div>
      </Provide>
    </section>
  );
}
`;export{e as default};