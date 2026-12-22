var e=`/** @jsxImportSource @solidjs/web */
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { tie, TieForm } from './Mascot/registry';
import styles from './Mascot.css?inline';
import { createSignal } from 'solid-js';
import * as z from 'zod';
const coats = ['Lilac', 'Mint', 'Gold'].map((value) => ({ value, label: value }));
const definition = tie
  .schema(z.object({ name: z.string(), tone: z.string(), size: z.number(), tilt: z.number() }))
  .modes({ skill: ['casual', 'pro'] })
  .fields(() => [
    { key: 'name', type: 'text', props: { label: 'Name' } },
    {
      key: 'tone',
      type: 'combobox',
      props: {
        label: 'Coat',
        options: coats,
      },
    },
    { key: 'size', type: 'slider', props: { label: 'Eye size', min: 1, max: 10 } },
    {
      key: 'tilt',
      type: 'slider',
      props: { label: 'Tilt', min: 1, max: 30 },
      hiddenIn: ['casual'],
    },
  ])
  .defaults({ name: 'Pip', tone: 'Mint', size: 5, tilt: 12 })
  .field('tone', {
    type: 'combobox',
    on: {
      search: (query, { setProp }) =>
        setProp(
          'options',
          coats.filter((c) => c.value.toLowerCase().includes(query.toLowerCase())),
        ),
    },
  })
  .build();
export default function Mascot() {
  const [pro, setPro] = createSignal(false);
  const form = createTieForm(definition, {
    mode: (): { skill: 'pro' | 'casual' } => ({ skill: pro() ? 'pro' : 'casual' }),
  });
  const live = injectForm(form);
  const v = live.value;

  return (
    <section class="gp-mascot" aria-labelledby="mascot-title">
      <style>{styles}</style>
      <header>
        <small>Shape a pocket-sized forest spirit.</small>
        <h2 id="mascot-title">Pebblekin</h2>
        <div
          role="img"
          aria-label={(v.tone() ?? '') + ' spirit with eye size ' + v.size()}
          style={{
            background: v.tone() === 'Mint' ? '#75e5ba' : v.tone() === 'Gold' ? 'gold' : '#c5a3f6',
            transform: 'rotate(' + (pro() ? (v.tilt() ?? 12) - 12 : 0) + 'deg)',
            'font-size': 20 + 4 * (v.size() ?? 1) + 'px',
          }}
        >
          •ᴗ•
        </div>
        <output>{v.name()}</output>
        <nav aria-label="Character presets and mode">
          <button type="button" onClick={() => setPro(!pro())}>
            {pro() ? 'Casual' : 'Pro'}
          </button>
          <button
            type="button"
            onClick={() => form.reset({ name: 'Dot', tone: 'Lilac', size: 8, tilt: 24 })}
          >
            Load Dot
          </button>
          <button
            type="button"
            onClick={() => form.reset({ name: 'Pip', tone: 'Mint', size: 5, tilt: 12 })}
          >
            Reset Pip
          </button>
        </nav>
      </header>
      <TieForm form={form} idPrefix="mascot" />
    </section>
  );
}
`;export{e as default};