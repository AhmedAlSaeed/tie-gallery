var e=`export function validKey(kind: string, answers: string, key: string) {
  const split = (text: string) =>
    text
      .toLowerCase()
      .split(',')
      .map((word) => word.trim());
  const choices = split(answers);
  if (choices.length < 2 || choices.includes('') || new Set(choices).size !== choices.length)
    return false;
  if (kind === 'Order these') return JSON.stringify(choices) === JSON.stringify(split(key));
  if (kind === 'True or false' && choices.sort().join() !== 'false,true') return false;
  return choices.includes(key.trim().toLowerCase());
}
`;export{e as default};