var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import type { definition } from '../Press';
import { PosterArt } from './art';
import type { Ink, Paper, SizeOption } from './data';
import { barcodeBars, headlineSize } from './logic';

export function PosterPreview(props: {
  readonly paper: Paper;
  readonly ink: Ink;
  readonly size: SizeOption;
  readonly headline: string;
  readonly subline: string;
  readonly copiesLabel: string;
}): JSX.Element {
  const headSize = createMemo(() => headlineSize(props.headline));
  const bars = createMemo(() => barcodeBars(props.headline, props.subline, props.copiesLabel));
  return (
    <div class="pr-preview">
      <div class="pr-preview-head">
        <span class="pr-preview-kicker">Risograph poster co. · job 04</span>
        <span class="pr-preview-live">
          <i aria-hidden="true" />
          Live print
        </span>
      </div>

      <div class="pr-poster-wrap">
        <div
          class="pr-poster"
          style={\`--pr-paper:\${props.paper.color};--pr-ink:\${props.ink.color};--pr-second:\${props.ink.second};--pr-head:\${headSize()}px;\`}
          role="group"
          aria-label={\`Live poster preview: \${props.headline}\`}
        >
          <PosterArt paper={props.paper} ink={props.ink} />

          <div class="pr-poster-inner">
            <div class="pr-poster-meta">
              <span>Riso Press · 2 colour</span>
              <span>
                {props.size.label} · {props.size.note}
              </span>
            </div>
            <div class="pr-poster-copy">
              <p class="pr-poster-sub">{props.subline}</p>
              <h3 class="pr-poster-headline">{props.headline}</h3>
            </div>
            <div class="pr-poster-bottom">
              <div class="pr-barcode" aria-hidden="true">
                <For each={bars()}>
                  {(bar) => <span style={{ width: \`\${bar.width}px\`, height: \`\${bar.height}px\` }} />}
                </For>
              </div>
              <div class="pr-poster-meta-row">
                <span>Edition of {props.copiesLabel}</span>
                <span>
                  {props.paper.label} · {props.ink.label}
                </span>
                <span>{props.size.label}</span>
              </div>
            </div>
          </div>
          <span class="pr-crop pr-crop-tl" aria-hidden="true" />
          <span class="pr-crop pr-crop-tr" aria-hidden="true" />
          <span class="pr-crop pr-crop-bl" aria-hidden="true" />
          <span class="pr-crop pr-crop-br" aria-hidden="true" />
        </div>
      </div>

      <div class="pr-preview-foot">
        <div>
          <span>Stock</span>
          <strong>{props.paper.label}</strong>
        </div>
        <div>
          <span>Ink</span>
          <strong>{props.ink.label}</strong>
        </div>
        <div>
          <span>Run</span>
          <strong>{props.copiesLabel}</strong>
        </div>
      </div>
    </div>
  );
}

export function OrderHead(): JSX.Element {
  return (
    <div class="pr-order-head">
      <div>
        <span class="pr-kicker">Risograph print order · Job 027</span>
        <h2 id="pr-title" class="pr-title">
          Press<span>room</span>
        </h2>
      </div>
      <span class="pr-edition-chip">Riso · 2 spot colours</span>
    </div>
  );
}

export function OrderFoot(): JSX.Element {
  return (
    <div class="pr-order-foot">
      <span>Riso studio 04</span>
      <span>Two spot colours · trimmed to size</span>
    </div>
  );
}

export function Docket(props: {
  readonly held: InferActionResult<typeof definition, 'order'>;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
}): JSX.Element {
  return (
    <div
      ref={props.ref}
      class="pr-docket"
      role="group"
      aria-labelledby="pr-done-kicker pr-done-title"
    >
      <div class="pr-docket-head">
        <span>Print docket</span>
        <span class="pr-docket-code">{props.held.code}</span>
      </div>
      <p id="pr-done-kicker" class="pr-docket-kicker">
        Approved for the risograph
      </p>
      <h3 id="pr-done-title" class="pr-docket-title">
        {props.held.headline}
      </h3>
      <p class="pr-docket-sub">{props.held.subline}</p>
      <div class="pr-docket-grid">
        <div>
          <span>Paper</span>
          <strong>{props.held.paperLabel}</strong>
        </div>
        <div>
          <span>Ink</span>
          <strong>{props.held.inkLabel}</strong>
        </div>
        <div>
          <span>Size</span>
          <strong>{props.held.sizeLabel}</strong>
        </div>
        <div>
          <span>Edition</span>
          <strong>{props.held.copies} copies</strong>
        </div>
        <div>
          <span>Stock note</span>
          <strong>{props.held.paperNote}</strong>
        </div>
        <div>
          <span>Total</span>
          <strong>CHF {props.held.total}</strong>
        </div>
      </div>
      <div class="pr-docket-pass" aria-hidden="true">
        PASSED · RISO
      </div>
      <button class="pr-again" type="button" onClick={props.onReset}>
        Print another edition
      </button>
    </div>
  );
}
`;export{e as default};