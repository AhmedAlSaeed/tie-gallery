var e=`import type { Accessor } from 'solid-js';
import type { FormIssue } from '@tiekit/form';
import { token } from '@tiekit/form/registry';
import type { AnimalId, AnimalInfo, HabitatId } from './data';

export interface HomeField {
  readonly issues: readonly FormIssue[];
  readonly setValue: (value: string | undefined) => void;
  readonly markTouched: () => void;
}

export interface HabitatGame {
  readonly selected: Accessor<AnimalId | undefined>;
  readonly placed: Accessor<ReadonlySet<AnimalId>>;
  readonly placedCount: Accessor<number>;
  readonly complete: Accessor<boolean>;
  readonly wrong: Accessor<{ readonly animalId: AnimalId; readonly tick: number } | undefined>;
  readonly hintPath: Accessor<AnimalId | undefined>;
  readonly dragAnimal: Accessor<AnimalId | undefined>;
  readonly dragging: Accessor<boolean>;
  readonly over: Accessor<HabitatId | undefined>;
  readonly board: Accessor<HTMLDivElement | undefined>;
  readonly select: (id: AnimalId) => void;
  readonly beginDrag: (event: PointerEvent, animalId: AnimalId, field: HomeField) => void;
  readonly setZoneRef: (habitat: HabitatId, element: HTMLButtonElement) => void;
  readonly setFirstToken: (element: HTMLInputElement) => void;
  readonly attemptDrop: (field: HomeField, animalId: AnimalId, target: HabitatId) => void;
  readonly slotOf: (habitat: HabitatId, slot: number) => AnimalInfo | undefined;
  readonly reset: () => void;
}

export const BOARD = token<HabitatGame>('habitat-board');
`;export{e as default};