var e=`import { choices } from '@tiekit/form/checks';

export type Band = {
  readonly id: string;
  readonly name: string;
  readonly freq: string;
  readonly cycles: number;
};

export type Modulation = {
  readonly id: string;
  readonly name: string;
  readonly hint: string;
};

export type Receipt = {
  readonly code: string;
  readonly callsign: string;
  readonly band: Band;
  readonly modulation: Modulation;
  readonly strength: number;
  readonly message: string;
  readonly echo: string;
};

export const bands: readonly Band[] = [
  { id: 'theta', name: 'Theta-7', freq: '41.2 MHz', cycles: 3.2 },
  { id: 'vela', name: 'Vela-2', freq: '88.6 MHz', cycles: 5.6 },
  { id: 'omni', name: 'Omni-9', freq: '132.4 MHz', cycles: 7.8 },
];

export const modulations: readonly Modulation[] = [
  { id: 'am', name: 'AM', hint: 'Envelope' },
  { id: 'fm', name: 'FM', hint: 'Phase drift' },
  { id: 'pulse', name: 'Pulse', hint: 'Gate' },
];

export const glyphs = '◊⌁⟡✦⊹△▽⟐◈⋔⌇';

export const gridLines = Array.from({ length: 12 }, (_, index) => index);

export const bandChoices = choices(bands, {
  value: (item) => item.id,
  label: (item) => \`\${item.name} · \${item.freq}\`,
});

export const modulationChoices = choices(modulations, {
  value: (item) => item.id,
  label: (item) => item.name,
});
`;export{e as default};