var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import type { definition } from '../Palette';

export function PaletteResult(props: {
  readonly result: InferActionResult<typeof definition, 'lock'>;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
}): JSX.Element {
  return (
    <div
      ref={props.ref}
      class="palette-locked"
      role="group"
      aria-labelledby="palette-done-kicker palette-title"
    >
      <span id="palette-done-kicker" class="palette-kicker">
        PALETTE LOCKED
      </span>
      <h2 id="palette-title">{props.result.brand}</h2>
      <p class="palette-locked-code">{props.result.code}</p>
      <div class="palette-locked-meta">
        <div>
          <span>HARMONY</span>
          <strong>{props.result.harmony}</strong>
        </div>
        <div>
          <span>MOOD</span>
          <strong>{props.result.mood}</strong>
        </div>
        <div>
          <span>SEED</span>
          <strong>{props.result.seed}</strong>
        </div>
      </div>
      <div class="palette-locked-list">
        <For each={props.result.colors}>
          {(swatch, index) => (
            <div class="palette-locked-row">
              <span class="palette-locked-chip" style={{ background: swatch.hex }} />
              <span class="palette-locked-name">
                0{index() + 1} · {swatch.name}
              </span>
              <code>{swatch.hex.toUpperCase()}</code>
              <small>{swatch.contrast}</small>
            </div>
          )}
        </For>
      </div>
      <p class="palette-locked-note">
        Keep this sheet as the colour source for the project. Every hex is ready to sample.
      </p>
      <button type="button" class="palette-submit palette-again" onClick={props.onReset}>
        Generate another
      </button>
    </div>
  );
}
`;export{e as default};