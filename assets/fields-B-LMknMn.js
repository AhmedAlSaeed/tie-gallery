var e=`/** @jsxImportSource @solidjs/web */
import { For, Show, untrack } from 'solid-js';
import { BOARD, type HabitatGame } from './board';
import { Portal } from '@solidjs/web';
import type { JSX } from '@solidjs/web';
import {
  inject,
  ROW,
  type TieListExtras,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type TieSectionProps,
  type TieWrapperProps,
} from '@tiekit/form-solid';
import { defineField, createFieldFactory, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { AnimalArt, SCENES } from './art';
import {
  animalOf,
  ANIMALS,
  HABITATS,
  type AnimalId,
  type AnimalInfo,
  type HabitatInfo,
} from './data';

export const HabitatStickers = defineField(
  (f: FieldOf<readonly unknown[], KitFieldProps<'list'>> & TieListExtras) => (
    <For each={f.items}>{(item) => item.node}</For>
  ),
);

const habitatFor = (value: string): HabitatInfo => {
  const habitat = HABITATS.find((candidate) => candidate.id === value);
  if (habitat === undefined) throw new TypeError(\`Unknown habitat '\${value}'.\`);
  return habitat;
};

const tokenClass = (game: HabitatGame, animal: AnimalInfo): string => {
  const id = animal.id;
  const classes = ['hab-token'];
  if (game.selected() === id) classes.push('is-selected');
  if (game.dragAnimal() === id) classes.push('is-lifted');
  const bounce = game.wrong();
  if (bounce?.animalId === id) {
    classes.push(bounce.tick % 2 === 0 ? 'is-wrong-a' : 'is-wrong-b');
  }
  return classes.join(' ');
};

function HabitatFrame(props: TieWrapperProps): JSX.Element {
  const game = inject(BOARD)();
  const row = inject(ROW.of<AnimalInfo>());
  const animal = untrack(() => row().data);
  return (
    <FieldWrapper
      f={props.f}
      wrapper={props.wrapper}
      errorSink={props.errorSink}
      class="hab-token-field"
      onPointerDown={(event) => {
        const target = event.target;
        if (!(target instanceof Element) || target.closest('.hab-token') === null) return;
        if (game.placed().has(animal.id)) return;
        game.beginDrag(event, animal.id, props.f);
      }}
      onDragStart={(event) => event.preventDefault()}
    >
      <FieldControl>{props.children}</FieldControl>
      <Show when={!game.placed().has(animal.id)}>
        <FieldLabel
          class={tokenClass(game, animal)}
          render={() => (
            <>
              <span class="hab-sticker">
                <span class="hab-sticker-wobble">
                  <AnimalArt animal={animal.id} />
                </span>
              </span>
              <span class="hab-token-name" aria-hidden="true">
                {animal.name}
              </span>
              <span class="hab-sr-only">
                {animal.name} the {animal.kind}
              </span>
            </>
          )}
        />
      </Show>
      <FieldError
        class={game.hintPath() === animal.id ? 'hab-hint' : 'hab-hint is-stale'}
        render={(view) => (
          <Show when={view.errors[0]}>
            {(message) => (
              <>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M12 3v4M12 17v4M4.5 7.5l2.8 2.8M16.7 13.7l2.8 2.8M3 12h4M17 12h4M7.3 16.5l-2.8 2.8M19.5 7.5l-2.8 2.8"
                    fill="none"
                    stroke="#c56a32"
                    stroke-width="2.2"
                    stroke-linecap="round"
                  />
                </svg>
                <span>{message()}</span>
              </>
            )}
          </Show>
        )}
      />
    </FieldWrapper>
  );
}

const habitatField = createFieldFactory({ wrappers: { field: HabitatFrame } });

export const HabitatSelect = habitatField(
  (f: FieldOf<string, KitFieldProps<'select'>, AnimalInfo>) => {
    const game = inject(BOARD)();
    const animal = untrack(() => f.row.data);
    const id = animal.id;
    const owner = (): boolean =>
      game.selected() === id || (game.selected() === undefined && id === ANIMALS[0]!.id);
    return (
      <>
        <Show when={!game.placed().has(id)}>
          <input
            {...f.control}
            class="hab-radio"
            type="radio"
            name="hab-animal"
            value={id}
            checked={game.selected() === id}
            ref={(element) => {
              if (id === ANIMALS[0]!.id) game.setFirstToken(element);
            }}
            onChange={() => game.select(id)}
            onBlur={() => f.markTouched()}
          />
        </Show>
        <Show when={owner()}>
          <Show when={game.board()}>
            {(board) => (
              <Portal mount={board()}>
                <HabitatZones f={f} animalId={id} game={game} />
              </Portal>
            )}
          </Show>
        </Show>
      </>
    );
  },
);

function HabitatZones(props: {
  readonly f: FieldOf<string, KitFieldProps<'select'>, AnimalInfo>;
  readonly animalId: AnimalId;
  readonly game: HabitatGame;
}): JSX.Element {
  const selectedAnimal = (): AnimalInfo | undefined => {
    const id = props.game.selected();
    return id === undefined ? undefined : animalOf(id);
  };
  const zoneLabel = (habitat: HabitatInfo): string => {
    const selected = selectedAnimal();
    return selected === undefined
      ? \`\${habitat.name} habitat\`
      : \`\${habitat.name} habitat: place \${selected.name} the \${selected.kind} here\`;
  };
  return (
    <For each={props.f.props.options ?? []}>
      {(option, habitatIndex) => {
        const habitat = habitatFor(option.value);
        const slot = (index: number): AnimalInfo | undefined =>
          props.game.slotOf(habitat.id, index);
        return (
          <button
            type="button"
            class={[
              'hab-zone',
              \`hab-zone-\${habitat.id}\`,
              props.game.dragging() ? 'is-dragging' : '',
              props.game.over() === habitat.id ? 'is-over' : '',
            ]
              .filter((name) => name !== '')
              .join(' ')}
            ref={(element) => props.game.setZoneRef(habitat.id, element)}
            aria-label={zoneLabel(habitat)}
            disabled={props.game.complete()}
            onClick={() => props.game.attemptDrop(props.f, props.animalId, habitat.id)}
          >
            {SCENES[habitat.id]()}
            <span class="hab-scene-plate">
              <strong>{habitat.name}</strong>
              <small>{habitat.place}</small>
            </span>
            <span class="hab-drop-tag" aria-hidden="true">
              Drop here
            </span>
            <span class="hab-slots" aria-hidden="true">
              <For each={[0, 1]}>
                {(index) => (
                  <span class={slot(index) === undefined ? 'hab-slot' : 'hab-slot is-filled'}>
                    <Show when={slot(index)} keyed>
                      {(animal) => (
                        <span class={\`hab-nestled \${habitatIndex() === 1 ? 'is-late' : ''}\`}>
                          <span class="hab-pop" />
                          <AnimalArt animal={animal.id} class="hab-placed-art" />
                        </span>
                      )}
                    </Show>
                  </span>
                )}
              </For>
            </span>
          </button>
        );
      }}
    </For>
  );
}

export function HabitatTraySection(props: TieSectionProps): JSX.Element {
  const game = inject(BOARD)();
  return (
    <fieldset class="hab-tray">
      <legend id={props.headingId} class="hab-tray-legend">
        <span>{game.complete() ? 'All tucked in' : props.title}</span>
        <span class="hab-tray-count">
          {game.placedCount()} / {ANIMALS.length}
        </span>
      </legend>
      <Show when={!game.complete()}>
        <Show when={game.hintPath() === undefined}>
          <p class="hab-help">Pick a sticker, then tap its home. Or drag it across the diorama.</p>
        </Show>
      </Show>
      <div class={game.complete() ? 'hab-tokens is-complete' : 'hab-tokens'}>{props.children}</div>
      <Show when={!game.complete()}>
        <p class="hab-footnote">
          Drag with a finger or mouse, or pick a sticker and tap a habitat. Arrow keys choose
          stickers; Enter places them.
        </p>
      </Show>
      <Show when={game.complete()}>
        <div class="hab-finish">
          <div class="hab-finish-copy">
            <strong>Everyone is home!</strong>
            <span>Six stickers are nestled in their cozy corners.</span>
          </div>
          <button class="hab-again" type="button" onClick={() => game.reset()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M5 12a7 7 0 1 1 2 5M5 12V6M5 12h6"
                fill="none"
                stroke="currentColor"
                stroke-width="2.4"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            Play again
          </button>
        </div>
      </Show>
    </fieldset>
  );
}
`;export{e as default};