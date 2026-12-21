var e=`import { glyphs, gridLines, type Band } from './data';

export const glyphEcho = (text: string): string =>
  Array.from(text)
    .map((character, index) => glyphs[(character.charCodeAt(0) + index * 3) % glyphs.length])
    .join('');

export const wavePath = (text: string, mode: string, cycles: number, strength: number): string => {
  const source = text.length > 0 ? text : 'awaiting signal';
  const width = 900;
  const height = 230;
  const mid = height / 2;
  const samples = 200;
  const amplitude = 26 + (strength / 100) * 54;
  let path = '';
  for (let index = 0; index <= samples; index += 1) {
    const t = index / samples;
    const x = 36 + t * (width - 72);
    const phase = t * Math.PI * 2 * cycles;
    const code = source.charCodeAt(Math.floor(t * source.length * 5) % source.length);
    const data = (code % 19) / 19 - 0.5;
    const envelope = 0.42 + 0.58 * Math.abs(Math.sin(t * source.length * 1.15 + (code % 7)));
    let carrier: number;
    if (mode === 'am') {
      carrier = Math.sin(phase) * envelope;
    } else if (mode === 'fm') {
      carrier = Math.sin(phase + Math.sin(t * source.length * 1.7) * 2.8);
    } else {
      const gate = Math.sin(t * source.length * 2.4) > -0.15 ? 1 : 0.28;
      carrier = Math.tanh(Math.sin(phase) * 4.4) * gate;
    }
    const sample = data * 0.46;
    const value = Math.max(-1, Math.min(1, carrier * 0.76 + sample * 0.38));
    const y = (mid - value * amplitude).toFixed(1);
    path += \`\${index === 0 ? 'M' : 'L'} \${x.toFixed(1)} \${y}\`;
    if (index < samples) path += ' ';
  }
  return path;
};

export const receiptCode = (callsign: string, message: string, band: Band): string => {
  let hash = 11;
  for (const character of \`\${callsign}:\${band.id}:\${message}\`) {
    hash = (hash * 37 + character.charCodeAt(0)) % 99991;
  }
  return \`TX-\${band.name.replace(/\\D/g, '')}-\${String(hash).padStart(5, '0')}\`;
};

export const meterLevels = (text: string, strength: number): readonly number[] => {
  const source = text || 'awaiting signal';
  return gridLines.map((index) => {
    const code = source.charCodeAt((index * 3) % source.length);
    const level = 18 + ((code + index * 17) % 55) + (strength / 100) * 22;
    return Math.round(Math.max(8, Math.min(100, level)));
  });
};
`;export{e as default};