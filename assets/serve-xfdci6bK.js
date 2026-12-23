var e=`export const SERVE_TIME = 1000;

const calm = (): boolean =>
  typeof matchMedia !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches;

export function serveFrom(pan: Element | undefined, seats: readonly Element[]): () => void {
  if (pan === undefined || calm()) return () => {};
  const from = pan.getBoundingClientRect();
  const flights = seats.flatMap((seat, index) => {
    const food = seat.querySelector('.ah-food');
    if (food === null || typeof food.animate !== 'function') return [];
    const to = seat.getBoundingClientRect();
    const unit = 124 / to.width;
    const x = (from.left + from.width * 0.41 - (to.left + to.width / 2)) * unit;
    const y = (from.top + from.height / 2 - (to.top + to.height / 2)) * unit;
    const arch = Math.min(y, 0) - 40;
    return [
      food.animate(
        [
          { transform: \`translate(\${x}px, \${y}px) scale(0.5) rotate(-160deg)\`, opacity: 0 },
          {
            transform: \`translate(\${x * 0.86}px, \${y * 0.9 - 24}px) scale(1.5) rotate(-120deg)\`,
            opacity: 1,
            offset: 0.2,
          },
          {
            transform: \`translate(\${x * 0.36}px, \${arch * 0.62}px) scale(1.75) rotate(-46deg)\`,
            opacity: 1,
            offset: 0.6,
          },
          { transform: 'translate(0, 0) scale(0.9) rotate(4deg)', opacity: 1, offset: 0.88 },
          { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
        ],
        { duration: SERVE_TIME, delay: index * 130, easing: 'ease-in-out', fill: 'backwards' },
      ),
    ];
  });
  return () => {
    for (const flight of flights) flight.cancel();
  };
}
`;export{e as default};