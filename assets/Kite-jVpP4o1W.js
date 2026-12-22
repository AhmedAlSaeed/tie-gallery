var e=`/** @jsxImportSource @solidjs/web */
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { tie, TieForm } from './Kite/registry';
import styles from './Kite.css?inline';

import * as z from 'zod';
const definition = tie
  .schema(z.object({ span: z.number(), tail: z.number(), cloth: z.string() }))
  .fields([
    {
      key: 'span',
      type: 'slider',
      props: {
        label: 'Wingspan (cm)',
        description: 'The frame stays the same height as you widen the wings.',
        min: 1,
        max: 120,
      },
    },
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
    <section class="gp-kite" aria-labelledby="kite-title">
      <style>{styles}</style>
      <header>
        <small>Cut a two-tone kite and size its tail.</small>
        <h2 id="kite-title">Wind stitch</h2>
        <svg
          viewBox="0 0 240 245"
          role="img"
          aria-label={v.cloth() + ' and yellow kite with a ' + v.tail() + ' metre ribbon'}
        >
          <path
            d={'M120 138q70 20 0 ' + (v.tail() ?? 1) * 10}
            fill="none"
            stroke="#155589"
            stroke-width="4"
          />
          <g transform={'translate(120 60) scale(' + (v.span() ?? 1) / 120 + ' 1)'}>
            <path d="M0 -55L100 0 0 78 -100 0Z" fill={v.cloth() === 'Coral' ? 'coral' : 'indigo'} />
            <path d="M0 -55L100 0H0L-100 0 0 78Z" fill="#ffd05b" />
            <path
              d="M0 -55L100 0 0 78 -100 0ZM-100 0H100M0 -55V78"
              stroke="#155589"
              stroke-width="2"
              fill="none"
            />
            <path d="M-9 72L9 84V72L-9 84Z" fill="#155589" />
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