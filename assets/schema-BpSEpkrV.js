var e=`import * as z from 'zod';

export const MAX_BYTES = 4_000_000;
export const MAX_PRINTS = 5;

export const stored = z.object({
  key: z.string(),
  name: z.string(),
  size: z.number(),
  type: z.string(),
  url: z.string(),
});

export type Stored = z.infer<typeof stored>;

export const schema = z.object({
  roll: z
    .string('Pencil a title on the roll.')
    .trim()
    .min(2, 'Pencil a title on the roll.')
    .max(22, 'Keep the title to 22 letters.'),
  light: z.boolean(),
  prints: z
    .array(
      z.object({
        sheet: z.union([z.file(), stored], 'Expose a frame onto this sheet.'),
        caption: z.string().max(16, 'Keep the caption to 16 letters.'),
      }),
    )
    .min(1, 'Expose at least one frame.')
    .max(MAX_PRINTS),
});

export type Roll = z.infer<typeof schema>;
`;export{e as default};