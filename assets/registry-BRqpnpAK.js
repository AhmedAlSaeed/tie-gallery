var e=`import type { HandlerContext } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields } from '@tiekit/kit-solid/fields';
export const players = ['Ace', 'Spark', 'Comet', 'Pebble'].map((value) => ({
  value,
  label: value,
}));

const searchPlayers = (query: string, { setProp }: HandlerContext): void =>
  setProp(
    'options',
    players.filter(({ value }) => value.toLowerCase().includes(query.toLowerCase())),
  );

export const [tie, TieForm] = tieRegistry({
  handlers: { searchPlayers },
  fields,
  wrap: 'frame',
  vendors: [zodVendor],
});
`;export{e as default};