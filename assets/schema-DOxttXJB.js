var e=`import * as z from 'zod';
import { coatNames, earNames, eyeNames, keepsakeNames, moodNames } from './data';

export const schema = z.object({
  name: z
    .string('Every spirit needs a name.')
    .refine((value) => value.trim().length >= 2, 'Every spirit needs a name.')
    .max(12, 'Keep the name to 12 letters.'),
  stretch: z.number().min(1).max(10),
  gaze: z.number().min(1).max(10),
  lean: z.number().min(-10).max(10),
  blush: z.number().min(0).max(10),
  keepsake: z.enum(keepsakeNames),
  eyes: z.enum(eyeNames),
  ears: z.enum(earNames),
  mood: z.enum(moodNames),
  coat: z.enum(coatNames),
});

export type Look = Readonly<z.infer<typeof schema>>;
`;export{e as default};