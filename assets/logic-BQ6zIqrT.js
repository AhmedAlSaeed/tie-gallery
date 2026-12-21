var e=`export const normalizeCode = (value: unknown): string =>
  String(value ?? '')
    .trim()
    .toUpperCase()
    .replace(/[\\s-]+/g, '');

const hashOf = (text: string, salt: number): number => {
  let hash = salt;
  for (const character of text) {
    hash = (hash * 37 + character.charCodeAt(0)) % 100003;
  }
  return hash;
};

export const pointFor = (
  code: string,
  salt: number,
): { readonly x: number; readonly y: number } => {
  const hash = hashOf(code || 'STANDBY', salt);
  const angle = ((hash % 360) / 180) * Math.PI;
  const radius = 60 + (hash % 96);
  return {
    x: 240 + Math.cos(angle) * radius,
    y: 200 + Math.sin(angle) * radius * 0.78,
  };
};

export const clearanceCode = (callsign: string, departure: string, arrival: string): string => {
  const hash = hashOf(\`\${callsign}:\${departure}:\${arrival}\`, 29) % 9000;
  return \`CLR-\${departure}-\${String(hash + 1000).padStart(4, '0')}\`;
};

export const routeBetween = (
  departure: string,
  arrival: string,
): {
  readonly from: { readonly x: number; readonly y: number };
  readonly to: { readonly x: number; readonly y: number };
  readonly path: string;
} => {
  const from = pointFor(departure, 13);
  const to = pointFor(arrival, 53);
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const cx = midX - dy * 0.23;
  const cy = midY + dx * 0.23;
  return {
    from,
    to,
    path: \`M \${from.x.toFixed(1)} \${from.y.toFixed(1)} Q \${cx.toFixed(1)} \${cy.toFixed(1)} \${to.x.toFixed(1)} \${to.y.toFixed(1)}\`,
  };
};
`;export{e as default};