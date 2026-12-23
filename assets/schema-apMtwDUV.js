var e=`import * as z from 'zod';
import { clothNames } from './data';

export const schema = z.object({
  span: z.number().min(40).max(140),
  tail: z.number().min(1).max(10),
  cloth: z.enum(clothNames),
  wind: z.number().int().min(0).max(8),
});

export type Plan = Readonly<z.infer<typeof schema>>;
`;export{e as default};