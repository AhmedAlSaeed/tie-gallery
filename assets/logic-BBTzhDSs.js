var e=`import { createEffect, createMemo, createSignal, onSettled, untrack } from 'solid-js';
import {
  CE,
  coilPaths,
  EXTENSION_SCALE,
  MAX_MASS_TOP,
  MIN_MASS_TOP,
  num,
  SCALE,
  SCALE_ZERO,
  SPRING_EYE,
  SPRING_MAX,
  SPRING_MIN,
  SPRING_TOP,
  type SpringCurve,
} from './art';
import { G } from './data';

export const formatAnswer = (value: number): string =>
  Number.isFinite(value) ? String(Number(value.toFixed(3))) : '—';

const clamp = (value: number, low: number, high: number): number =>
  Math.min(high, Math.max(low, value));

export const createBench = () => {
  const [mass, setMass] = createSignal(0.5);
  const [stiffness, setStiffness] = createSignal(40);
  const [damping, setDamping] = createSignal(0);
  const [paused, setPaused] = createSignal(false);
  const [reduced, setReduced] = createSignal(false);
  const [displacement, setDisplacement] = createSignal(8);
  const [velocity, setVelocity] = createSignal(0);

  const force = (): number => mass() * G;
  const extensionMeters = (): number => force() / stiffness();
  const extensionCm = (): number => extensionMeters() * 100;
  const extensionUnits = (): number => extensionMeters() * EXTENSION_SCALE;
  const period = (): number =>
    2 * Math.PI * Math.sqrt(mass() / (stiffness() * (1 - damping() ** 2)));
  const equilibriumTop = (): number => SCALE_ZERO - extensionUnits();
  const massTop = (): number =>
    clamp(equilibriumTop() + displacement(), MIN_MASS_TOP, MAX_MASS_TOP);
  const massTransform = (): string => \`translate(0 \${num(-massTop() * CE * SCALE)})\`;
  const spring = createMemo<SpringCurve>(() => {
    const bottom = clamp(massTop() + SPRING_EYE, SPRING_TOP - SPRING_MAX, SPRING_TOP - SPRING_MIN);
    return coilPaths(SPRING_TOP, bottom);
  });

  let lastEquilibrium = untrack(equilibriumTop);
  createEffect(
    () => ({ next: equilibriumTop(), isReduced: reduced() }),
    ({ next, isReduced }) => {
      if (isReduced) {
        lastEquilibrium = next;
        setDisplacement(0);
        setVelocity(0);
        return;
      }
      const previous = lastEquilibrium;
      lastEquilibrium = next;
      if (next !== previous) {
        setDisplacement((current) => current + previous - next);
      }
    },
  );

  let rig: SVGSVGElement | undefined;
  const rigRef = (element: SVGSVGElement): void => {
    rig = element;
  };

  onSettled(() => {
    const media =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : undefined;
    const applyMedia = (): void => {
      if (media?.matches === true) {
        setReduced(true);
        setDisplacement(0);
        setVelocity(0);
      } else if (media !== undefined) {
        setReduced(false);
      }
    };
    applyMedia();
    media?.addEventListener('change', applyMedia);

    let raf = 0;
    let last = 0;
    const step = (dt: number): void => {
      const omega = Math.sqrt(stiffness() / mass());
      const zeta = damping();
      const damped = omega * Math.sqrt(1 - zeta * zeta);
      const decay = Math.exp(-zeta * omega * dt);
      const cos = Math.cos(damped * dt);
      const sin = Math.sin(damped * dt);
      const y0 = displacement();
      const v0 = velocity();
      let y = decay * (y0 * cos + ((v0 + zeta * omega * y0) / damped) * sin);
      let v = decay * (v0 * cos - ((zeta * omega * v0 + omega * omega * y0) / damped) * sin);
      const eq = equilibriumTop();
      let nextZ = eq + y;
      if (nextZ < MIN_MASS_TOP) {
        nextZ = MIN_MASS_TOP;
        y = nextZ - eq;
        v = 0;
      } else if (nextZ > MAX_MASS_TOP) {
        nextZ = MAX_MASS_TOP;
        y = nextZ - eq;
        v = 0;
      }
      setDisplacement(y);
      setVelocity(v);
    };
    const tick = (now: number): void => {
      if (last === 0) last = now;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!reduced() && !paused() && dt > 0) step(dt);
      raf = requestAnimationFrame(tick);
    };
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? undefined
        : new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(raf);
            last = 0;
            if (entry?.isIntersecting) raf = requestAnimationFrame(tick);
          });
    if (observer && rig) observer.observe(rig);
    else raf = requestAnimationFrame(tick);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(raf);
      media?.removeEventListener('change', applyMedia);
    };
  });

  return {
    mass,
    setMass,
    stiffness,
    setStiffness,
    damping,
    setDamping,
    paused,
    setPaused,
    reduced,
    force,
    extensionCm,
    period,
    massTransform,
    spring,
    rigRef,
  };
};

export type Bench = ReturnType<typeof createBench>;
`;export{e as default};