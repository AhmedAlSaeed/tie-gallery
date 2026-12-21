var e=`import { HABITATS } from './data';

export const habitatLabel = (value: string): string =>
  HABITATS.find((item) => item.value === value)?.label ?? 'Unrecorded';

export const codeOf = (taxon: string, collector: string): string => {
  let hash = 17;
  for (const character of \`\${taxon}:\${collector}\`) {
    hash = (hash * 33 + character.charCodeAt(0)) % 9973;
  }
  return \`HB-\${String(hash).padStart(4, '0')}\`;
};
`;export{e as default};