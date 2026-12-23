var e=`import type { Card } from './data';

const clean = (text: string): string => text.trim().toLowerCase();

const distinct = (texts: readonly string[]): boolean =>
  new Set(texts.map(clean)).size === texts.length;

export const choiceIssue = (rows: Card['choices']): string | undefined =>
  rows.some((row) => clean(row.text) === '')
    ? 'Fill in every choice.'
    : !distinct(rows.map((row) => row.text))
      ? 'Two choices say the same thing.'
      : rows.filter((row) => row.right).length === 1
        ? undefined
        : 'Tap the one right choice.';

export const stepIssue = (rows: Card['steps']): string | undefined =>
  rows.some((row) => clean(row.text) === '')
    ? 'Fill in every step.'
    : distinct(rows.map((row) => row.text))
      ? undefined
      : 'Two steps say the same thing.';

export const answerOf = (card: Card): readonly string[] =>
  card.kind === 'order'
    ? card.steps.map((row) => row.text)
    : card.kind === 'truth'
      ? [card.truth ? 'True' : 'False']
      : card.choices.filter((row) => row.right).map((row) => row.text);

export const shuffled = (card: Card): readonly string[] => {
  if (card.kind === 'truth') return ['True', 'False'];
  if (card.kind === 'choice') return card.choices.map((row) => row.text);
  const texts = card.steps.map((row) => row.text);
  const odd = texts.filter((_, index) => index % 2 === 1);
  return [...odd, ...texts.filter((_, index) => index % 2 === 0)];
};

export const isRight = (card: Card, reply: readonly string[]): boolean => {
  const answer = answerOf(card);
  return answer.length === reply.length && answer.every((text, index) => text === reply[index]);
};

export const pointsOf = (cards: readonly Card[]): number =>
  cards.reduce((sum, card) => sum + card.points, 0);

export const gradeOf = (share: number): string =>
  share === 1
    ? 'Full marks'
    : share >= 0.7
      ? 'Sharp work'
      : share >= 0.4
        ? 'Getting there'
        : 'See me after class';
`;export{e as default};