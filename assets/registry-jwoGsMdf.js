var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { asLocale, locales, say } from './words';

export const [tie, AirmailForm] = tieRegistry({
  wrap: 'line',
  fields: {
    line: async () => (await import('./fields')).Line,
    ink: fieldKind('string', async () => (await import('./fields')).Ink),
    stamp: fieldKind('string', async () => (await import('./fields')).Stamps),
    scale: fieldKind('number', async () => (await import('./fields')).Scale),
    list: fieldKind('array', async () => (await import('./fields')).Customs),
    entry: fieldKind('string', async () => (await import('./fields')).Entry),

    envelope: async () => (await import('./fields')).Envelope,
  },
  vendors: [zodVendor],
  messages: Object.fromEntries(
    locales.map((locale) => [
      locale,
      {
        required: say(locale, 'required'),
        number: { invalid: say(locale, 'unreadable') },
        schema: {
          too_small: (params) => say(locale, 'too_small', params),
          too_big: (params) => say(locale, 'too_big', params),
        },
      },
    ]),
  ),
  translate: (key, data, { locale, plural }) => say(asLocale(locale), key, data, plural),
});
`;export{e as default};