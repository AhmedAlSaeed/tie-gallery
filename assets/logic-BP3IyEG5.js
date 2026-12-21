var e=`import { shapes, type Patch, type Shape } from './data';

export const synthWave = (
  shapeId: string,
  cutoff: number,
  resonance: number,
  delay: number,
  overdrive: boolean,
): string => {
  const samples = 190;
  const width = 456;
  const mid = 114;
  const cycles = 1.2 + (cutoff / 100) * 2.8;
  const res = resonance / 100;
  const echo = delay / 100;
  const amplitude = 40 + (cutoff / 100) * 20;
  let path = '';
  for (let index = 0; index <= samples; index += 1) {
    const t = index / samples;
    const phase = t * Math.PI * 2 * cycles;
    let base = 0;
    if (shapeId === 'sine') base = Math.sin(phase);
    else if (shapeId === 'square') base = Math.tanh(Math.sin(phase) * 7);
    else if (shapeId === 'saw') base = 2 * ((t * cycles) % 1) - 1;
    else base = 2 * Math.abs(2 * ((t * cycles) % 1) - 1) - 1;
    const harmonic = base + res * 0.42 * Math.sin(phase * 3 + cutoff * 0.06);
    const shaped = overdrive ? Math.tanh(harmonic * 2.3) : harmonic;
    const tail = echo * 0.36 * Math.sin(phase * 0.5 - 2.4);
    const value = Math.max(-1, Math.min(1, shaped * 0.82 + tail));
    const x = 32 + t * width;
    const y = mid - value * amplitude;
    path += \`\${index === 0 ? 'M' : 'L'} \${x.toFixed(1)} \${y.toFixed(1)} \`;
  }
  return path.trim();
};

export const cutoffHz = (cutoff: number): number => Math.round(80 + cutoff * 47);

export const delayMs = (delay: number): number => Math.round(delay * 6.4);

export const shapeById = (id: string): Shape => shapes.find((item) => item.id === id) ?? shapes[0]!;

const patchCode = (name: string, shape: string, cutoff: number, resonance: number): string => {
  let hash = 23;
  for (const character of \`\${name}:\${shape}:\${cutoff}:\${resonance}\`) {
    hash = (hash * 43 + character.charCodeAt(0)) % 99991;
  }
  return \`SYN-\${shape.slice(0, 3).toUpperCase()}-\${String(hash).padStart(5, '0')}\`;
};

export const oscCable = (cutoff: number, resonance: number): string =>
  \`M 220 288 C \${254 + cutoff * 0.1} \${288 - cutoff * 0.52} \${270 + resonance * 0.18} \${288 + resonance * 0.38} 300 288\`;

export const envCable = (cutoff: number, delay: number): string =>
  \`M 220 432 C \${256 + delay * 0.08} \${432 - delay * 0.5} \${264 - cutoff * 0.06} \${340 + cutoff * 0.26} 300 340\`;

export const delayCable = (resonance: number, delay: number): string =>
  \`M 470 288 C \${510 + resonance * 0.08} \${288 + resonance * 0.44} \${360 - delay * 0.1} \${432 - delay * 0.34} 300 432\`;

export const outCable = (cutoff: number, delay: number): string =>
  \`M 470 432 C \${430 + delay * 0.12} \${464 + delay * 0.28} 332 \${476 - cutoff * 0.08} 262 476\`;

export type PatchInput = {
  readonly name: string;
  readonly shape: string;
  readonly cutoff: number;
  readonly resonance: number;
  readonly delay: number;
  readonly overdrive: boolean;
};

export const savePatch = (input: PatchInput): Patch => {
  const shape = shapeById(input.shape);
  const name = input.name.trim();
  return {
    code: patchCode(name, shape.id, input.cutoff, input.resonance),
    name,
    shape: shape.name,
    cutoff: input.cutoff,
    resonance: input.resonance,
    delay: input.delay,
    overdrive: input.overdrive,
  };
};
`;export{e as default};