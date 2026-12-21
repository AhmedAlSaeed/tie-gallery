var e=`import { INKS, PAPERS, SIZES, type Ink, type Paper, type SizeOption } from './data';

export const paperOf = (value: string | undefined): Paper =>
  PAPERS.find((item) => item.value === value) ?? PAPERS[0]!;

export const inkOf = (value: string | undefined): Ink =>
  INKS.find((item) => item.value === value) ?? INKS[0]!;

export const sizeOf = (value: string | undefined): SizeOption =>
  SIZES.find((item) => item.value === value) ?? SIZES[1]!;

export const swatchInfo = (value: string): { readonly color: string; readonly note: string } => {
  const paper = PAPERS.find((item) => item.value === value);
  if (paper !== undefined) return paper;
  const ink = INKS.find((item) => item.value === value);
  if (ink !== undefined) return ink;
  return PAPERS[0]!;
};

export const printCode = (headline: string, size: string, copies: number): string => {
  let hash = 31;
  for (const character of \`\${headline}:\${size}:\${copies}\`) {
    hash = (hash * 37 + character.charCodeAt(0)) % 9973;
  }
  return \`RISO-\${size.toUpperCase()}-\${String(hash).padStart(4, '0')}\`;
};

export const printTotal = (copies: number, size: SizeOption, paper: Paper, ink: Ink): number =>
  copies * size.price + (paper.value === 'mint' ? 12 : 0) + (ink.value === 'pink' ? 0 : 6);

export const headlineSize = (headline: string): number => {
  const length = headline.length;
  if (length <= 8) return 62;
  if (length <= 14) return 50;
  if (length <= 24) return 38;
  if (length <= 36) return 29;
  return 24;
};

export const barcodeBars = (
  headline: string,
  subline: string,
  copiesLabel: string,
): readonly { readonly width: number; readonly height: number }[] => {
  const source = \`\${headline}:\${subline}:\${copiesLabel}\`;
  let hash = 11;
  return Array.from({ length: 30 }, (_, index) => {
    const code = source.charCodeAt(index % source.length);
    hash = (hash * 31 + code + index * 7) % 9973;
    return { width: 1 + (hash % 3), height: 9 + (hash % 23) };
  });
};
`;export{e as default};