var e=`/** @jsxImportSource @solidjs/web */
import type { JSX } from '@solidjs/web';
import type { Patch } from './data';

type SynthSavedProps = {
  readonly patch: Patch;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
};

export function SynthHead(): JSX.Element {
  return (
    <header class="synth-head">
      <span class="synth-kicker">MODULAR PATCH SHEET / RACK 03</span>
      <h2 id="synth-title">Wire a sound you can see.</h2>
      <p>Shape an oscillator, bend it through the filter, and watch the patch bay light up.</p>
    </header>
  );
}

export function SynthSaved(props: SynthSavedProps): JSX.Element {
  return (
    <div
      ref={props.ref}
      class="synth-saved"
      role="group"
      aria-labelledby="synth-done-kicker synth-done-title"
    >
      <span id="synth-done-kicker" class="synth-kicker">
        PATCH COMMITTED
      </span>
      <h3 id="synth-done-title">{props.patch.name}</h3>
      <div class="synth-saved-card">
        <div class="synth-saved-code">{props.patch.code}</div>
        <dl class="synth-saved-list">
          <div>
            <dt>Oscillator</dt>
            <dd>{props.patch.shape}</dd>
          </div>
          <div>
            <dt>Cutoff</dt>
            <dd>{Math.round(80 + props.patch.cutoff * 47)} Hz</dd>
          </div>
          <div>
            <dt>Resonance</dt>
            <dd>{props.patch.resonance}%</dd>
          </div>
          <div>
            <dt>Echo</dt>
            <dd>{Math.round(props.patch.delay * 6.4)} ms</dd>
          </div>
          <div>
            <dt>Overdrive</dt>
            <dd>{props.patch.overdrive ? 'On' : 'Off'}</dd>
          </div>
        </dl>
        <div class="synth-saved-bars" aria-hidden="true">
          <span style={{ width: \`\${props.patch.cutoff}%\` }} />
          <span style={{ width: \`\${props.patch.resonance}%\` }} />
          <span style={{ width: \`\${props.patch.delay}%\` }} />
        </div>
      </div>
      <p class="synth-saved-note">
        Stored in bank B, slot 03. The cables stay patched until you rewire them.
      </p>
      <button type="button" class="synth-submit synth-again" onClick={props.onReset}>
        Build another patch
      </button>
    </div>
  );
}
`;export{e as default};