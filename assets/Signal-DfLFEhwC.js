var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, flush, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { injectForm, createTieForm, focusReceipt } from '@tiekit/form-solid';
import * as v from 'valibot';
import styles from './Signal.css?inline';
import { bandChoices, modulationChoices, type Band, type Modulation } from './Signal/data';
import { glyphEcho, meterLevels, receiptCode, wavePath } from './Signal/logic';
import { SignalScreen } from './Signal/art';
import { SignalForm, tie } from './Signal/registry';
import { SignalHead, SignalReceipt, Telemetry } from './Signal/parts';

export const definition = tie
  .fields([
    {
      key: 'callsign',
      type: 'callsign',
      schema: v.pipe(
        v.string('Callsign must be 2–12 letters or digits.'),
        v.maxLength(12, 'Callsign must be 2–12 letters or digits.'),
        v.check(
          (value) => /^[A-Z0-9]{2,12}$/.test(value.trim()),
          'Callsign must be 2–12 letters or digits.',
        ),
      ),
      props: { label: 'Callsign', placeholder: 'ORION9' },
    },
    {
      key: 'message',
      type: 'textarea',
      schema: v.pipe(
        v.string('Payload needs at least 4 characters.'),
        v.maxLength(120, 'Keep the payload to 120 characters.'),
        v.check((value) => value.trim().length >= 4, 'Payload needs at least 4 characters.'),
      ),
      wrap: { frame: { readout: true } },
      props: {
        label: 'Transmission payload',
        description: 'Write between 4 and 120 characters.',
        placeholder: 'Type what the stars should hear…',
        rows: 3,
      },
    },
    {
      type: 'row',
      fields: [
        {
          key: 'band',
          type: 'select',
          schema: v.picklist(bandChoices.values, 'Select a carrier band.'),
          props: {
            label: 'Carrier band',
            options: bandChoices.options,
          },
        },
        {
          key: 'strength',
          type: 'slider',
          schema: v.pipe(
            v.number('Choose a gain.'),
            v.integer('Choose a whole gain.'),
            v.minValue(30, 'Use 30 to 100 percent gain.'),
            v.maxValue(100, 'Use 30 to 100 percent gain.'),
          ),
          wrap: { frame: { readout: true } },
          props: { label: 'Gain' },
        },
      ],
    },
    {
      key: 'modulation',
      type: 'radio',
      schema: v.picklist(modulationChoices.values, 'Select a modulation.'),
      props: {
        label: 'Modulation',
        options: modulationChoices.options,
      },
    },
  ])
  .defaults({ callsign: '', message: '', band: 'theta', modulation: 'fm', strength: 68 })
  .onEdit('callsign', (edit, { set }) => {
    if (edit.to !== undefined) set('callsign', edit.to.toUpperCase());
  })
  .states(({ value: { callsign, message }, computed }) => ({
    echo: { value: computed(() => glyphEcho(message().trim().slice(0, 80))) },
    bytes: {
      value: computed(() => message().trim().length * 7 + callsign().trim().length * 4),
    },
  }))
  .actions({
    transmit: (value) => {
      const callsign = value.callsign.trim();
      const message = value.message.trim();
      const band = bandChoices.get(value.band);
      return {
        code: receiptCode(callsign, message, band),
        callsign,
        message,
        band,
        modulation: modulationChoices.get(value.modulation),
        strength: value.strength,
        echo: value.echo,
      };
    },
  })
  .build();

export default function Signal(): JSX.Element {
  const form = createTieForm(definition, { showErrors: 'submit' });
  const live = injectForm(form);
  const message = () => live.value.message().trim();
  const strength = live.value.strength;
  const band = (): Band => bandChoices.get(live.value.band());
  const modulation = (): Modulation => modulationChoices.get(live.value.modulation());
  const wave = createMemo(() =>
    wavePath(message(), live.value.modulation(), band().cycles, strength()),
  );
  const meterBars = createMemo(() => meterLevels(message(), strength()));

  const restart = (): void => {
    form.reset();
    flush();
    live.focus('callsign');
  };

  return (
    <section data-showcase="signal" class="signal-stage" aria-labelledby="signal-title">
      <style>{styles}</style>
      <SignalHead locked={live.state.valid()} />
      <SignalScreen band={band()} modulation={modulation()} strength={strength()} wave={wave()} />
      <div class="signal-body">
        <Show
          when={live.actions.transmit.result()}
          keyed
          fallback={
            <>
              <SignalForm
                form={form}
                idPrefix="signal"
                action="transmit"
                layoutStyle="none"
                class="signal-form"
              >
                <div class="signal-actions">
                  <button
                    type="submit"
                    class="signal-submit"
                    disabled={live.actions.transmit.pending}
                  >
                    Transmit signal
                  </button>
                  <button type="button" class="signal-clear" onClick={() => form.reset()}>
                    Wipe console
                  </button>
                </div>
              </SignalForm>
              <Telemetry
                band={band()}
                modulation={modulation()}
                bytes={live.value.bytes() ?? 0}
                echo={live.value.echo() ?? ''}
                meterBars={meterBars()}
              />
            </>
          }
        >
          {(sent) => <SignalReceipt sent={sent} ref={focusReceipt(form)} onReset={restart} />}
        </Show>
      </div>
    </section>
  );
}
`;export{e as default};