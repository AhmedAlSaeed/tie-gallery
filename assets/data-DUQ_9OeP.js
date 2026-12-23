var e=`export interface Negative {
  readonly id: string;
  readonly name: string;
  readonly art: string;
}

const frame = (body: string): string =>
  \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150" preserveAspectRatio="xMidYMid slice">\${body}</svg>\`;

export const negatives: readonly Negative[] = [
  {
    id: 'lighthouse',
    name: 'Lighthouse',
    art: frame(
      '<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1b1b"/><stop offset="1" stop-color="#8a8a8a"/></linearGradient></defs><rect width="120" height="150" fill="url(#a)"/><path d="M62 38L140 12V64Z" fill="#fff" opacity=".55"/><path d="M62 38L-20 20V56Z" fill="#fff" opacity=".28"/><circle cx="24" cy="24" r="1.4" fill="#fff"/><circle cx="96" cy="78" r="1" fill="#fff"/><circle cx="14" cy="64" r="1" fill="#fff"/><path d="M0 112Q30 104 60 112T120 110V150H0Z" fill="#2c2c2c"/><path d="M0 124Q30 116 60 124T120 122V150H0Z" fill="#111"/><path d="M30 118L44 106H82L94 118Z" fill="#050505"/><path d="M53 108L56 46H68L71 108Z" fill="#f4f4f4"/><path d="M54.500 78H69.500L70 90H54Z M56 50H68L68.500 60H55.500Z" fill="#161616"/><rect x="53" y="34" width="18" height="12" fill="#fff"/><path d="M51 34H73L62 24Z" fill="#0a0a0a"/><rect x="50" y="45" width="24" height="3" fill="#0a0a0a"/>',
    ),
  },
  {
    id: 'pines',
    name: 'Pine ridge',
    art: frame(
      '<defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c9c9c"/><stop offset="1" stop-color="#ededed"/></linearGradient></defs><rect width="120" height="150" fill="url(#b)"/><circle cx="84" cy="40" r="17" fill="#fff"/><path d="M0 96L26 62L44 84L66 52L92 86L104 72L120 90V150H0Z" fill="#a3a3a3"/><path d="M0 112L20 92L40 108L62 86L86 110L120 94V150H0Z" fill="#6a6a6a"/><path d="M18 150V118L10 126L16 112L9 118L18 98L27 118L20 112L26 126L18 118Z M50 150V112L40 122L47 106L39 113L50 88L61 113L53 106L60 122L50 112Z M92 150V116L83 125L89 110L82 116L92 94L102 116L95 110L101 125L92 116Z" fill="#101010"/><rect y="138" width="120" height="12" fill="#0b0b0b"/>',
    ),
  },
  {
    id: 'teapot',
    name: 'Tea at four',
    art: frame(
      '<rect width="120" height="150" fill="#d9d9d9"/><rect y="104" width="120" height="46" fill="#3b3b3b"/><path d="M0 104H120V110H0Z" fill="#1c1c1c"/><rect x="72" y="0" width="48" height="104" fill="#f6f6f6"/><path d="M72 0H76V104H72ZM94 0H97V104H94ZM72 50H120V53H72Z" fill="#8d8d8d"/><ellipse cx="50" cy="88" rx="30" ry="24" fill="#111"/><path d="M22 84Q6 78 10 62" stroke="#111" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M78 80Q98 78 92 96Q88 104 76 98" stroke="#111" stroke-width="6" fill="none"/><ellipse cx="50" cy="66" rx="16" ry="5" fill="#2b2b2b"/><circle cx="50" cy="59" r="4" fill="#111"/><path d="M36 80Q42 72 54 72" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M12 52Q6 42 13 34T12 16" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/><ellipse cx="50" cy="113" rx="34" ry="5" fill="#000" opacity=".5"/>',
    ),
  },
  {
    id: 'bicycle',
    name: 'Left by the wall',
    art: frame(
      '<rect width="120" height="150" fill="#bdbdbd"/><path d="M0 0H120V96H0Z" fill="#e4e4e4"/><path d="M0 24H120M0 48H120M0 72H120M20 0V24M70 0V24M44 24V48M98 24V48M14 48V72M64 48V72M40 72V96M92 72V96" stroke="#a9a9a9" stroke-width="2"/><rect y="96" width="120" height="54" fill="#4a4a4a"/><path d="M0 96H120V101H0Z" fill="#232323"/><g fill="none" stroke="#0c0c0c" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="106" r="19"/><circle cx="88" cy="106" r="19"/><path d="M32 106L50 76H80L88 106M50 76L62 106H32M80 76L62 106M46 68H56M80 76L76 62H86"/></g><circle cx="62" cy="106" r="4" fill="#0c0c0c"/><ellipse cx="60" cy="130" rx="48" ry="4" fill="#000" opacity=".4"/>',
    ),
  },
];

export const artOf = (id: string): string | undefined =>
  negatives.find((negative) => negative.id === id)?.art;
`;export{e as default};