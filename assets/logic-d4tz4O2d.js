var e=`export const codeOf = (taxon: string, collector: string): string => {
  let hash = 17;
  for (const character of \`\${taxon}:\${collector}\`) {
    hash = (hash * 33 + character.charCodeAt(0)) % 9973;
  }
  return \`HB-\${String(hash).padStart(4, '0')}\`;
};
`;export{e as default};