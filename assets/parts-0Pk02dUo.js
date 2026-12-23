var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, Show } from 'solid-js';
import { token } from '@tiekit/form/registry';
import { inject, type TieFormReader } from '@tiekit/form-solid';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import type { definition } from '../Blueprint';
import { PlanDrawing } from './art';
import { cubicMetres, metres, squareMetres, useLabel, wallLabel, planGeometry } from './logic';

export const BLUEPRINT = token<TieFormReader<typeof definition>>('room-plan');
export function SheetPreview(): JSX.Element {
  const live = inject(BLUEPRINT);
  const roomName = () => live().value.room()?.trim() || 'Untitled room';
  return (
    <Show when={live().value.measurements()}>
      {(stats) => {
        const plan = createMemo(() => planGeometry(stats().width, stats().depth, stats().height));
        return (
          <div class="bp-sheet">
            <div class="bp-sheet-top">
              <span>Rowan &amp; Vale · Architecture</span>
              <span>Drawing set 04 / 2027</span>
            </div>
            <header class="bp-hero">
              <span class="bp-kicker">Cyanotype series · plan sheet</span>
              <h2 id="bp-title" class="bp-title">
                Blue<span>print</span>
              </h2>
              <p class="bp-lede">
                Draft a room, check its measurements and issue the cyanotype floor plan.
              </p>
            </header>

            <div class="bp-plan-card">
              <div class="bp-plan-head">
                <span class="bp-plan-room">{roomName()}</span>
                <span>
                  {useLabel(live().value.use())} · {wallLabel(live().value.wall())}
                </span>
              </div>
              <PlanDrawing
                plan={plan()}
                roomName={roomName()}
                useId={live().value.use() ?? 'studio'}
                width={stats().width}
                depth={stats().depth}
                height={stats().height}
              />
              <div class="bp-stats">
                <div>
                  <span>Area</span>
                  <strong>{squareMetres(stats().area)} m²</strong>
                </div>
                <div>
                  <span>Perimeter</span>
                  <strong>{metres(stats().perimeter)} m</strong>
                </div>
                <div>
                  <span>Volume</span>
                  <strong>{cubicMetres(stats().volume)} m³</strong>
                </div>
                <div>
                  <span>Wall area</span>
                  <strong>{squareMetres(stats().wallArea)} m²</strong>
                </div>
              </div>
            </div>

            <div class="bp-sheet-foot">
              <span>Scale 1:50</span>
              <span>All dimensions in metres</span>
              <span>Rev. A</span>
            </div>
          </div>
        );
      }}
    </Show>
  );
}

export function IssuedPanel(props: {
  readonly issued: InferActionResult<typeof definition, 'issue'>;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
}): JSX.Element {
  return (
    <div
      ref={props.ref}
      class="bp-issued"
      role="group"
      aria-labelledby="bp-done-kicker bp-done-title"
    >
      <div class="bp-issued-head">
        <span>Issued drawing</span>
        <span class="bp-issued-code">{props.issued.code}</span>
      </div>
      <p id="bp-done-kicker" class="bp-issued-kicker">
        Room schedule signed off
      </p>
      <h3 id="bp-done-title" class="bp-issued-title">
        {props.issued.room}
      </h3>
      <div class="bp-issued-grid">
        <div>
          <span>Width</span>
          <strong>{metres(props.issued.width)} m</strong>
        </div>
        <div>
          <span>Depth</span>
          <strong>{metres(props.issued.depth)} m</strong>
        </div>
        <div>
          <span>Height</span>
          <strong>{metres(props.issued.height)} m</strong>
        </div>
        <div>
          <span>Use</span>
          <strong>{useLabel(props.issued.use)}</strong>
        </div>
        <div>
          <span>Finish</span>
          <strong>{wallLabel(props.issued.wall)}</strong>
        </div>
        <div>
          <span>Area</span>
          <strong>{squareMetres(props.issued.area)} m²</strong>
        </div>
      </div>
      <p class="bp-issued-note">{props.issued.notes || 'No site notes attached to this sheet.'}</p>
      <button class="bp-again" type="button" onClick={props.onReset}>
        Draft another room
      </button>
    </div>
  );
}
`;export{e as default};