var e=`import { createSignal, type Accessor } from 'solid-js';
import { HABITATS, type AnimalId, type HabitatId } from './data';
import type { HomeField } from './board';

interface PointerTrack {
  readonly animalId: AnimalId;
  readonly field: HomeField;
  readonly pointerId: number;
  readonly startX: number;
  readonly startY: number;
  dragging: boolean;
}

export interface DragPoint {
  readonly animalId: AnimalId;
  readonly x: number;
  readonly y: number;
}

export interface PointerDrag {
  readonly drag: Accessor<DragPoint | undefined>;
  readonly over: Accessor<HabitatId | undefined>;
  readonly begin: (event: PointerEvent, animalId: AnimalId, field: HomeField) => void;
  readonly cleanup: () => void;
}

export interface PointerDragOptions {
  readonly zoneAt: (x: number, y: number) => HabitatId | undefined;
  readonly onLift: (animalId: AnimalId) => void;
  readonly onDrop: (animalId: AnimalId, habitat: HabitatId, field: HomeField) => void;
}

export const zoneAt = (
  zones: Partial<Record<HabitatId, HTMLButtonElement>>,
  x: number,
  y: number,
): HabitatId | undefined => {
  for (const habitat of HABITATS) {
    const element = zones[habitat.id];
    if (element === undefined) continue;
    const rect = element.getBoundingClientRect();
    if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
      return habitat.id;
    }
  }
  return undefined;
};

export function createPointerDrag(options: PointerDragOptions): PointerDrag {
  const [drag, setDrag] = createSignal<DragPoint | undefined>();
  const [over, setOver] = createSignal<HabitatId | undefined>();
  let pointerTrack: PointerTrack | undefined;

  const removeTrackListeners = (): void => {
    window.removeEventListener('pointermove', handleMove);
    window.removeEventListener('pointerup', handleUp);
    window.removeEventListener('pointercancel', handleCancel);
  };

  const handleMove = (event: PointerEvent): void => {
    const track = pointerTrack;
    if (track === undefined || event.pointerId !== track.pointerId) return;
    const distance = Math.hypot(event.clientX - track.startX, event.clientY - track.startY);
    if (!track.dragging && distance < 6) return;
    if (!track.dragging) {
      track.dragging = true;
      options.onLift(track.animalId);
    }
    setDrag({ animalId: track.animalId, x: event.clientX, y: event.clientY });
    setOver(options.zoneAt(event.clientX, event.clientY));
  };

  const handleUp = (event: PointerEvent): void => {
    const track = pointerTrack;
    if (track === undefined || event.pointerId !== track.pointerId) return;
    pointerTrack = undefined;
    removeTrackListeners();
    if (!track.dragging) return;
    const target = options.zoneAt(event.clientX, event.clientY);
    setDrag(undefined);
    setOver(undefined);
    if (target !== undefined) options.onDrop(track.animalId, target, track.field);
  };

  const handleCancel = (event: PointerEvent): void => {
    const track = pointerTrack;
    if (track === undefined || event.pointerId !== track.pointerId) return;
    pointerTrack = undefined;
    removeTrackListeners();
    setDrag(undefined);
    setOver(undefined);
  };

  const begin = (event: PointerEvent, animalId: AnimalId, field: HomeField): void => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (pointerTrack !== undefined) return;
    pointerTrack = {
      animalId,
      field,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      dragging: false,
    };
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleCancel);
  };

  return { drag, over, begin, cleanup: removeTrackListeners };
}

export interface HabitatSound {
  readonly on: Accessor<boolean>;
  readonly toggle: () => void;
  readonly playPick: () => void;
  readonly playCorrect: () => void;
  readonly playWrong: () => void;
  readonly dispose: () => void;
}

export function createHabitatSound(): HabitatSound {
  const [soundOn, setSoundOn] = createSignal(false);
  let audioContext: AudioContext | undefined;

  const tone = (
    frequency: number,
    duration: number,
    type: OscillatorType,
    offset = 0,
    volume = 0.05,
  ): void => {
    if (!soundOn() || typeof AudioContext === 'undefined') return;
    if (audioContext === undefined) audioContext = new AudioContext();
    if (audioContext.state === 'suspended') void audioContext.resume();
    const start = audioContext.currentTime + offset;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  };

  return {
    on: soundOn,
    toggle: () => {
      const next = !soundOn();
      setSoundOn(next);
      if (next) {
        tone(660, 0.1, 'sine', 0, 0.04);
        tone(880, 0.14, 'sine', 0.09, 0.035);
      }
    },
    playPick: () => {
      tone(620, 0.09, 'sine', 0, 0.035);
    },
    playCorrect: () => {
      tone(523.25, 0.18, 'triangle', 0, 0.055);
      tone(659.25, 0.18, 'triangle', 0.09, 0.055);
      tone(783.99, 0.24, 'triangle', 0.18, 0.055);
    },
    playWrong: () => {
      tone(310, 0.15, 'sine', 0, 0.04);
      tone(233, 0.22, 'sine', 0.13, 0.035);
    },
    dispose: () => {
      if (audioContext !== undefined) void audioContext.close();
    },
  };
}
`;export{e as default};