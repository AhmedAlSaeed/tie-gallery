var e=`/** @jsxImportSource @solidjs/web */
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { tie, TieForm } from './Blend/registry';
import styles from './Blend.css?inline';
import * as z from 'zod';
const definition = tie
  .schema(z.object({ name: z.string(), berry: z.number(), mango: z.number(), oat: z.number() }))
  .fields([
    {
      key: 'name',
      type: 'text',
      props: { label: 'Blend name', description: 'Each glass holds 250 ml.' },
    },
    { key: 'berry', type: 'slider', props: { label: 'Berry (ml)', min: 1, max: 300 } },
    { key: 'mango', type: 'slider', props: { label: 'Mango (ml)', min: 1, max: 300 } },
    { key: 'oat', type: 'slider', props: { label: 'Oat milk (ml)', min: 1, max: 300 } },
  ])
  .defaults({ name: 'Morning sun', berry: 120, mango: 80, oat: 150 })
  .build();
export default function Blend() {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const v = live.value;
  const total = () => (v.berry() ?? 0) + (v.mango() ?? 0) + (v.oat() ?? 0);
  const part = (n: number) => (100 * (n ?? 0)) / total();
  return (
    <section class="gp-blend" aria-labelledby="blend-title">
      <style>{styles}</style>
      <header>
        <small>Blend fruit and oat milk by volume.</small>
        <h2 id="blend-title">Pulp parade</h2>
        <div
          style={{
            background:
              'linear-gradient(to top,#ab2358 ' +
              part(v.berry()) +
              '%,#ffaf27 0 ' +
              (100 - part(v.oat())) +
              '%,#fff3db 0)',
          }}
        />
        <ul aria-label="Blend proportions">
          <li>Berry {Math.round(part(v.berry()))}%</li>
          <li>Mango {Math.round(part(v.mango()))}%</li>
          <li>Oat {Math.round(part(v.oat()))}%</li>
        </ul>
        <output>
          {v.name()} · {total()} ml · {Math.ceil(total() / 250)}{' '}
          {total() <= 250 ? 'glass' : 'glasses'}
        </output>
      </header>
      <TieForm form={form} idPrefix="blend" />
    </section>
  );
}
`;export{e as default};