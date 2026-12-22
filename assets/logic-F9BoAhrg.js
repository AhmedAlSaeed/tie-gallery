var e=`import type { Ink, Paper, SizeOption } from './data';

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