var e=`/** @jsxImportSource @solidjs/web */
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { tie, TieForm } from './Kite/registry';
import styles from './Kite.css?inline';

import * as z from 'zod';
const definition = tie
  .schema(z.object({ span: z.number(), tail: z.number(), cloth: z.string() }))
  .fields([
    { key: 'span', type: 'slider', props: { label: 'Wingspan (cm)', min: 1, max: 120 } },
    { key: 'tail', type: 'slider', props: { label: 'Ribbon length (m)', min: 1, max: 10 } },
    {
      key: 'cloth',
      type: 'radio',
      props: {
        label: 'Ripstop',
        options: ['Coral', 'Indigo'].map((value) => ({ value, label: value })),
      },
    },
  ])
  .defaults({ span: 90, tail: 4, cloth: 'Coral' })
  .build();
export default function Kite() {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const v = live.value;

  return (
    <section class="gp-kite">
      <style>{styles}</style>
      <header>
        <small>Cut a two-tone kite and size its tail.</small>
        <h2>Wind stitch</h2>
        <svg viewBox="0 0 240 245" aria-label="Kite preview">
          <path
            d={'M120 120q70 20 0 ' + (v.tail() ?? 1) * 11}
            fill="none"
            stroke="#155589"
            stroke-width="4"
          />
          <g transform={'translate(120 60) scale(' + (v.span() ?? 1) / 120 + ' 1)'}>
            <path d="M0 -55L100 0 0 78 -100 0Z" fill={v.cloth() === 'Coral' ? 'coral' : 'indigo'} />
            <path d="M0 -55L100 0H0L-100 0 0 78Z" fill="#ffd05b" />
          </g>
        </svg>
        <output>
          {v.span()} cm · {v.tail()} m ribbon
        </output>
      </header>
      <TieForm form={form} idPrefix="kite" />
    </section>
  );
}
`;export{e as default};