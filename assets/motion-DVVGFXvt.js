var e=`export const prefersStill = (): boolean =>
  typeof matchMedia !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches;

interface SpringOptions {
  readonly stiffness?: number;
  readonly damping?: number;
}

export interface Springs<K extends string> {
  aim(next: Partial<Record<K, number>>): void;
  kick(push: Partial<Record<K, number>>): void;
  stop(): void;
}

export function springs<K extends string>(
  start: Record<K, number>,
  apply: (now: Readonly<Record<K, number>>) => void,
  { stiffness = 170, damping = 15 }: SpringOptions = {},
): Springs<K> {
  const now = { ...start };
  const goal = { ...start };
  const speed = { ...start };
  const names: K[] = [];
  for (const name in start) {
    names.push(name);
    speed[name] = 0;
  }
  let frame = 0;
  let last = 0;
  const tick = (time: number): void => {
    const total = Math.min(0.048, last === 0 ? 0.016 : (time - last) / 1000);
    last = time;
    let moving = false;
    for (let left = total; left > 0; left -= 0.008) {
      const dt = Math.min(0.008, left);
      for (const name of names) {
        speed[name] += ((goal[name] - now[name]) * stiffness - speed[name] * damping) * dt;
        now[name] += speed[name] * dt;
      }
    }
    for (const name of names) {
      if (Math.abs(goal[name] - now[name]) > 0.002 || Math.abs(speed[name]) > 0.01) moving = true;
      else now[name] = goal[name];
    }
    apply(now);
    frame = moving ? requestAnimationFrame(tick) : 0;
    if (!moving) last = 0;
  };
  const wake = (): void => {
    if (frame === 0) frame = requestAnimationFrame(tick);
  };
  const assign = (target: Record<K, number>, next: Partial<Record<K, number>>, add: boolean) => {
    for (const name of names) {
      const value = next[name];
      if (value !== undefined) target[name] = add ? target[name] + value : value;
    }
  };
  return {
    aim: (next) => {
      assign(goal, next, false);
      if (!prefersStill()) return wake();
      assign(now, next, false);
      apply(now);
    },
    kick: (push) => {
      if (prefersStill()) return;
      assign(speed, push, true);
      wake();
    },
    stop: () => cancelAnimationFrame(frame),
  };
}

export function restOffscreen(root: HTMLElement): () => void {
  let seen = true;
  const settle = (): void => {
    root.dataset['resting'] = String(document.hidden || !seen);
  };
  const watcher =
    typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(([entry]) => {
          seen = entry?.isIntersecting ?? true;
          settle();
        })
      : undefined;
  watcher?.observe(root);
  document.addEventListener('visibilitychange', settle);
  settle();
  return () => {
    watcher?.disconnect();
    document.removeEventListener('visibilitychange', settle);
  };
}
`;export{e as default};