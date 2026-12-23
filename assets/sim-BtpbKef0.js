var e=`import { CROSS, FOOT, SPAN_SCALE, TAIL_SCALE } from './logic';
import type { Plan } from './schema';

export const prefersStill = (): boolean =>
  typeof matchMedia !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches;

export type Slot =
  'kite' | 'string' | 'ribbon' | 'ribbonShade' | 'thread' | 'tip' | 'twin' | 'end' | 'clouds';

interface Dot {
  x: number;
  y: number;
  px: number;
  py: number;
}

export interface Sky {
  readonly attach: (slot: Slot, element: Element) => void;
  readonly bow: (index: number, element: Element) => void;
  readonly plan: (next: Omit<Plan, 'cloth'>, steady: boolean) => void;
  readonly resize: (width: number, height: number) => void;
  readonly hold: (point: { x: number; y: number } | undefined) => void;
  readonly pinEnd: (point: { x: number; y: number } | undefined) => void;
  readonly spanAt: (x: number, y: number) => number;
  readonly tailAt: (x: number, y: number) => number;
  readonly loop: () => void;
  readonly rest: (resting: boolean) => void;
  readonly stop: () => void;
}

const LINKS = 22;
export const BOWS = 6;
const LOOP_TIME = 3.4;

export function createSky(): Sky {
  const parts = new Map<Slot, Element>();
  const bows: Element[] = [];
  const dots: Dot[] = Array.from({ length: LINKS }, () => ({ x: 0, y: 0, px: 0, py: 0 }));
  let width = 986;
  let height = 660;
  let plan = { span: 90, tail: 5, wind: 4 };
  let steady = true;
  let grip: { x: number; y: number } | undefined;
  let pin: { x: number; y: number } | undefined;
  let frame = 0;
  let last = 0;
  let clock = 3;
  let drift = 0;
  let looping = -1;
  let threadAge = 0;
  let trace: string[] = [];
  let resting = false;
  let seeded = false;
  let span = plan.span;
  let tail = plan.tail;
  let origin = { x: 0, y: 0 };
  const body = { x: 0, y: 0, vx: 0, vy: 0, turn: -8, vturn: 0 };

  const narrow = (): boolean => width < 640;
  const scale = (): number => (narrow() ? Math.max(0.6, width / 540) : Math.min(1.15, width / 986));
  const home = () =>
    narrow() ? { x: width * 0.42, y: height * 0.34 } : { x: width * 0.6, y: height * 0.29 };
  const hand = () =>
    narrow() ? { x: 88, y: height * 0.601 } : { x: width * 0.147, y: height * 0.708 };
  const local = (x: number, y: number): { x: number; y: number } => {
    const angle = (body.turn * Math.PI) / 180;
    const s = scale();
    return {
      x: body.x + (x * Math.cos(angle) - y * Math.sin(angle)) * s,
      y: body.y + (x * Math.sin(angle) + y * Math.cos(angle)) * s,
    };
  };
  const link = (): number => (tail * TAIL_SCALE * scale() + 26) / (LINKS - 1);

  const seed = (): void => {
    const at = home();
    body.x = at.x;
    body.y = at.y;
    const root = local(0, FOOT);
    const lean = 0.25 + plan.wind * 0.12;
    let x = root.x;
    let y = root.y;
    for (const [index, dot] of dots.entries()) {
      dot.x = dot.px = x;
      dot.y = dot.py = y;
      const wave = Math.sin(index * 0.62) * 0.62;
      const angle = Math.PI / 2 - lean + wave;
      x += Math.cos(angle) * link();
      y += Math.sin(angle) * link();
    }
    seeded = true;
  };

  const ribbonPath = (): string => {
    const first = dots[0];
    if (first === undefined) return '';
    let d = \`M\${first.x.toFixed(1)} \${first.y.toFixed(1)}\`;
    for (let i = 1; i < dots.length - 1; i += 1) {
      const dot = dots[i];
      const next = dots[i + 1];
      if (dot === undefined || next === undefined) continue;
      d += \`Q\${dot.x.toFixed(1)} \${dot.y.toFixed(1)} \${((dot.x + next.x) / 2).toFixed(1)} \${((dot.y + next.y) / 2).toFixed(1)}\`;
    }
    const end = dots[dots.length - 1];
    return end === undefined ? d : \`\${d}L\${end.x.toFixed(1)} \${end.y.toFixed(1)}\`;
  };

  const move = (slot: Slot, x: number, y: number): void => {
    const element = parts.get(slot);
    if (element instanceof HTMLElement)
      element.style.transform = \`translate(\${x.toFixed(1)}px, \${y.toFixed(1)}px)\`;
  };

  const paint = (): void => {
    const s = scale();
    parts
      .get('kite')
      ?.setAttribute(
        'transform',
        \`translate(\${body.x.toFixed(1)} \${body.y.toFixed(1)}) rotate(\${body.turn.toFixed(2)}) scale(\${s.toFixed(3)})\`,
      );
    const from = hand();
    const to = local(0, CROSS + 26);
    const sag = 26 + (9 - plan.wind) * 9;
    parts
      .get('string')
      ?.setAttribute(
        'd',
        \`M\${from.x.toFixed(1)} \${from.y.toFixed(1)}Q\${((from.x + to.x) / 2).toFixed(1)} \${((from.y + to.y) / 2 + sag).toFixed(1)} \${to.x.toFixed(1)} \${to.y.toFixed(1)}\`,
      );
    const d = ribbonPath();
    parts.get('ribbon')?.setAttribute('d', d);
    parts.get('ribbonShade')?.setAttribute('d', d);
    const half = (span * SPAN_SCALE) / 2;
    const right = local(half, CROSS);
    const left = local(-half, CROSS);
    move('tip', right.x, right.y);
    move('twin', left.x, left.y);
    const end = dots[dots.length - 1];
    if (end !== undefined) move('end', end.x, end.y);
    for (const [index, element] of bows.entries()) {
      const at = Math.round(((index + 1) / (BOWS + 0.6)) * (LINKS - 1));
      const dot = dots[at];
      const next = dots[Math.min(LINKS - 1, at + 1)];
      if (dot === undefined || next === undefined) continue;
      const angle = (Math.atan2(next.y - dot.y, next.x - dot.x) * 180) / Math.PI + 90;
      element.setAttribute(
        'transform',
        \`translate(\${dot.x.toFixed(1)} \${dot.y.toFixed(1)}) rotate(\${angle.toFixed(1)}) scale(\${s.toFixed(2)})\`,
      );
    }
    const clouds = parts.get('clouds');
    if (clouds instanceof HTMLElement)
      clouds.style.transform = \`translateX(\${(-(drift % 100)).toFixed(3)}%)\`;
  };

  const loopAt = (t: number, base: { x: number; y: number }): { x: number; y: number } => {
    const ease = t * t * t * (t * (t * 6 - 15) + 10);
    const around = ease * Math.PI * 4;
    const reach = Math.min(width * 0.115, height * 0.17);
    const blend = Math.min(1, t * 7);
    const from = {
      x: origin.x + (base.x - origin.x) * blend,
      y: origin.y + (base.y - origin.y) * blend,
    };
    return {
      x: from.x - Math.sin(ease * Math.PI * 2) * reach * 1.75 - Math.sin(around) * reach,
      y: from.y - 20 * Math.sin(ease * Math.PI) + (1 - Math.cos(around)) * reach,
    };
  };

  const step = (dt: number): void => {
    const s = scale();
    const gust = Math.sin(clock * 0.9) * 0.6 + Math.sin(clock * 2.3 + 1) * 0.4;
    const base = home();
    let goalX = base.x + (Math.sin(clock * 0.55) * 9 + gust * 4) * (0.4 + plan.wind * 0.16);
    let goalY =
      base.y + (4 - plan.wind) * 5 * s + Math.sin(clock * 0.83 + 2) * (5 + plan.wind * 1.4);
    let goalTurn = -6 + plan.wind * 1.3 + gust * (1 + plan.wind * 0.35);
    let stiffness = 26;
    let damping = 6.2;
    if (!steady) goalTurn += Math.sin(clock * 5.2) * 30;
    if (looping >= 0) {
      const t = Math.min(1, looping / LOOP_TIME);
      const here = loopAt(t, base);
      const ahead = loopAt(Math.min(1, t + 0.004), base);
      const heading = (Math.atan2(ahead.y - here.y, ahead.x - here.x) * 180) / Math.PI + 90;
      const turn = heading + 360 * Math.round((body.turn - heading) / 360);
      const follow = Math.min(1, t * 6, (1 - t) * 6);
      const calm = goalTurn + 360 * Math.round((body.turn - goalTurn) / 360);
      body.turn += (turn * follow + calm * (1 - follow) - body.turn) * Math.min(1, dt * 16);
      body.vx = (here.x - body.x) / dt;
      body.vy = (here.y - body.y) / dt;
      body.x = here.x;
      body.y = here.y;
      body.vturn = 0;
      looping += dt;
      if (looping >= LOOP_TIME) {
        looping = -1;
        body.turn -= 360 * Math.round(body.turn / 360);
        body.vx = body.vy = 0;
        threadAge = 0.001;
      }
    } else {
      if (grip !== undefined) {
        goalX = grip.x;
        goalY = grip.y;
        stiffness = 150;
        damping = 15;
        goalTurn += Math.max(-40, Math.min(40, body.vx * 0.05));
      }
      body.vx += ((goalX - body.x) * stiffness - body.vx * damping) * dt;
      body.vy += ((goalY - body.y) * stiffness - body.vy * damping) * dt;
      body.x += body.vx * dt;
      body.y += body.vy * dt;
      body.vturn += ((goalTurn - body.turn) * 60 - body.vturn * 9) * dt;
      body.turn += body.vturn * dt;
    }

    const reach = link();
    const push = 40 + plan.wind * 95;
    const root = local(0, FOOT);
    for (const [index, dot] of dots.entries()) {
      if (index === 0) {
        dot.x = dot.px = root.x;
        dot.y = dot.py = root.y;
        continue;
      }
      const vx = (dot.x - dot.px) * 0.972;
      const vy = (dot.y - dot.py) * 0.972;
      dot.px = dot.x;
      dot.py = dot.y;
      const ripple = Math.sin(clock * (2.4 + plan.wind * 0.35) - index * 0.62);
      dot.x += vx + (push * (0.75 + gust * 0.25) + ripple * 50) * dt * dt;
      dot.y += vy + (330 + ripple * push * 0.9) * dt * dt;
    }
    for (let round = 0; round < 7; round += 1) {
      const end = dots[LINKS - 1];
      if (pin !== undefined && end !== undefined) {
        end.x = pin.x;
        end.y = pin.y;
      }
      for (let i = 1; i < LINKS; i += 1) {
        const a = dots[i - 1];
        const b = dots[i];
        if (a === undefined || b === undefined) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const far = Math.hypot(dx, dy) || 1;
        const fix = (far - reach) / far;
        if (i === 1) {
          b.x -= dx * fix;
          b.y -= dy * fix;
        } else {
          a.x += dx * fix * 0.5;
          a.y += dy * fix * 0.5;
          b.x -= dx * fix * 0.5;
          b.y -= dy * fix * 0.5;
        }
      }
    }
  };

  const drawThread = (): void => {
    const thread = parts.get('thread');
    if (!(thread instanceof SVGElement)) return;
    if (looping >= 0) {
      const at = { x: body.x, y: body.y };
      trace.push(\`\${trace.length === 0 ? 'M' : 'L'}\${at.x.toFixed(1)} \${at.y.toFixed(1)}\`);
      thread.setAttribute('d', trace.join(''));
      thread.style.opacity = '1';
    } else if (threadAge > 0) {
      thread.style.opacity = String(Math.max(0, Math.min(1, 1.6 - threadAge / 2.4)));
      if (threadAge > 4) {
        threadAge = 0;
        trace = [];
        thread.setAttribute('d', '');
      }
    }
  };

  const tick = (time: number): void => {
    const total = Math.min(0.05, last === 0 ? 0.016 : (time - last) / 1000);
    last = time;
    span = plan.span;
    tail += (plan.tail - tail) * Math.min(1, total * 14);
    for (let left = total; left > 0.0005; left -= 1 / 120) {
      const dt = Math.min(1 / 120, left);
      clock += dt;
      step(dt);
    }
    if (threadAge > 0) threadAge += total;
    drift += total * plan.wind * 0.32;
    drawThread();
    paint();
    frame = resting ? 0 : requestAnimationFrame(tick);
  };

  const wake = (): void => {
    if (!seeded) seed();
    if (prefersStill()) {
      span = plan.span;
      tail = plan.tail;
      seed();
      body.turn = steady ? -6 + plan.wind * 1.3 : 24;
      seed();
      paint();
      return;
    }
    if (frame === 0 && !resting) {
      last = 0;
      frame = requestAnimationFrame(tick);
    }
  };

  return {
    attach: (slot, element) => {
      parts.set(slot, element);
      if (seeded) paint();
      wake();
    },
    bow: (index, element) => {
      bows[index] = element;
    },
    plan: (next, isSteady) => {
      plan = next;
      steady = isSteady;
      wake();
    },
    resize: (nextWidth, nextHeight) => {
      if (nextWidth === 0 || (nextWidth === width && nextHeight === height)) return;
      width = nextWidth;
      height = nextHeight;
      seed();
      wake();
      paint();
    },
    hold: (point) => {
      grip = point;
    },
    pinEnd: (point) => {
      pin = point;
    },
    spanAt: (x, y) => {
      const angle = (-body.turn * Math.PI) / 180;
      const dx = x - body.x;
      const dy = y - body.y;
      return (Math.abs(dx * Math.cos(angle) - dy * Math.sin(angle)) * 2) / scale() / SPAN_SCALE;
    },
    tailAt: (x, y) => {
      const root = local(0, FOOT);
      return (Math.hypot(x - root.x, y - root.y) / scale() - 20) / TAIL_SCALE;
    },
    loop: () => {
      if (prefersStill() || resting) return;
      trace = [];
      threadAge = 0;
      origin = { x: body.x, y: body.y };
      looping = 0;
    },
    rest: (next) => {
      resting = next;
      if (resting) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else wake();
    },
    stop: () => {
      resting = true;
      cancelAnimationFrame(frame);
    },
  };
}
`;export{e as default};