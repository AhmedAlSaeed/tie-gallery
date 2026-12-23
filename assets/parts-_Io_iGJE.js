var e=`/** @jsxImportSource @solidjs/web */
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import type { definition } from '../Botanical';
import { BotanicalPlate } from './art';
import type { WrapStyle } from './data';

export function HerbariumSheet(props: {
  readonly valid: boolean;
  readonly taxon: string;
  readonly collector: string;
  readonly habitat: string;
  readonly notes: string;
  readonly code: string;
}): JSX.Element {
  return (
    <div class="bot-sheet">
      <div class="bot-sheet-head">
        <span>Herbarium · Plant Passport</span>
        <span>Sheet 04 / Fascicle II</span>
      </div>
      <div class="bot-sheet-title">
        <h2 id="bot-title">Herbarium</h2>
        <span class="bot-sheet-latin">Exsiccata Botanica</span>
      </div>
      <BotanicalPlate valid={props.valid} />
      <div class="bot-label-card">
        <div class="bot-label-card-head">
          <span>Specimen label</span>
          <span>No. {props.code}</span>
        </div>
        <p class="bot-label-taxon">{props.taxon}</p>
        <div class="bot-label-grid">
          <div>
            <span>Collector</span>
            <strong>{props.collector}</strong>
          </div>
          <div>
            <span>Habitat</span>
            <strong>{props.habitat}</strong>
          </div>
        </div>
        <p class="bot-label-note">{props.notes}</p>
      </div>
    </div>
  );
}

export function PassportHead(props: {
  readonly wrapStyle: WrapStyle;
  readonly setWrapStyle: (style: WrapStyle) => void;
}): JSX.Element {
  return (
    <div class="bot-passport-head">
      <div>
        <span class="bot-kicker">Federal Herbarium · Accession Desk</span>
        <h3>Plant passport</h3>
      </div>
      <div class="bot-wrap-toggle" role="group" aria-label="Field wrapper style">
        <button
          type="button"
          class={props.wrapStyle === 'ornate' ? 'is-active' : undefined}
          aria-pressed={props.wrapStyle === 'ornate' ? 'true' : 'false'}
          onClick={() => props.setWrapStyle('ornate')}
        >
          Ornate
        </button>
        <button
          type="button"
          class={props.wrapStyle === 'minimal' ? 'is-active' : undefined}
          aria-pressed={props.wrapStyle === 'minimal' ? 'true' : 'false'}
          onClick={() => props.setWrapStyle('minimal')}
        >
          Minimal
        </button>
      </div>
    </div>
  );
}

export function PassportFoot(): JSX.Element {
  return (
    <div class="bot-passport-foot" aria-hidden="true">
      <span>Herbarium · Sheet 04</span>
      <span>Exsiccata</span>
    </div>
  );
}

export function FiledLabel(props: {
  readonly held: InferActionResult<typeof definition, 'press'>;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
}): JSX.Element {
  return (
    <div
      ref={props.ref}
      class="bot-filed"
      role="group"
      aria-labelledby="bot-done-kicker bot-done-title"
    >
      <div class="bot-filed-stamp">
        <span id="bot-done-kicker">Accession filed</span>
        <strong>{props.held.code}</strong>
      </div>
      <p class="bot-filed-kicker">Permanent herbarium label</p>
      <p id="bot-done-title" class="bot-filed-taxon">
        {props.held.taxon}
      </p>
      <p class="bot-filed-collector">Collected by {props.held.collector}</p>
      <div class="bot-filed-grid">
        <div>
          <span>Habitat</span>
          <strong>{props.held.habitat}</strong>
        </div>
        <div>
          <span>Sheet</span>
          <strong>04 / Fascicle II</strong>
        </div>
      </div>
      <p class="bot-filed-notes">{props.held.notes}</p>
      <button class="bot-secondary bot-again" type="button" onClick={props.onReset}>
        Reset form
      </button>
    </div>
  );
}
`;export{e as default};