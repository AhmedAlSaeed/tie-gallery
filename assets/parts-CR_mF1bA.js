var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { InferActionResult } from '@tiekit/form';
import type { order } from '../Checkout';
import { ConfirmCheck, SolArt } from './art';
import { STEPS } from './data';
import { inject } from '@tiekit/form-solid';
import { CHECKOUT } from './agent';
import { money, shippingInfo } from './logic';

const activeStep = (done: boolean): number => (done ? 2 : 1);

function stepClass(done: boolean, index: number): string {
  if (index === activeStep(done)) return 'cko-step is-active';
  return done ? 'cko-step is-done' : 'cko-step';
}

export function CheckoutPanelFoot() {
  return (
    <div class="cko-panel-foot" aria-hidden="true">
      <span>morrow-objects.demo / 2027</span>
      <span>Made in small runs</span>
    </div>
  );
}

export function CheckoutVisual() {
  return (
    <div class="cko-visual">
      <div class="cko-brand">
        <span class="cko-mark" aria-hidden="true" />
        <span>Morrow Objects</span>
        <span class="cko-edition">Edition 04</span>
      </div>

      <div class="cko-art-wrap" aria-hidden="true">
        <SolArt />
        <span class="cko-badge">Small batch · No. 02</span>
      </div>

      <div class="cko-visual-copy">
        <span class="cko-tag">Portable table light</span>
        <h2 id="cko-title" class="cko-product">
          Sōl 02
        </h2>
        <p>
          Hand-blown opal glass with a brushed aluminium stem. A warm pool of light for desks,
          shelves and late rooms.
        </p>
      </div>

      <div class="cko-spec-row">
        <span>2700K warm</span>
        <span>USB-C</span>
        <span>Ø 180 mm</span>
        <span>Dim to glow</span>
      </div>
    </div>
  );
}

export function CheckoutSteps(props: { readonly done: boolean }) {
  return (
    <div role="group" class="cko-steps" aria-label="Checkout progress">
      <For each={STEPS}>
        {(step, index) => (
          <span
            aria-current={index() === activeStep(props.done) ? 'step' : undefined}
            class={stepClass(props.done, index())}
          >
            <i aria-hidden="true">0{index() + 1}</i>
            {step}
          </span>
        )}
      </For>
    </div>
  );
}

export function CheckoutTotals() {
  const live = inject(CHECKOUT);
  const delivery = () => live().value.delivery() ?? 0;
  return (
    <div class="cko-totals">
      <div>
        <span>Subtotal ({live().value.qty()})</span>
        <span>{money(live().value.subtotal() ?? 0)}</span>
      </div>
      <div>
        <span>Delivery</span>
        <span>{delivery() === 0 ? 'Free' : money(delivery())}</span>
      </div>
      <div class="cko-grand" role="status">
        <span>Total</span>
        <strong>{money(live().value.total() ?? 0)}</strong>
      </div>
    </div>
  );
}

export function CheckoutConfirm(props: {
  readonly placed: InferActionResult<typeof order, 'place'>;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
}) {
  return (
    <div
      ref={props.ref}
      class="cko-confirm"
      role="group"
      aria-labelledby="cko-done-kicker cko-done-title"
    >
      <ConfirmCheck />
      <span id="cko-done-kicker" class="cko-tag">
        Order received
      </span>
      <h3 id="cko-done-title">Thank you, {props.placed.name.split(' ')[0]}.</h3>
      <p>
        A demo receipt is ready for {props.placed.email}. Your Sōl 02 lights leave the studio in the
        morning.
      </p>
      <div class="cko-receipt">
        <div>
          <span>Order</span>
          <strong>{props.placed.order}</strong>
        </div>
        <div>
          <span>Items</span>
          <strong>{props.placed.qty} × Sōl 02</strong>
        </div>
        <div>
          <span>Delivery</span>
          <strong>{shippingInfo(props.placed.shipping).label}</strong>
        </div>
        <div>
          <span>Total</span>
          <strong>{money(props.placed.total)}</strong>
        </div>
      </div>
      <button class="cko-again" type="button" onClick={() => props.onReset()}>
        Start another order
      </button>
    </div>
  );
}
`;export{e as default};