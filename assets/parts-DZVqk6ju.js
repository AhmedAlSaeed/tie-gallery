var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { showOf } from './data';
import { LAYERS, Still } from './scenes';

export function Backdrop(props: { readonly scene: string; readonly under: string }): JSX.Element {
  return (
    <div class="reel-scene" aria-hidden="true">
      <div class="reel-under">
        <Still scene={props.under} shot={5} />
      </div>
      <For each={[props.scene]}>
        {(scene) => (
          <div class="reel-layers">
            <For each={LAYERS}>
              {(layer) => (
                <div class="reel-layer">
                  <svg viewBox="0 0 970 690" preserveAspectRatio="xMidYMin slice">
                    <use href={\`#reel-\${scene}-\${layer}\`} width="970" height="690" />
                  </svg>
                </div>
              )}
            </For>
          </div>
        )}
      </For>
      <i class="reel-shade" />
    </div>
  );
}

export function Ring(props: { readonly seen: number; readonly total: number }): JSX.Element {
  return (
    <span
      class="reel-ring"
      role="img"
      aria-label={\`\${props.seen} of \${props.total} episodes watched\`}
      data-full={props.seen === props.total ? 'true' : 'false'}
    >
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="43" />
        <circle
          class="reel-ring-done"
          cx="50"
          cy="50"
          r="43"
          pathLength="1"
          style={{ 'stroke-dashoffset': String(1 - props.seen / Math.max(1, props.total)) }}
        />
      </svg>
      <b aria-hidden="true">
        {props.seen}
        <small>/{props.total}</small>
      </b>
    </span>
  );
}

export function Credits(props: {
  readonly scene: string;
  readonly next: string | undefined;
  readonly onNext: () => void;
  readonly onClose: () => void;
}): JSX.Element {
  const show = () => showOf(props.scene);
  return (
    <div
      class="reel-credits"
      role="dialog"
      aria-label={\`\${show().title} is finished\`}
      onKeyDown={(event) => {
        if (event.key === 'Escape') props.onClose();
      }}
    >
      <div class="reel-roll">
        <dl>
          <For each={show().crew}>
            {([job, name]) => (
              <div>
                <dt>{job}</dt>
                <dd>{name}</dd>
              </div>
            )}
          </For>
        </dl>
        <p>{show().scene}</p>
      </div>
      <div class="reel-end">
        <strong>That was the last one.</strong>
        <button
          type="button"
          class="reel-go"
          ref={(element) => {
            queueMicrotask(() => element.focus({ preventScroll: true }));
          }}
          onClick={() => props.onNext()}
        >
          {props.next === undefined ? 'Back to the queue' : \`Start \${props.next}\`}
        </button>
        <button type="button" class="reel-quiet" onClick={() => props.onClose()}>
          Stay here
        </button>
      </div>
    </div>
  );
}
`;export{e as default};