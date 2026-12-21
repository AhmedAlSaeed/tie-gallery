var e=`export const LEVELS = [
  { value: 'FL190', label: 'FL190' },
  { value: 'FL280', label: 'FL280' },
  { value: 'FL350', label: 'FL350' },
  { value: 'FL430', label: 'FL430' },
] as const;

export const SAMPLE = {
  callsign: 'AAL 247',
  departure: 'KSFO',
  arrival: 'KJFK',
  level: 'FL350',
  squawk: '1420',
  remarks: 'Requesting direct routing via J90; ready for handoff to center.',
} as const;

export const FIELD_LABELS: Readonly<Record<string, string>> = {
  callsign: 'Callsign',
  departure: 'Departure',
  arrival: 'Arrival',
  level: 'Flight level',
  squawk: 'Squawk',
  remarks: 'Radio remarks',
};

export const FAULT_CODES: Readonly<Record<string, string>> = {
  callsign: 'COM-01',
  departure: 'NAV-02',
  arrival: 'NAV-03',
  level: 'ALT-04',
  squawk: 'XPND-05',
  remarks: 'RAD-06',
};

export const LEVEL_FEET: Readonly<Record<string, string>> = {
  FL190: '19,000 FT',
  FL280: '28,000 FT',
  FL350: '35,000 FT',
  FL430: '43,000 FT',
};
`;export{e as default};