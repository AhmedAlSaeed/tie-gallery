var e=`import { msg, type AnyDefinition, type Text } from '@tiekit/form';
import { resolveText } from '@tiekit/form/adapter';

export const locales = ['en-GB', 'ar-EG', 'ja-JP', 'fr-FR'] as const;

export type Locale = (typeof locales)[number];

type Forms = Partial<Record<Intl.LDMLPluralRule, string>> & { readonly other: string };

type Catalog = Readonly<Record<string, string | Forms>>;

export interface Desk {
  readonly locale: Locale;
  readonly city: string;
  readonly tongue: string;
  readonly currency: string;
  readonly rate: number;
}

const london: Desk = {
  locale: 'en-GB',
  city: 'London',
  tongue: 'English',
  currency: 'GBP',
  rate: 1,
};

export const desks: readonly Desk[] = [
  london,
  { locale: 'ar-EG', city: 'القاهرة', tongue: 'العربية', currency: 'EGP', rate: 62 },
  { locale: 'ja-JP', city: '東京', tongue: '日本語', currency: 'JPY', rate: 190 },
  { locale: 'fr-FR', city: 'Paris', tongue: 'Français', currency: 'EUR', rate: 1.17 },
];

export const deskOf = (locale: Locale): Desk =>
  desks.find((desk) => desk.locale === locale) ?? london;

export const priceOf = (locale: Locale, pounds: number): string => {
  const { currency, rate } = deskOf(locale);
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(pounds * rate);
};

export const dayOf = (locale: Locale, date: Date): string =>
  new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(date);

const english: Catalog = {
  headline: 'A letter that travels in its own language.',
  desk: 'Post office',
  to: 'To',
  'to.hint': 'Name',
  city: 'City',
  'city.hint': 'Town or city',
  service: 'Stamp',
  'service.surface': 'Surface',
  'service.air': 'Air mail',
  'service.express': 'Express',
  weight: 'Weight in grams',
  grams: 'g',
  customs: 'Customs declaration',
  item: 'Item',
  'item.hint': 'What is inside',
  add: 'Add an item',
  remove: 'Remove item {n}',
  count: { one: '{count} item declared', other: '{count} items declared' },
  postage: 'Postage',
  airmail: 'By air mail',
  post: 'Post it',
  again: 'Write another',
  posted: 'Posted to {name} in {city}. Postage {postage}.',
  required: 'Fill this in first.',
  unreadable: 'Write the weight as a number.',
  too_small: 'A letter weighs at least {minimum} g.',
  too_big: 'The desk takes up to {maximum} g.',
};

const catalogs: Readonly<Record<Locale, Catalog>> = {
  'en-GB': english,
  'ar-EG': {
    headline: 'رسالة تسافر بلغتها.',
    desk: 'مكتب البريد',
    to: 'إلى',
    'to.hint': 'الاسم',
    city: 'المدينة',
    'city.hint': 'البلدة أو المدينة',
    service: 'الطابع',
    'service.surface': 'بريد عادي',
    'service.air': 'بريد جوي',
    'service.express': 'بريد سريع',
    weight: 'الوزن بالغرام',
    grams: 'غ',
    customs: 'إقرار جمركي',
    item: 'صنف',
    'item.hint': 'ماذا في الداخل',
    add: 'أضف صنفًا',
    remove: 'احذف الصنف {n}',
    count: {
      zero: 'لا أصناف في الإقرار',
      one: 'صنف واحد في الإقرار',
      two: 'صنفان في الإقرار',
      few: '{count} أصناف في الإقرار',
      many: '{count} صنفًا في الإقرار',
      other: '{count} صنف في الإقرار',
    },
    postage: 'أجرة البريد',
    airmail: 'بالبريد الجوي',
    post: 'أرسلها',
    again: 'اكتب رسالة أخرى',
    posted: 'أُرسلت إلى {name} في {city}. أجرة البريد {postage}.',
    required: 'اكتب هذا أولًا.',
    unreadable: 'اكتب الوزن رقمًا.',
    too_small: 'لا يقل وزن الرسالة عن {minimum} غ.',
    too_big: 'المكتب يقبل حتى {maximum} غ.',
  },
  'ja-JP': {
    headline: '手紙は、そのことばのまま旅をする。',
    desk: '郵便局',
    to: '宛名',
    'to.hint': 'お名前',
    city: '都市',
    'city.hint': '市区町村',
    service: '切手',
    'service.surface': '船便',
    'service.air': '航空便',
    'service.express': '速達',
    weight: '重さ（グラム）',
    grams: 'g',
    customs: '税関告知書',
    item: '品目',
    'item.hint': '中身',
    add: '品目を追加',
    remove: '品目{n}を削除',
    count: { other: '申告した品目：{count}点' },
    postage: '郵便料金',
    airmail: '航空便',
    post: '投函する',
    again: 'もう一通書く',
    posted: '{city}の{name}さん宛に投函しました。料金は{postage}です。',
    required: '先にここを書いてください。',
    unreadable: '重さは数字で書いてください。',
    too_small: '手紙は{minimum} g以上です。',
    too_big: '窓口では{maximum} gまでです。',
  },
  'fr-FR': {
    headline: 'Une lettre qui voyage dans sa langue.',
    desk: 'Bureau de poste',
    to: 'Destinataire',
    'to.hint': 'Nom',
    city: 'Ville',
    'city.hint': 'Commune ou ville',
    service: 'Timbre',
    'service.surface': 'Économique',
    'service.air': 'Par avion',
    'service.express': 'Express',
    weight: 'Poids en grammes',
    grams: 'g',
    customs: 'Déclaration en douane',
    item: 'Article',
    'item.hint': 'Ce qu’il y a dedans',
    add: 'Ajouter un article',
    remove: 'Retirer l’article {n}',
    count: { one: '{count} article déclaré', other: '{count} articles déclarés' },
    postage: 'Affranchissement',
    airmail: 'Par avion',
    post: 'Poster',
    again: 'Écrire une autre lettre',
    posted: 'Postée pour {name} à {city}. Affranchissement\\u00a0: {postage}.',
    required: 'Écrivez d’abord ceci.',
    unreadable: 'Écrivez le poids en chiffres.',
    too_small: 'Une lettre pèse au moins {minimum} g.',
    too_big: 'Le guichet accepte jusqu’à {maximum} g.',
  },
};

export const asLocale = (tag: string | undefined): Locale =>
  locales.find((locale) => locale === tag) ?? 'en-GB';

const shown = (locale: Locale, value: unknown): string =>
  typeof value === 'number' ? new Intl.NumberFormat(locale).format(value) : String(value ?? '');

export function say(locale: Locale, key: string, data?: Readonly<Record<string, unknown>>): string {
  const entry = catalogs[locale][key] ?? english[key];
  if (entry === undefined) return key;
  const text =
    typeof entry === 'string'
      ? entry
      : (entry[new Intl.PluralRules(locale).select(Number(data?.['count'] ?? 0))] ?? entry.other);
  return text.replace(/\\{(\\w+)\\}/g, (_match, name: string) => shown(locale, data?.[name]));
}

type Spoken = { readonly definition: AnyDefinition; readonly locale: string | undefined };

export const word = (
  form: Spoken,
  key: string,
  data?: Readonly<Record<string, string | number>>,
): string => resolveText(msg(key, data), form.definition, form.locale);

export const plain = (text: Text | undefined): string => (typeof text === 'string' ? text : '');

export const knows = (key: string): boolean => english[key] !== undefined;
`;export{e as default};