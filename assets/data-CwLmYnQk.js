var e=`export const KINDS = [
  { value: 'choice', label: 'Pick one' },
  { value: 'truth', label: 'True or false' },
  { value: 'order', label: 'In order' },
] as const;

const choices = (right: number, ...texts: readonly string[]) =>
  texts.map((text, index) => ({ text, right: index === right }));
const steps = (...texts: readonly string[]) => texts.map((text) => ({ text }));

export const blankCard = () => ({
  kind: 'choice',
  prompt: '',
  points: 1,
  choices: choices(0, '', '', '', ''),
  truth: true,
  steps: steps('', '', ''),
});

export type Card = ReturnType<typeof blankCard>;

export const STARTERS: Card[] = [
  {
    ...blankCard(),
    prompt: 'Which animal sleeps with half its brain awake?',
    points: 3,
    choices: choices(2, 'Hedgehog', 'Giraffe', 'Dolphin', 'Fruit bat'),
  },
  {
    ...blankCard(),
    kind: 'truth',
    prompt: 'Honey can stay good to eat for thousands of years.',
    points: 1,
  },
  {
    ...blankCard(),
    kind: 'order',
    prompt: 'Put these in order, from oldest to newest.',
    points: 4,
    steps: steps('Paper', 'Printing press', 'Pencil', 'Ballpoint pen'),
  },
  {
    ...blankCard(),
    prompt: 'What does a group of flamingos call itself?',
    points: 2,
    choices: choices(1, 'A blush', 'A flamboyance', 'A stiltwalk', 'A shrimpery'),
  },
  {
    ...blankCard(),
    kind: 'truth',
    prompt: 'A bolt of lightning is hotter than the surface of the sun.',
    points: 2,
  },
];
`;export{e as default};