var e=`/** @jsxImportSource @solidjs/web */
import { initialsOf, longDate, yearsUntil, type capsuleOf } from './logic';

export function SealedCapsule(props: {
  readonly sealed: ReturnType<typeof capsuleOf>;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
}) {
  return (
    <div
      ref={props.ref}
      class="time-sealed"
      role="group"
      aria-labelledby="time-done-kicker time-title"
    >
      <span id="time-done-kicker" class="time-kicker">
        CAPSULE SEALED
      </span>
      <h2 id="time-title">A letter for later.</h2>
      <div class="time-sealed-card">
        <div class="time-sealed-seal" style={{ background: props.sealed.seal.color }}>
          <span>{initialsOf(props.sealed.sender)}</span>
        </div>
        <div class="time-sealed-top">
          <div>
            <span class="time-art-key">TO</span>
            <strong>{props.sealed.recipient}</strong>
          </div>
          <div>
            <span class="time-art-key">FROM</span>
            <strong>{props.sealed.sender}</strong>
          </div>
        </div>
        <dl class="time-sealed-meta">
          <div>
            <dt>Unseal on</dt>
            <dd>{longDate(props.sealed.date)}</dd>
          </div>
          <div>
            <dt>Travel time</dt>
            <dd>{yearsUntil(props.sealed.date).toFixed(1)} years</dd>
          </div>
          <div>
            <dt>Record</dt>
            <dd>{props.sealed.code}</dd>
          </div>
        </dl>
        <blockquote class="time-sealed-quote">“{props.sealed.message}”</blockquote>
      </div>
      <p class="time-sealed-note">
        The capsule is locked until {longDate(props.sealed.date)}. Until then, the seal keeps its
        secret.
      </p>
      <button type="button" class="time-submit time-again" onClick={props.onReset}>
        Write another letter
      </button>
    </div>
  );
}
`;export{e as default};