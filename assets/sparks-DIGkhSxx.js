var e=`type Bit = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  readonly size: number;
  readonly color: string;
};
type Coils = {
  readonly left: readonly [number, number];
  readonly right: readonly [number, number];
};

const HUES = ['#fff6c2', '#ffd21f', '#ff7a1a', '#ff3d6e', '#3fd6ff'] as const;

export function createSparks(canvas: HTMLCanvasElement, coils: Coils) {
  const brush = canvas.getContext('2d');
  let bits: Bit[] = [];
  let frame = 0;
  let last = 0;
  let charge = 0;
  let flash = 0;
  const bolt = (c: CanvasRenderingContext2D, heat: number): void => {
    const [ax, ay] = coils.left;
    const [bx, by] = coils.right;
    const steps = 26;
    for (const [width, color] of [
      [9, 'rgba(63,214,255,.28)'],
      [4, 'rgba(150,240,255,.75)'],
      [1.6, '#ffffff'],
    ] as const) {
      c.beginPath();
      c.moveTo(ax, ay);
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const wild = Math.sin(t * Math.PI) * (14 + heat * 5);
        const seed = Math.sin(i * 91.7 + Math.floor(last / 55) * 37.3) * 43758.5;
        c.lineTo(
          ax + (bx - ax) * t,
          ay + (by - ay) * t + ((seed - Math.floor(seed)) * 2 - 1) * wild,
        );
      }
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke();
    }
  };
  const tick = (now: number): void => {
    if (brush === null) return;
    const step = Math.min(0.04, (now - last) / 1000 || 0.016);
    last = now;
    flash = Math.max(0, flash - step);
    brush.clearRect(0, 0, canvas.width, canvas.height);
    brush.globalCompositeOperation = 'lighter';
    if (charge >= 3 || flash > 0) bolt(brush, charge);
    bits = bits.filter((bit) => {
      bit.life -= step;
      bit.vy += 900 * step;
      bit.vx *= 0.985;
      bit.x += bit.vx * step;
      bit.y += bit.vy * step;
      return bit.life > 0;
    });
    for (const bit of bits) {
      brush.globalAlpha = Math.min(1, bit.life * 2);
      brush.strokeStyle = bit.color;
      brush.lineWidth = bit.size;
      brush.beginPath();
      brush.moveTo(bit.x, bit.y);
      brush.lineTo(bit.x - bit.vx * 0.035, bit.y - bit.vy * 0.035);
      brush.stroke();
    }
    brush.globalAlpha = 1;
    frame = 0;
    if (bits.length > 0 || charge >= 3 || flash > 0) wake();
    else brush.clearRect(0, 0, canvas.width, canvas.height);
  };
  const wake = (): void => {
    if (frame === 0 && brush !== null && !document.hidden) frame = requestAnimationFrame(tick);
  };
  document.addEventListener('visibilitychange', wake);
  return {
    charge(streak: number) {
      charge = streak;
      wake();
    },
    burst(x: number, y: number, power: number) {
      flash = 0.22;
      for (let i = 0; i < 46 + power * 14; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.7;
        const speed = 260 + Math.random() * (420 + power * 45);
        bits.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0.5 + Math.random() * 0.8,
          size: 2 + Math.random() * 4,
          color: HUES[Math.floor(Math.random() * HUES.length)] ?? HUES[0],
        });
      }
      wake();
    },
    stop() {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', wake);
    },
  };
}
`;export{e as default};