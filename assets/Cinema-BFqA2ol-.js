var e=`/** @jsxImportSource @solidjs/web */
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { tie, TieForm } from './Cinema/registry';
import styles from './Cinema.css?inline';
import { createSignal, For } from 'solid-js';
import * as z from 'zod';
const definition = tie
  .schema(
    z.object({
      time: z.string(),
      seats: z.array(z.string()),
      kids: z.number(),
      corn: z.number(),
      tea: z.number(),
      nuts: z.number(),
    }),
  )
  .fields([
    {
      key: 'time',
      type: 'radio',
      props: {
        label: 'Screen 3',
        options: ['18:00', '21:00'].map((value) => ({ value, label: value })),
      },
    },
    {
      key: 'seats',
      type: 'toggleGroup',
      props: {
        multiple: true,
        label: 'Seats',
        description:
          'Front row first. Crossed out seats are taken. Changing showtime clears your selection.',
        options: ['A', 'B', 'C']
          .flatMap((row) => [1, 2, 3, 4].map((n) => row + n))
          .map((value) => ({ disabled: ['A3', 'B4', 'C1'].includes(value), value, label: value })),
      },
    },
    { key: 'kids', type: 'slider', props: { label: 'Junior tickets · $6', min: 0, max: 9 } },
    {
      key: 'corn',
      type: 'number',
      props: { label: 'Maple popcorn · $4', min: 0, max: 10, step: 1 },
    },
    { key: 'tea', type: 'number', props: { label: 'Ice tea · $3', min: 0, max: 10, step: 1 } },
    { key: 'nuts', type: 'number', props: { label: 'Roast nuts · $5', min: 0, max: 10, step: 1 } },
  ])
  .defaults({ time: '18:00', seats: ['B2', 'B3'], kids: 0, corn: 0, tea: 0, nuts: 0 })
  .onEdit('time', (_edit, { set }) => set('seats', []))
  .states(({ value: { seats } }) => ({
    kids: {
      check: (n) => (n > (seats()?.length ?? 0) ? 'Choose a seat for each junior.' : undefined),
    },
  }))
  .build();
export default function Cinema() {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const v = live.value;
  const count = () => v.seats()?.length ?? 0;
  const kids = () => Math.min(count(), v.kids() ?? 0);
  const snacks = () => 4 * (v.corn() ?? 0) + 3 * (v.tea() ?? 0) + 5 * (v.nuts() ?? 0);
  const valid = () =>
    [v.corn(), v.tea(), v.nuts()].every(
      (n) => typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= 10,
    );
  const [ticket, setTicket] = createSignal('');
  return (
    <section class="gp-cinema" aria-labelledby="cinema-title">
      <style>{styles}</style>
      <header>
        <small>Pick seats for The Last Orchard.</small>
        <h2 id="cinema-title">Velvet comet</h2>
        <strong>◖ SCREEN 03 ◗ · {v.time()}</strong>
        <ul aria-label="Selected seats">
          <For each={v.seats()} fallback={<li>Choose a seat to start.</li>}>
            {(seat) => <li>{seat}</li>}
          </For>
        </ul>
        <output>
          {count()} seats · {count() - kids()} adults × $10 + {kids()} juniors × $6 + snacks $
          {snacks()} · \${count() * 10 - kids() * 4 + snacks()}
        </output>
        <button
          type="button"
          disabled={!valid() || !count() || kids() !== v.kids()}
          onClick={() => setTicket(v.time() + ' · ' + v.seats()?.join(', '))}
        >
          Reserve locally
        </button>
        <p role="status">
          {kids() !== v.kids()
            ? 'Choose a seat for each junior.'
            : ticket() && 'Last booking · ' + ticket()}
        </p>
      </header>
      <TieForm form={form} idPrefix="cinema" />
    </section>
  );
}
`;export{e as default};