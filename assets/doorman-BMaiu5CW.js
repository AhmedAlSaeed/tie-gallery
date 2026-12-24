var e=`export const SIGN = ['HONEST JOHN’S', 'MUSIC REPAIR'] as const;
export const WORDS = ['TONIC', 'JUICE', 'OSCAR', 'STAIR', 'HOUSE'] as const;
export const LETTERS = 5;
export const CHAIRS = 3;
const THINKS = 900;
const TRAIN = 3200;

export interface Bulb {
  readonly letter: string;
  readonly lit: boolean;
}

export function bulbsFor(word: string): readonly (readonly Bulb[])[] {
  let next = 0;
  return SIGN.map((row) =>
    [...row].map((letter) => {
      const lit = letter === word[next];
      if (lit) next += 1;
      return { letter, lit };
    }),
  );
}

export const wordOf = (night: number): string => WORDS[night % WORDS.length] ?? WORDS[0];

let word = wordOf(0);
let asked = 0;
let quietAt = 0;
const listeners = new Set<(passing: boolean) => void>();
const tell = (passing: boolean): void => {
  for (const listener of listeners) listener(passing);
};

export const fallNight = (night: number): void => {
  word = wordOf(night);
  asked = 0;
  quietAt = 0;
  tell(false);
};

export const onTrain = (listener: (passing: boolean) => void): (() => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const rollTrain = (): void => {
  quietAt = Date.now() + TRAIN;
  tell(true);
  setTimeout(() => {
    if (Date.now() >= quietAt - 20) tell(false);
  }, TRAIN);
};

const pause = (signal: AbortSignal): Promise<void> =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, THINKS);
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });

const same = (said: string): boolean => said.toUpperCase() === word;

export async function askWord(said: string, signal: AbortSignal): Promise<string | undefined> {
  asked += 1;
  if (asked === 1) rollTrain();
  await pause(signal);
  if (Date.now() < quietAt) throw new Error('The train is louder than you.');
  return same(said) ? undefined : \`“\${said.toUpperCase()}”? Not tonight.\`;
}

export async function askChairs(
  party: number,
  said: string | undefined,
  signal: AbortSignal,
): Promise<string | undefined> {
  await pause(signal);
  return party > CHAIRS && said !== undefined && same(said)
    ? \`Good word. But I have \${CHAIRS} chairs, not \${party}.\`
    : undefined;
}
`;export{e as default};