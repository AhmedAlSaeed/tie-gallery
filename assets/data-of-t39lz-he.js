var e=`import { assume, isRecord } from '@tiekit/core';

export const dataOf = <T>(option: unknown, fallback: T): T => {
  const data = isRecord(option) ? option['data'] : undefined;
  return data === undefined ? fallback : assume<T>(data);
};
`;export{e as default};