var e=`/** @jsxImportSource @solidjs/web */
import { createEffect, createMemo, For, onCleanup, onSettled } from 'solid-js';
import { inject } from '@tiekit/form-solid';
import { defineField, type NodeOf } from '@tiekit/form-solid/define-field';
import { furs } from './data';
import { scatter } from './logic';
import { prefersStill, springs } from './motion';
import { CardBack, CardWindow } from './scene';
import { SPIRIT } from './token';

const sparks = scatter(38);
const sparkTints = ['#ffe07a', '#8ff0d2', '#ff9d8a', '#c9a7ff', '#fffbe0', '#8bd45c'] as const;

export const SpiritCard = defineField((f: NodeOf<object>) => {
  const spirit = inject(SPIRIT);
  const fur = () => furs[spirit().look.coat];
  let stage: HTMLElement | undefined;
  let spin: HTMLElement | undefined;
  let burst: HTMLElement | undefined;
  const tilt = springs(
    { x: 0, y: 0, mx: 62, my: 30 },
    (now) => {
      stage?.style.setProperty('--tilt-x', \`\${now.x.toFixed(2)}deg\`);
      stage?.style.setProperty('--tilt-y', \`\${now.y.toFixed(2)}deg\`);
      stage?.style.setProperty('--mx', \`\${now.mx.toFixed(1)}%\`);
      stage?.style.setProperty('--my', \`\${now.my.toFixed(1)}%\`);
    },
    { stiffness: 90, damping: 14 },
  );
  onCleanup(() => tilt.stop());

  onSettled(() => {
    if (stage === undefined || typeof IntersectionObserver !== 'function') return;
    const watcher = new IntersectionObserver(
      ([entry]) => spirit().seen((entry?.intersectionRatio ?? 1) > 0.35),
      { threshold: [0, 0.35, 0.5] },
    );
    watcher.observe(stage);
    return () => watcher.disconnect();
  });

  const follow = (event: PointerEvent): void => {
    if (stage === undefined || prefersStill() || event.pointerType === 'touch') return;
    const box = stage.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    const py = Math.min(1, Math.max(0, (event.clientY - box.top) / box.height));
    tilt.aim({ x: (0.5 - py) * 13, y: (px - 0.5) * 18, mx: px * 100, my: py * 100 });
  };
  const settle = (): void => tilt.aim({ x: 0, y: 0, mx: 62, my: 30 });

  const celebrate = (): void => {
    if (prefersStill() || typeof spin?.animate !== 'function') return;
    spin.animate(
      [
        { transform: 'rotateY(0deg) translateY(0) scale(1)', easing: 'cubic-bezier(.4,0,.7,.6)' },
        {
          transform: 'rotateY(-24deg) translateY(10px) scale(.96)',
          offset: 0.14,
          easing: 'cubic-bezier(.3,0,.4,1)',
        },
        {
          transform: 'rotateY(384deg) translateY(-20px) scale(1.05)',
          offset: 0.72,
          easing: 'cubic-bezier(.4,0,.3,1)',
        },
        { transform: 'rotateY(360deg) translateY(0) scale(1)' },
      ],
      { duration: 1500 },
    );
    const bits = burst === undefined ? [] : Array.from(burst.children);
    for (const [index, bit] of bits.entries()) {
      const spark = sparks[index];
      if (spark === undefined) continue;
      const angle = (index / bits.length) * Math.PI * 2 + spark.x;
      const reach = 210 + spark.y * 200;
      const x = Math.cos(angle) * reach;
      const y = Math.sin(angle) * reach * 0.8;
      bit.animate(
        [
          { transform: 'translate(0,0) scale(.2) rotate(0deg)', opacity: 0 },
          { opacity: 1, offset: 0.12 },
          {
            transform: \`translate(\${x}px,\${y}px) scale(\${0.8 + spark.r}) rotate(\${spark.a}deg)\`,
            opacity: 1,
            offset: 0.6,
            easing: 'ease-in',
          },
          {
            transform: \`translate(\${x * 1.08}px,\${y + 90}px) scale(.4) rotate(\${spark.a * 2}deg)\`,
            opacity: 0,
          },
        ],
        {
          duration: 1500 + spark.r * 500,
          delay: 240 + spark.x * 160,
          easing: 'cubic-bezier(.1,.8,.3,1)',
        },
      );
    }
  };
  const pressed = createMemo(() => spirit().pressed);
  createEffect(pressed, celebrate, { defer: true });

  return (
    <div
      class="pk-card"
      data-rarity={spirit().plate.rarity}
      style={{ '--fur': fur().base, '--fur-deep': fur().deep, '--fur-light': fur().light }}
      onPointerMove={follow}
      onPointerLeave={settle}
      ref={(element) => {
        stage = element;
      }}
    >
      <div
        class="pk-burst"
        aria-hidden="true"
        ref={(element) => {
          burst = element;
        }}
      >
        <For each={sparks}>
          {(spark, index) => (
            <svg viewBox="-12 -12 24 24">
              <path
                d={
                  spark.r > 1
                    ? 'M0 -11L2.6 -2.6L11 0L2.6 2.6L0 11L-2.6 2.6L-11 0L-2.6 -2.6Z'
                    : 'M-9 8C-10 -4 0 -10 10 -9C10 3 2 10 -9 8Z'
                }
                fill={sparkTints[index() % sparkTints.length]}
              />
            </svg>
          )}
        </For>
      </div>
      <div
        class="pk-spin"
        ref={(element) => {
          spin = element;
        }}
      >
        <div class="pk-tilt">
          <div class="pk-face">
            <div class="pk-paper" aria-hidden="true">
              <CardWindow fur={fur()} />
              <div class="pk-foil" />
              <div class="pk-glint" />
            </div>
            <p class="pk-serial">
              <span>Nº {spirit().plate.number}</span>
              <strong>{spirit().plate.rarity}</strong>
            </p>
            <div class="pk-fields">{f.children}</div>
            <p class="pk-epithet">{spirit().plate.epithet}</p>
            <p class="pk-quote" hidden={spirit().pro}>
              “{spirit().plate.quote}”
            </p>
          </div>
          <CardBack />
        </div>
      </div>
    </div>
  );
});

export const SpiritDials = defineField((f: NodeOf<object>) => (
  <div class="pk-dials">{f.children}</div>
));
`;export{e as default};