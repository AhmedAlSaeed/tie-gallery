var e=`export type GateId = 'AND' | 'OR' | 'XOR';

export type Stage = {
  readonly id: string;
  readonly label: string;
  readonly system: string;
  readonly story: string;
  readonly target: readonly [number, number, number, number];
};

export type Feedback = {
  readonly tone: 'good' | 'bad' | 'warn';
  readonly text: string;
};

export const GATES: readonly {
  readonly id: GateId;
  readonly glyph: string;
  readonly blurb: string;
}[] = [
  { id: 'AND', glyph: '∧', blurb: 'Both inputs must be ON.' },
  { id: 'OR', glyph: '∨', blurb: 'Either input can light it.' },
  { id: 'XOR', glyph: '⊕', blurb: 'Exactly one input, never both.' },
];

export const STAGES: readonly [Stage, ...Stage[]] = [
  {
    id: 'core',
    label: 'Power core',
    system: 'Power Core',
    story:
      'Milo’s battery only charges when exactly one test lead is live. Find the gate that matches the target column.',
    target: [0, 1, 1, 0],
  },
  {
    id: 'optics',
    label: 'Optic array',
    system: 'Optic Array',
    story: 'Both eye sensors must agree before Milo can see. A single live lead is not enough.',
    target: [0, 0, 0, 1],
  },
  {
    id: 'heart',
    label: 'Heart speaker',
    system: 'Heart Speaker',
    story:
      'Milo’s speaker should chirp whenever either lead carries a pulse — even when both are live.',
    target: [0, 1, 1, 1],
  },
];

export const ROWS = [
  { a: false, b: false },
  { a: false, b: true },
  { a: true, b: false },
  { a: true, b: true },
] as const;

export const POWER_LABELS = ['Offline', 'Booting', 'Warming', 'Online'] as const;

export const gateOutput = (gate: GateId, a: boolean, b: boolean): boolean => {
  if (gate === 'AND') return a && b;
  if (gate === 'OR') return a || b;
  return a !== b;
};

export const targetFor = (stageIndex: number, a: boolean, b: boolean): boolean => {
  const stage = STAGES[Math.min(stageIndex, STAGES.length - 1)] ?? STAGES[0]!;
  const index = (a ? 2 : 0) + (b ? 1 : 0);
  return stage.target[index] === 1;
};

export const isGateId = (value: unknown): value is GateId =>
  value === 'AND' || value === 'OR' || value === 'XOR';

export const stageAt = (index: number): Stage =>
  STAGES[Math.min(index, STAGES.length - 1)] ?? STAGES[0];

export const scoreFor = (wrong: number, hints: number): number =>
  Math.max(0, 300 - wrong * 15 - hints * 10);

export const starsFor = (score: number): number => (score >= 270 ? 3 : score >= 190 ? 2 : 1);

export const liveClass = (base: string, on: boolean): string => (on ? \`\${base} is-live\` : base);

export const wrongFeedback = (gate: GateId, stageIndex: number): Feedback => {
  const missing = ROWS.find(
    (row) => gateOutput(gate, row.a, row.b) !== targetFor(stageIndex, row.a, row.b),
  );
  if (missing === undefined) {
    return {
      tone: 'bad',
      text: \`Not quite. \${gate} does not line up with the target column. Try another gate.\`,
    };
  }
  const target = targetFor(stageIndex, missing.a, missing.b);
  const actual = gateOutput(gate, missing.a, missing.b);
  return {
    tone: 'bad',
    text: \`Not quite. When A is \${missing.a ? 'ON' : 'OFF'} and B is \${missing.b ? 'ON' : 'OFF'}, the target is \${target ? 'ON' : 'OFF'}, but \${gate} gives \${actual ? 'ON' : 'OFF'}. Check that row.\`,
  };
};
`;export{e as default};