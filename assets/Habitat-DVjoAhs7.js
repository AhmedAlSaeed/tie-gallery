var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, createSignal, onCleanup, Show } from 'solid-js';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import * as v from 'valibot';
import { HabitatConfetti } from './Habitat/art';
import {
  animalOf,
  ANIMALS,
  HABITATS,
  homeOf,
  type AnimalId,
  type AnimalInfo,
  type HabitatId,
} from './Habitat/data';
import { BOARD, type HabitatGame, type HomeField } from './Habitat/board';
import { createHabitatSound, createPointerDrag, zoneAt } from './Habitat/logic';
import { HabitatGhost, HabitatHead } from './Habitat/parts';
import { HabitatForm, habitatConfig, habitatTie } from './Habitat/registry';
import styles from './Habitat.css?inline';

const homeHint = (animal: AnimalInfo, value: unknown): string => {
  const home = homeOf(animal.home);
  const wrong = HABITATS.find((habitat) => habitat.id === value);
  if (wrong === undefined) {
    return \`\${animal.name} the \${animal.kind} still needs a home. Try the \${home.name.toLowerCase()}.\`;
  }
  return \`\${animal.name} the \${animal.kind} belongs in the \${home.name.toLowerCase()}. \${animal.clue} The \${wrong.name.toLowerCase()} is \${wrong.mismatch}.\`;
};

const habitatForm = habitatTie
  .fields([
    {
      type: 'section',
      props: { title: 'Sticker sheet' },
      fields: [
        {
          type: 'list',
          key: 'stickers',
          props: { items: ANIMALS, itemKey: 'id', itemText: 'name' },
          fields: [
            {
              key: 'id',
              type: 'text',
              hidden: true,
              required: true,
              schema: v.picklist(ANIMALS.map((animal) => animal.id)),
            },
            {
              key: 'home',
              type: 'select',
              props: {
                options: HABITATS.map((habitat) => ({ value: habitat.id, label: habitat.name })),
              },
            },
          ],
        },
      ],
    },
  ])
  .states(
    ({
      value: {
        stickers: { row },
      },
    }) => ({
      'stickers[].home': {
        check: (value) => (value === row.item.home ? undefined : homeHint(row.item, value)),
      },
    }),
  )
  .build();

await habitatConfig.preload(habitatForm);

export default function Habitat() {
  const form = createTieForm(habitatForm);
  const reader = injectForm(form);
  const [selected, setSelected] = createSignal<AnimalId | undefined>(ANIMALS[0]!.id);
  const [wrong, setWrong] = createSignal<{ animalId: AnimalId; tick: number } | undefined>();
  const [hintPath, setHintPath] = createSignal<AnimalId | undefined>();
  const [live, setLive] = createSignal('Pick a sticker and find its cozy home.');
  const [boardEl, setBoardEl] = createSignal<HTMLDivElement>();
  const sound = createHabitatSound();

  let firstTokenInput: HTMLInputElement | undefined;
  const zoneRefs: Partial<Record<HabitatId, HTMLButtonElement>> = {};

  const placedSet = createMemo(() => {
    const result = new Set<AnimalId>();
    if (reader.fieldState('stickers').value === undefined) return result;
    for (const row of form.list('stickers').rows()) {
      const sticker = row.value as { readonly id?: AnimalId } | undefined;
      if (sticker?.id === undefined) continue;
      const home = row.state('home');
      if (home.value !== undefined && !home.invalid) result.add(sticker.id);
    }
    return result;
  });

  const count = (): number => placedSet().size;
  const complete = (): boolean => count() === ANIMALS.length;

  const homeAnimals = (habitat: HabitatId): readonly AnimalInfo[] =>
    ANIMALS.filter((animal) => animal.home === habitat);

  const slotAnimal = (habitat: HabitatId, slot: number): AnimalInfo | undefined => {
    const animal = homeAnimals(habitat)[slot];
    return animal !== undefined && placedSet().has(animal.id) ? animal : undefined;
  };

  const selectAnimal = (id: AnimalId): void => {
    if (placedSet().has(id)) return;
    setSelected(id);
    setWrong(undefined);
    sound.playPick();
    const animal = animalOf(id);
    setLive(\`Picked \${animal.name} the \${animal.kind}. Choose a home.\`);
  };

  const attemptDrop = (field: HomeField, animalId: AnimalId, target: HabitatId): void => {
    const animal = animalOf(animalId);
    if (placedSet().has(animalId)) return;
    const alreadyPlaced = new Set(placedSet());
    field.setValue(target);
    field.markTouched();
    const issue = field.issues[0];
    if (issue === undefined) {
      alreadyPlaced.add(animalId);
      const next = ANIMALS.find((candidate) => !alreadyPlaced.has(candidate.id));
      setHintPath(undefined);
      setWrong(undefined);
      setSelected(next?.id);
      sound.playCorrect();
      const home = homeOf(animal.home);
      setLive(
        \`\${animal.name} the \${animal.kind} is home in the \${home.name.toLowerCase()}! \${alreadyPlaced.size} of \${ANIMALS.length} animals nestled.\`,
      );
    } else {
      const tick = (wrong()?.tick ?? 0) + 1;
      setWrong({ animalId, tick });
      setHintPath(animalId);
      sound.playWrong();
      setLive(issue.message);
    }
  };

  const drag = createPointerDrag({
    zoneAt: (x, y) => zoneAt(zoneRefs, x, y),
    onLift: (animalId) => {
      setSelected(animalId);
      setWrong(undefined);
      sound.playPick();
      setLive(\`Dragging \${animalOf(animalId).name}. Find a home.\`);
    },
    onDrop: (animalId, target, field) => attemptDrop(field, animalId, target),
  });

  const reset = (): void => {
    form.reset();
    setSelected(ANIMALS[0]!.id);
    setHintPath(undefined);
    setWrong(undefined);
    setLive('Fresh sticker sheet. Pick an animal and find its home.');
    queueMicrotask(() => firstTokenInput?.focus());
  };

  const game: HabitatGame = {
    selected,
    placed: placedSet,
    placedCount: count,
    complete,
    wrong,
    hintPath,
    dragAnimal: () => drag.drag()?.animalId,
    dragging: () => drag.drag() !== undefined,
    over: drag.over,
    board: boardEl,
    select: selectAnimal,
    beginDrag: drag.begin,
    setZoneRef: (habitat, element) => {
      zoneRefs[habitat] = element;
    },
    setFirstToken: (element) => {
      firstTokenInput = element;
    },
    attemptDrop,
    slotOf: slotAnimal,
    reset,
  };

  form.provide(BOARD.is(game));
  onCleanup(() => {
    drag.cleanup();
    sound.dispose();
  });

  return (
    <section class="hab-stage" aria-labelledby="hab-title">
      <style>{styles}</style>
      <HabitatHead
        placed={placedSet()}
        count={count()}
        soundOn={sound.on()}
        onToggleSound={sound.toggle}
      />

      <p class="hab-sr-only" role="status" aria-live="polite">
        {live()}
      </p>

      <HabitatForm form={form} idPrefix="hab" layoutStyle="none" class="hab-form">
        <div class="hab-board" ref={setBoardEl} />
      </HabitatForm>

      <Show when={drag.drag()}>{(active) => <HabitatGhost active={active()} />}</Show>

      <Show when={complete()}>
        <HabitatConfetti />
      </Show>
    </section>
  );
}
`;export{e as default};