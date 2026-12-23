var e=`import * as z from 'zod';
import { arts, kinds, LONGEST, SEATS } from './data';

const ingredient = z.object({
  name: z.enum(kinds),
  amount: z.number('Add an amount.').positive('Add an amount.'),
  unit: z.string(),
  energy: z.number().nonnegative(),
});

const step = z.object({
  step: z.string().trim().min(1, 'Name this step.'),
  minutes: z.number().int().min(1).max(LONGEST),
  art: z.enum(arts),
});

export const schema = z.object({
  servings: z.number().int().min(1).max(SEATS),
  totalMinutes: z.number(),
  totalKcal: z.number(),
  ingredients: z.array(ingredient),
  steps: z.array(step),
});

export type Ingredient = Readonly<z.infer<typeof ingredient>>;
export type Step = Readonly<z.infer<typeof step>>;
export type Recipe = Readonly<z.infer<typeof schema>>;
`;export{e as default};