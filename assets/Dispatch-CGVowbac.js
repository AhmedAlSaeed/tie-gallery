var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { assume, type DeepPartial } from '@tiekit/core';
import type { InferActionResult, InferInput } from '@tiekit/form';
import { injectForm, createTieForm } from '@tiekit/form-solid';
import * as v from 'valibot';
import styles from './Dispatch.css?inline';
import { LEVELS, SAMPLE } from './Dispatch/data';
import { clearanceCode, normalizeCode, routeBetween } from './Dispatch/logic';
import { ClearancePanel, ConsoleTopbar, ErrorChecklist, RadarPanel } from './Dispatch/parts';
import { dispatchField, DispatchForm, tie } from './Dispatch/registry';

const plan = v.object({
  callsign: dispatchField({
    schema: v.pipe(
      v.string('Enter a callsign to open a flight strip.'),
      v.check(
        (value) => normalizeCode(value).length > 0,
        'Enter a callsign to open a flight strip.',
      ),
      v.check(
        (value) => /^[A-Z0-9]{3,8}$/.test(normalizeCode(value)),
        'Callsign needs 3 to 8 letters or digits.',
      ),
    ),
    type: 'text',
    props: {
      label: 'Callsign',
      placeholder: 'AAL 247',
      description: '3 to 8 letters or digits, spaces allowed.',
    },
  }),
  departure: dispatchField({
    schema: v.pipe(
      v.string('File a departure aerodrome.'),
      v.check((value) => normalizeCode(value).length > 0, 'File a departure aerodrome.'),
      v.check(
        (value) => /^[A-Z]{4}$/.test(normalizeCode(value)),
        'Use a four-letter ICAO code such as KSFO.',
      ),
    ),
    type: 'text',
    props: {
      label: 'Departure ICAO',
      placeholder: 'KSFO',
      description: 'Four-letter aerodrome code.',
    },
  }),
  arrival: dispatchField({
    schema: v.pipe(
      v.string('File an arrival aerodrome.'),
      v.check((value) => normalizeCode(value).length > 0, 'File an arrival aerodrome.'),
      v.check(
        (value) => /^[A-Z]{4}$/.test(normalizeCode(value)),
        'Use a four-letter ICAO code such as KJFK.',
      ),
    ),
    type: 'text',
    props: {
      label: 'Arrival ICAO',
      placeholder: 'KJFK',
      description: 'Must differ from the departure.',
    },
  }),
  level: dispatchField({
    schema: v.picklist(
      LEVELS.map((item) => item.value),
      'Assign a flight level before transmitting.',
    ),
    type: 'select',
    props: {
      label: 'Assigned flight level',
      placeholder: 'Select level',
      options: [...LEVELS],
    },
  }),
  squawk: dispatchField({
    schema: v.pipe(
      v.string('Set a four-digit transponder squawk.'),
      v.check((value) => value.trim().length > 0, 'Set a four-digit transponder squawk.'),
      v.check(
        (value) => /^[0-7]{4}$/.test(value.trim()),
        'Squawk uses four octal digits, 0 through 7.',
      ),
    ),
    type: 'text',
    props: {
      label: 'Transponder squawk',
      placeholder: '1420',
      description: 'Four octal digits, 0 through 7.',
    },
  }),
  remarks: dispatchField({
    schema: v.pipe(
      v.string('Add at least four characters for the tower.'),
      v.check((value) => value.trim().length >= 4, 'Add at least four characters for the tower.'),
    ),
    type: 'textarea',
    props: {
      label: 'Radio remarks',
      placeholder: 'Requesting direct routing via J90…',
      rows: 2,
      description: 'A short line for the approach controller.',
    },
  }),
});

export const definition = tie
  .schema(plan)
  .fields([
    {
      type: 'grid',
      props: { columns: 1 },
      fields: [
        { key: 'callsign' },
        { key: 'departure' },
        { key: 'arrival' },
        { key: 'level' },
        { key: 'squawk' },
        { key: 'remarks' },
      ],
    },
  ])
  .states(({ value: { departure } }) => ({
    arrival: {
      check: (arrival) =>
        normalizeCode(departure()) !== '' && normalizeCode(arrival) === normalizeCode(departure())
          ? 'Arrival cannot equal departure.'
          : undefined,
    },
  }))
  .actions({
    transmit: (value) => {
      const callsign = normalizeCode(value.callsign);
      const departure = normalizeCode(value.departure);
      const arrival = normalizeCode(value.arrival);
      return {
        code: clearanceCode(callsign, departure, arrival),
        callsign,
        departure,
        arrival,
        level: value.level,
        squawk: value.squawk,
        remarks: value.remarks,
      };
    },
  })
  .build();

const blank = assume<DeepPartial<InferInput<typeof definition>>>({
  callsign: undefined,
  departure: undefined,
  arrival: undefined,
  level: undefined,
  squawk: undefined,
  remarks: undefined,
});

export default function Dispatch(): JSX.Element {
  const form = createTieForm(definition, { initial: blank });
  const live = injectForm(form);
  const clearance = (): InferActionResult<typeof definition, 'transmit'> | undefined =>
    live.actions.transmit.result();
  let stage: HTMLElement | undefined;
  const issues = live.state.visibleIssues;
  const callsign = (): string => live.value.callsign()?.trim().toUpperCase() || 'NO CALLSIGN';
  const departure = (): string => normalizeCode(live.value.departure()) || '----';
  const arrival = (): string => normalizeCode(live.value.arrival()) || '----';
  const level = (): string => live.value.level() ?? '—';
  const squawk = (): string => live.value.squawk()?.trim() || '----';
  const nominal = (): boolean => live.state.valid();
  const route = createMemo(() => routeBetween(departure(), arrival()));

  const focusField = (path: string): void => {
    const frame = stage?.querySelector(\`[data-tie-field="\${path}"]\`);
    const control = frame?.querySelector<HTMLElement>('input, select, textarea');
    if (control === null || control === undefined) return;
    control.focus();
    frame?.classList.add('dsp-focus-ping');
    window.setTimeout(() => frame?.classList.remove('dsp-focus-ping'), 650);
  };

  const loadSample = (): void => {
    form.reset(SAMPLE);
  };

  const reset = (): void => {
    form.reset(blank);
  };

  return (
    <section
      class="dsp-stage"
      aria-labelledby="dsp-title"
      ref={(element) => {
        stage = element;
      }}
    >
      <style>{styles}</style>
      <ConsoleTopbar nominal={nominal()} issueCount={issues().length} />
      <div class="dsp-left">
        <RadarPanel
          callsign={callsign()}
          departure={departure()}
          arrival={arrival()}
          level={level()}
          squawk={squawk()}
          route={route()}
        />
        <ErrorChecklist issues={issues()} clearance={clearance()} onFocus={focusField} />
      </div>
      <div class="dsp-right">
        <div class="dsp-right-head">
          <div>
            <span class="dsp-panel-label">Flight plan · Strip 01</span>
            <h3>Radio transmission</h3>
          </div>
          <span class="dsp-channel">CH 03</span>
        </div>
        <Show
          when={clearance()}
          keyed
          fallback={
            <>
              <p class="dsp-intro">
                File the strip, then press <strong>Test systems</strong> to check every instrument.
                Any fault appears inline and joins the clickable checklist on the scope.
              </p>
              <DispatchForm form={form} idPrefix="dsp" class="dsp-form" action="transmit">
                <div class="dsp-actions">
                  <button class="dsp-submit" type="submit" disabled={live.actions.transmit.pending}>
                    <span>Test systems</span>
                    <span class="dsp-submit-led" aria-hidden="true" />
                  </button>
                  <button class="dsp-secondary" type="button" onClick={loadSample}>
                    Load sample data
                  </button>
                </div>
              </DispatchForm>
              <p class="dsp-fineprint">Demo console only. No transmission leaves this page.</p>
            </>
          }
        >
          {(held) => <ClearancePanel held={held} onReset={reset} />}
        </Show>
        <div class="dsp-right-foot" aria-hidden="true">
          <span>Approach 124.15</span>
          <span>Test systems</span>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};