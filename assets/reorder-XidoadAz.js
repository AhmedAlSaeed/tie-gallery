var e=`import { createSignal, flush, onCleanup } from 'solid-js';

type Drag = {
  readonly from: number;
  readonly to: number;
  readonly shift: number;
  readonly pitch: number;
};

const calm = (): boolean =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export const glide = (items: Iterable<HTMLElement>, change: () => void): void => {
  const before = [...items].map((item) => [item, item.getBoundingClientRect()] as const);
  change();
  flush();
  if (calm()) return;
  for (const [item, old] of before) {
    const now = item.getBoundingClientRect();
    const x = old.x - now.x;
    const y = old.y - now.y;
    if ((x === 0 && y === 0) || now.width === 0 || typeof item.animate !== 'function') continue;
    item.animate(
      { translate: [\`\${x}px \${y}px\`, '0px 0px'] },
      { duration: 420, easing: 'cubic-bezier(0.2, 1.1, 0.4, 1)', composite: 'add' },
    );
  }
};

export function createReorder(options: {
  readonly axis: 'x' | 'y';
  readonly item: string;
  readonly count: () => number;
  readonly move: (from: number, to: number) => void;
}) {
  const [drag, setDrag] = createSignal<Drag>();
  let stop = (): void => undefined;
  let moved = false;
  const at = (event: PointerEvent): number =>
    options.axis === 'x' ? event.clientX : event.clientY;

  const start = (event: PointerEvent & { currentTarget: HTMLElement }, from: number): void => {
    if (event.button !== 0) return;
    const item = event.currentTarget.closest<HTMLElement>(options.item);
    const list = item?.parentElement;
    if (item === null || list === null || list === undefined) return;
    const rows = [...list.querySelectorAll<HTMLElement>(\`:scope > \${options.item}\`)];
    const boxes = rows.map((row) => row.getBoundingClientRect());
    const [first, second] = boxes;
    const pitch =
      first === undefined || second === undefined
        ? 0
        : options.axis === 'x'
          ? second.x - first.x
          : second.y - first.y;
    const origin = at(event);
    moved = false;
    stop();
    const follow = (next: PointerEvent): void => {
      const shift = at(next) - origin;
      if (!moved && Math.abs(shift) < 5) return;
      moved = true;
      const steps = pitch === 0 ? 0 : Math.round(shift / pitch);
      const to = Math.min(options.count() - 1, Math.max(0, from + steps));
      setDrag({ from, to, shift, pitch });
    };
    const drop = (): void => {
      const last = drag();
      stop();
      if (last === undefined) return;
      glide(rows, () => {
        setDrag(undefined);
        if (last.to !== last.from) options.move(last.from, last.to);
      });
    };
    const cancel = (): void => {
      stop();
      setDrag(undefined);
    };
    window.addEventListener('pointermove', follow);
    window.addEventListener('pointerup', drop);
    window.addEventListener('pointercancel', cancel);
    stop = () => {
      window.removeEventListener('pointermove', follow);
      window.removeEventListener('pointerup', drop);
      window.removeEventListener('pointercancel', cancel);
    };
  };
  onCleanup(() => stop());

  return {
    start,
    wasDrag: (): boolean => moved,
    active: (): boolean => drag() !== undefined,
    held: (index: number): boolean => drag()?.from === index,
    target: (): number | undefined => drag()?.to,
    shiftOf: (index: number): number => {
      const now = drag();
      if (now === undefined) return 0;
      if (index === now.from) return now.shift;
      if (index > now.from && index <= now.to) return -now.pitch;
      if (index < now.from && index >= now.to) return now.pitch;
      return 0;
    },
  };
}
`;export{e as default};