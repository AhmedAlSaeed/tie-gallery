var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { AnimalArt } from './art';
import { ANIMALS, type AnimalId } from './data';
import type { DragPoint } from './logic';

export interface HabitatHeadProps {
  readonly placed: ReadonlySet<AnimalId>;
  readonly count: number;
  readonly soundOn: boolean;
  readonly onToggleSound: () => void;
}

export function HabitatHead(props: HabitatHeadProps): JSX.Element {
  return (
    <header class="hab-head">
      <div class="hab-heading">
        <span class="hab-eyebrow">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M4 15c5-8 11-8 16-4-2 6-8 9-16 4Z"
              fill="#5f9d6e"
              stroke="#243642"
              stroke-width="1.8"
              stroke-linejoin="round"
            />
            <path
              d="M5 15c4-1 8 0 11 2"
              fill="none"
              stroke="#243642"
              stroke-width="1.8"
              stroke-linecap="round"
            />
          </svg>
          Little Habitats
        </span>
        <h2 id="hab-title" class="hab-title">
          Find My <span>Home!</span>
        </h2>
        <p class="hab-sub">Six animal stickers are looking for their cozy corner of the world.</p>
      </div>
      <div class="hab-controls">
        <div
          class="hab-progress"
          role="progressbar"
          aria-label="Animals home"
          aria-valuenow={props.count}
          aria-valuemin={0}
          aria-valuemax={ANIMALS.length}
        >
          <span class="hab-pips" aria-hidden="true">
            <For each={ANIMALS}>
              {(animal) => (
                <span
                  class={props.placed.has(animal.id) ? 'hab-pip is-filled' : 'hab-pip'}
                  style={{ background: props.placed.has(animal.id) ? animal.color : undefined }}
                />
              )}
            </For>
          </span>
          <span class="hab-progress-text">
            {props.count} of {ANIMALS.length} tucked in
          </span>
        </div>
        <button
          class="hab-sound"
          type="button"
          aria-pressed={props.soundOn ? 'true' : 'false'}
          aria-label={props.soundOn ? 'Turn game sounds off' : 'Turn game sounds on'}
          onClick={props.onToggleSound}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M4 9h4l5-4v14l-5-4H4Z"
              fill="none"
              stroke="#243642"
              stroke-width="2"
              stroke-linejoin="round"
            />
            <Show
              when={props.soundOn}
              fallback={
                <path
                  d="M16 9l5 6M21 9l-5 6"
                  fill="none"
                  stroke="#243642"
                  stroke-width="2"
                  stroke-linecap="round"
                />
              }
            >
              <path
                d="M16 8c2 2 2 6 0 8M19 5c4 4 4 10 0 14"
                fill="none"
                stroke="#243642"
                stroke-width="2"
                stroke-linecap="round"
              />
            </Show>
          </svg>
          <span>{props.soundOn ? 'Sound on' : 'Sound off'}</span>
        </button>
      </div>
    </header>
  );
}

export function HabitatGhost(props: { readonly active: DragPoint }): JSX.Element {
  return (
    <div
      class="hab-ghost"
      style={{ left: \`\${props.active.x}px\`, top: \`\${props.active.y}px\` }}
      aria-hidden="true"
    >
      <span class="hab-ghost-wobble">
        <AnimalArt animal={props.active.animalId} />
      </span>
    </div>
  );
}
`;export{e as default};