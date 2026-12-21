var e=`.hab-stage {
  --hab-ink: #243642;
  --hab-ink-soft: #526066;
  --hab-paper: #fff6e3;
  --hab-paper-deep: #f7e2b8;
  --hab-cream: #fffaf0;
  --hab-coral: #f26b4e;
  --hab-coral-deep: #c94f34;
  --hab-teal: #2f9fa8;
  --hab-leaf: #5f9d6e;
  --hab-sun: #f6b756;
  --hab-shadow: rgba(84, 55, 24, 0.24);
  position: relative;
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: clamp(14px, 2.4vw, 26px);
  overflow: hidden;
  isolation: isolate;
  border: 2px solid #e8c98f;
  border-radius: 30px;
  background-color: #fff1d4;
  background-image:
    radial-gradient(rgba(160, 116, 63, 0.15) 0.7px, transparent 0.9px),
    radial-gradient(circle at 12% 8%, rgba(255, 255, 255, 0.85), transparent 34%),
    radial-gradient(circle at 88% 92%, rgba(246, 183, 86, 0.24), transparent 40%),
    linear-gradient(160deg, #fff8e8 0%, #fbeccb 60%, #f8e3ba 100%);
  background-size:
    9px 9px,
    auto,
    auto,
    auto;
  color: var(--hab-ink);
  font-family: 'Arial Rounded MT Bold', 'Avenir Next', 'Trebuchet MS', 'Segoe UI', sans-serif;
  box-shadow:
    0 10px 0 #dfb976,
    0 25px 55px rgba(82, 53, 21, 0.22);
}

.hab-stage *,
.hab-stage *::before,
.hab-stage *::after {
  box-sizing: border-box;
}

.hab-stage::before {
  content: '';
  position: absolute;
  inset: 9px;
  z-index: -1;
  border: 2px dashed rgba(203, 157, 93, 0.45);
  border-radius: 22px;
  pointer-events: none;
}

.hab-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.hab-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px 22px;
  padding: 2px 4px 0;
}

.hab-heading {
  min-width: 0;
  flex: 1 1 320px;
}

.hab-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 11px 4px 8px;
  border: 2px solid var(--hab-ink);
  border-radius: 999px;
  background: var(--hab-cream);
  box-shadow: 2px 3px 0 rgba(36, 54, 66, 0.2);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  transform: rotate(-1.2deg);
}

.hab-eyebrow svg {
  width: 19px;
  height: 19px;
  display: block;
}

.hab-title {
  margin: 8px 0 4px;
  font-family: 'Arial Rounded MT Bold', 'Trebuchet MS', 'Avenir Next', sans-serif;
  font-size: clamp(32px, 4.7vw, 52px);
  font-weight: 900;
  line-height: 0.98;
  letter-spacing: -0.035em;
  color: var(--hab-ink);
  text-shadow: 0 3px 0 #fff;
}

.hab-title span {
  display: inline-block;
  color: var(--hab-coral);
  transform: rotate(-2.5deg);
  text-shadow:
    0 3px 0 #fff,
    3px 4px 0 rgba(36, 54, 66, 0.16);
}

.hab-sub {
  margin: 6px 0 0;
  max-width: 52ch;
  font-family: 'Avenir Next', 'Trebuchet MS', 'Segoe UI', sans-serif;
  font-size: clamp(12.5px, 1.5vw, 14.5px);
  font-weight: 600;
  line-height: 1.35;
  color: var(--hab-ink-soft);
}

.hab-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 9px;
  flex: 0 1 auto;
  padding-top: 3px;
}

.hab-progress {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: 40px;
  padding: 7px 12px;
  border: 2px solid var(--hab-ink);
  border-radius: 16px;
  background: var(--hab-cream);
  box-shadow: 3px 4px 0 rgba(36, 54, 66, 0.17);
}

.hab-pips {
  display: inline-flex;
  gap: 4px;
}

.hab-pip {
  width: 13px;
  height: 13px;
  display: block;
  border: 2px solid var(--hab-ink);
  border-radius: 50%;
  background: #f2dfbb;
  transition:
    background 0.2s ease,
    transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.hab-pip.is-filled {
  transform: scale(1.14) rotate(-6deg);
  box-shadow: inset 0 -2px 0 rgba(0, 0, 0, 0.12);
}

.hab-progress-text {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.hab-sound {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  padding: 6px 12px 6px 9px;
  border: 2px solid var(--hab-ink);
  border-radius: 16px;
  background: #fff;
  color: var(--hab-ink);
  box-shadow: 3px 4px 0 rgba(36, 54, 66, 0.17);
  font-size: 12.5px;
  font-weight: 800;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease,
    background 0.15s ease;
}

.hab-sound svg {
  width: 20px;
  height: 20px;
  display: block;
}

.hab-sound:hover {
  transform: translateY(-2px);
  box-shadow: 3px 6px 0 rgba(36, 54, 66, 0.17);
}

.hab-sound:active {
  transform: translateY(2px);
  box-shadow: 1px 2px 0 rgba(36, 54, 66, 0.17);
}

.hab-sound[aria-pressed='true'] {
  background: #e8f6e9;
}

.hab-stage button:focus-visible,
.hab-stage label:focus-within {
  outline: 3px solid var(--hab-ink);
  outline-offset: 3px;
}

.hab-sound:focus-visible,
.hab-again:focus-visible {
  outline: 3px dashed var(--hab-coral-deep);
}

.hab-form {
  display: flex;
  flex-direction: column;
  margin: 0;
}

.hab-form > [data-tie-live] {
  position: absolute;
}

.hab-form > .hab-board {
  order: 1;
}

.hab-form > .hab-tray {
  order: 2;
}

.hab-tokens > [data-tie-grid],
.hab-tokens [data-tie-field],
.hab-tokens .hab-token-field,
.hab-tokens .hab-token-field [data-slot='field-control'] {
  display: contents;
}

.hab-tokens.is-complete {
  display: none;
}

.hab-tokens .hab-hint {
  order: -1;
  flex: 0 0 100%;
  margin: 2px 0 0;
}

.hab-tokens .hab-hint.is-stale,
.hab-tokens .hab-hint:empty {
  display: none;
}

.hab-token-field:has(.hab-radio:focus-visible) .hab-token .hab-sticker {
  outline: 3px solid var(--hab-ink);
  outline-offset: 3px;
}

.hab-token-field:has(.hab-radio:focus-visible) .hab-token {
  outline: none;
}

.hab-board {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(10px, 1.5vw, 18px);
  margin-top: clamp(14px, 2vw, 20px);
}

.hab-zone {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 1.12 / 1;
  min-height: 0;
  padding: 0;
  overflow: hidden;
  border: 3px solid var(--hab-cream);
  border-radius: 22px;
  background: #bfe7e2;
  color: var(--hab-ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
  box-shadow:
    0 6px 0 rgba(36, 54, 66, 0.26),
    0 13px 24px rgba(68, 46, 20, 0.18);
  transition:
    transform 0.2s cubic-bezier(0.34, 1.4, 0.64, 1),
    box-shadow 0.2s ease,
    filter 0.2s ease;
  -webkit-tap-highlight-color: transparent;
}

.hab-zone-forest {
  background: #dcebc5;
}

.hab-zone-desert {
  background: #ffdcb6;
}

.hab-zone:hover:not(:disabled) {
  transform: translateY(-3px) rotate(-0.4deg);
  box-shadow:
    0 9px 0 rgba(36, 54, 66, 0.26),
    0 17px 28px rgba(68, 46, 20, 0.2);
}

.hab-zone.is-dragging:not(.is-over) {
  filter: saturate(0.9) brightness(0.97);
}

.hab-zone.is-over {
  transform: translateY(-7px) scale(1.025) rotate(0.6deg);
  border-color: #fff;
  box-shadow:
    0 0 0 5px var(--hab-coral),
    0 0 0 9px #fff,
    0 14px 0 rgba(36, 54, 66, 0.26),
    0 24px 34px rgba(68, 46, 20, 0.24);
  z-index: 4;
}

.hab-zone:disabled {
  cursor: default;
  opacity: 1;
}

.hab-scene-art {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.hab-zone::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: 18px;
  border: 1.5px solid rgba(255, 255, 255, 0.28);
  box-shadow: inset 0 -18px 28px rgba(36, 54, 66, 0.12);
  pointer-events: none;
}

.hab-scene-plate {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 3;
  display: block;
  padding: 5px 11px 6px;
  border: 2px solid var(--hab-ink);
  border-radius: 11px;
  background: var(--hab-cream);
  box-shadow: 3px 3px 0 rgba(36, 54, 66, 0.26);
  transform: rotate(-1.6deg);
  pointer-events: none;
}

.hab-scene-plate strong {
  display: block;
  font-size: clamp(14px, 1.7vw, 18px);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.02em;
}

.hab-scene-plate small {
  display: block;
  margin-top: 3px;
  font-family: 'Avenir Next', 'Trebuchet MS', sans-serif;
  font-size: clamp(8px, 1vw, 9.5px);
  font-weight: 800;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: #8b6a3f;
}

.hab-drop-tag {
  position: absolute;
  top: 12px;
  right: 10px;
  z-index: 4;
  display: block;
  padding: 6px 10px;
  border: 2px solid var(--hab-ink);
  border-radius: 999px;
  background: var(--hab-coral);
  color: var(--hab-cream);
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 0.03em;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(-5px) rotate(3deg) scale(0.9);
  transition:
    opacity 0.15s ease,
    transform 0.2s cubic-bezier(0.34, 1.5, 0.64, 1);
  pointer-events: none;
}

.hab-zone.is-over .hab-drop-tag {
  opacity: 1;
  transform: translateY(0) rotate(3deg) scale(1);
}

.hab-zone.is-dragging:not(.is-over) {
  box-shadow:
    0 0 0 3px rgba(255, 250, 240, 0.75),
    0 6px 0 rgba(36, 54, 66, 0.26),
    0 13px 24px rgba(68, 46, 20, 0.18);
}

.hab-slots {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 8%;
  z-index: 3;
  display: flex;
  justify-content: center;
  gap: clamp(6px, 1.1vw, 12px);
  pointer-events: none;
}

.hab-slot {
  position: relative;
  display: grid;
  place-items: center;
  width: clamp(56px, 8vw, 88px);
  aspect-ratio: 1;
  border: 2.5px dashed rgba(255, 250, 240, 0.92);
  border-radius: 50%;
  background: rgba(255, 250, 240, 0.2);
  box-shadow:
    inset 0 0 0 4px rgba(255, 250, 240, 0.12),
    0 2px 0 rgba(36, 54, 66, 0.12);
  transition:
    border-color 0.2s ease,
    background 0.2s ease,
    transform 0.2s ease;
}

.hab-slot::before {
  content: '';
  width: 17%;
  height: 17%;
  border-radius: 50%;
  background: rgba(255, 250, 240, 0.72);
  box-shadow: 0 0 0 5px rgba(255, 250, 240, 0.22);
}

.hab-slot.is-filled {
  border-color: transparent;
  background: transparent;
  box-shadow: none;
}

.hab-slot.is-filled::before {
  display: none;
}

.hab-zone.is-over .hab-slot {
  border-color: #fff;
  background: rgba(255, 250, 240, 0.34);
  transform: scale(1.04);
}

.hab-zone.is-over .hab-slot.is-filled {
  border-color: transparent;
  background: transparent;
}

.hab-nestled {
  position: relative;
  display: grid;
  place-items: center;
  width: 106%;
  aspect-ratio: 1;
  animation: hab-nestle 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  filter: drop-shadow(0 4px 0 rgba(36, 54, 66, 0.22));
}

.hab-animal-art {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.hab-placed-art {
  width: 100%;
  height: 100%;
}

.hab-pop {
  position: absolute;
  inset: -7%;
  border: 3px solid var(--hab-cream);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  animation: hab-pop-ring 0.65s ease-out 0.05s both;
}

@keyframes hab-nestle {
  0% {
    opacity: 0;
    transform: scale(0.32) rotate(-14deg) translateY(-18px);
  }
  55% {
    opacity: 1;
    transform: scale(1.14) rotate(4deg) translateY(2px);
  }
  78% {
    transform: scale(0.94) rotate(-2deg);
  }
  100% {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}

@keyframes hab-pop-ring {
  0% {
    opacity: 0.85;
    transform: scale(0.45);
  }
  100% {
    opacity: 0;
    transform: scale(1.45);
  }
}

.hab-tray {
  position: relative;
  display: block;
  width: 100%;
  min-width: 0;
  margin: clamp(14px, 2vw, 20px) 0 0;
  padding: 12px 16px 13px;
  border: 2px solid #e2bd80;
  border-radius: 22px;
  background:
    radial-gradient(rgba(176, 130, 72, 0.12) 0.6px, transparent 0.8px),
    linear-gradient(180deg, #fffaf0 0%, #fff3d9 100%);
  background-size:
    8px 8px,
    auto;
  box-shadow:
    inset 0 2px 0 #fff,
    0 5px 0 rgba(213, 174, 112, 0.55);
}

.hab-tray-legend {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 0 2px;
  margin: 0 0 4px;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #7d5f37;
}

.hab-tray-count {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border: 2px solid var(--hab-ink);
  border-radius: 999px;
  background: var(--hab-cream);
  color: var(--hab-ink);
  font-size: 10.5px;
  letter-spacing: 0.05em;
  box-shadow: 1.5px 2px 0 rgba(36, 54, 66, 0.2);
}

.hab-help {
  margin: 2px 2px 9px;
  font-family: 'Avenir Next', 'Trebuchet MS', 'Segoe UI', sans-serif;
  font-size: 13px;
  font-weight: 650;
  line-height: 1.35;
  color: #6b5a44;
}

.hab-hint {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 2px 0 10px;
  padding: 8px 12px;
  border: 2px dashed #dd8849;
  border-radius: 14px;
  background: #fff0d6;
  color: #7a4326;
  font-family: 'Avenir Next', 'Trebuchet MS', 'Segoe UI', sans-serif;
  font-size: 13px;
  font-weight: 750;
  line-height: 1.35;
}

.hab-hint svg {
  flex: none;
  width: 19px;
  height: 19px;
  margin-top: 1px;
}

.hab-tokens {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: center;
  gap: clamp(6px, 1.4vw, 18px);
  padding: 2px 0 4px;
}

.hab-token {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 4px;
  width: clamp(76px, 9.4vw, 118px);
  padding: 5px 4px 2px;
  border-radius: 24px;
  cursor: grab;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    background 0.18s ease,
    opacity 0.18s ease,
    transform 0.18s ease;
}

.hab-token.is-selected {
  background: rgba(255, 255, 255, 0.68);
}

.hab-token.is-lifted {
  opacity: 0.32;
}

.hab-token.is-selected:active {
  cursor: grabbing;
}

.hab-radio {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  padding: 0;
  opacity: 0;
  pointer-events: none;
}

.hab-sticker {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 1;
  padding: 5px;
  border-radius: 30%;
  background: var(--hab-cream);
  box-shadow:
    0 4px 0 rgba(113, 79, 38, 0.25),
    inset 0 0 0 3px #fff;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease;
  pointer-events: none;
}

.hab-sticker::before {
  content: '';
  position: absolute;
  inset: 4px;
  border: 1.5px dashed rgba(190, 154, 100, 0.5);
  border-radius: 26%;
  pointer-events: none;
}

.hab-sticker-wobble {
  display: block;
  width: 100%;
  height: 100%;
  transform-origin: 50% 82%;
  pointer-events: none;
}

.hab-token:hover .hab-sticker {
  transform: translateY(-3px) rotate(-1.5deg);
  box-shadow:
    0 7px 0 rgba(113, 79, 38, 0.22),
    inset 0 0 0 3px #fff;
}

.hab-token.is-selected .hab-sticker {
  transform: translateY(-4px);
  box-shadow:
    0 0 0 4px #fff,
    0 0 0 7px var(--hab-coral),
    0 8px 0 4px rgba(113, 79, 38, 0.22);
}

.hab-token.is-selected .hab-sticker-wobble {
  animation: hab-wobble 2.1s ease-in-out infinite;
}

.hab-token.is-wrong-a .hab-sticker {
  animation: hab-bounce-a 0.6s cubic-bezier(0.34, 1.42, 0.64, 1) both;
}

.hab-token.is-wrong-b .hab-sticker {
  animation: hab-bounce-b 0.6s cubic-bezier(0.34, 1.42, 0.64, 1) both;
}

.hab-token.is-wrong-a .hab-sticker,
.hab-token.is-wrong-b .hab-sticker {
  box-shadow:
    0 0 0 4px #fff,
    0 0 0 7px #e0633e,
    0 5px 0 3px rgba(113, 79, 38, 0.22);
}

.hab-token-name {
  font-size: clamp(11px, 1.4vw, 13.5px);
  font-weight: 900;
  letter-spacing: 0.01em;
  line-height: 1.1;
  color: #594631;
  transition: color 0.18s ease;
}

.hab-token.is-selected .hab-token-name {
  color: var(--hab-coral-deep);
}

.hab-token:has(.hab-radio:focus-visible) .hab-sticker {
  outline: 3px solid var(--hab-ink);
  outline-offset: 3px;
}

.hab-token:has(.hab-radio:focus-visible) {
  outline: none;
}

@keyframes hab-wobble {
  0%,
  100% {
    transform: rotate(0deg) translateY(0) scale(1);
  }
  18% {
    transform: rotate(-6deg) translateY(-3px) scale(1.03);
  }
  36% {
    transform: rotate(5deg) translateY(0) scale(0.99);
  }
  54% {
    transform: rotate(-4deg) translateY(-2px) scale(1.02);
  }
  72% {
    transform: rotate(3deg) translateY(0) scale(0.995);
  }
  87% {
    transform: rotate(-1.5deg) translateY(-1px) scale(1);
  }
}

@keyframes hab-bounce-a {
  0% {
    transform: translateY(0) scale(1) rotate(0deg);
  }
  22% {
    transform: translateY(-10px) scale(1.04) rotate(-4deg);
  }
  45% {
    transform: translateY(3px) scale(0.96) rotate(3deg);
  }
  65% {
    transform: translateY(-4px) scale(1.01) rotate(-2deg);
  }
  82% {
    transform: translateY(1px) scale(0.99) rotate(1deg);
  }
  100% {
    transform: translateY(0) scale(1) rotate(0deg);
  }
}

@keyframes hab-bounce-b {
  0% {
    transform: translateY(0) scale(1) rotate(0deg);
  }
  22% {
    transform: translateY(-10px) scale(1.04) rotate(4deg);
  }
  45% {
    transform: translateY(3px) scale(0.96) rotate(-3deg);
  }
  65% {
    transform: translateY(-4px) scale(1.01) rotate(2deg);
  }
  82% {
    transform: translateY(1px) scale(0.99) rotate(-1deg);
  }
  100% {
    transform: translateY(0) scale(1) rotate(0deg);
  }
}

.hab-footnote {
  margin: 7px 2px 0;
  font-family: 'Avenir Next', 'Trebuchet MS', sans-serif;
  font-size: 11px;
  font-weight: 650;
  line-height: 1.35;
  color: #8a7458;
  text-align: center;
}

.hab-finish {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 20px;
  padding: 8px 4px 4px;
}

.hab-finish-copy {
  display: grid;
  gap: 3px;
  min-width: 0;
}

.hab-finish-copy strong {
  font-size: clamp(21px, 2.8vw, 27px);
  font-weight: 900;
  letter-spacing: -0.025em;
  line-height: 1.05;
  color: var(--hab-coral-deep);
}

.hab-finish-copy span {
  font-family: 'Avenir Next', 'Trebuchet MS', sans-serif;
  font-size: 13px;
  font-weight: 650;
  color: #6b5a44;
}

.hab-again {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 44px;
  padding: 8px 17px 8px 13px;
  border: 2px solid var(--hab-ink);
  border-radius: 16px;
  background: var(--hab-coral);
  color: var(--hab-cream);
  box-shadow: 3px 4px 0 var(--hab-ink);
  font-size: 14px;
  font-weight: 900;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
}

.hab-again svg {
  width: 21px;
  height: 21px;
  display: block;
}

.hab-again:hover {
  transform: translateY(-2px) rotate(-1deg);
  box-shadow: 3px 6px 0 var(--hab-ink);
}

.hab-again:active {
  transform: translateY(2px);
  box-shadow: 1px 2px 0 var(--hab-ink);
}

.hab-ghost {
  position: fixed;
  z-index: 9999;
  width: clamp(84px, 10vw, 122px);
  aspect-ratio: 1;
  margin: -8px 0 0 -8px;
  pointer-events: none;
  transform: translate(-50%, -50%) rotate(-5deg) scale(1.06);
  filter: drop-shadow(0 12px 10px rgba(50, 35, 15, 0.34));
}

.hab-ghost-wobble {
  display: block;
  width: 100%;
  height: 100%;
  padding: 6px;
  border-radius: 30%;
  background: var(--hab-cream);
  box-shadow:
    0 0 0 4px #fff,
    0 0 0 7px var(--hab-coral),
    inset 0 0 0 3px #fff;
  animation: hab-ghost-wobble 0.75s ease-in-out infinite alternate;
}

.hab-ghost .hab-animal-art {
  width: 100%;
  height: 100%;
}

@keyframes hab-ghost-wobble {
  0% {
    transform: rotate(-5deg) scale(1);
  }
  100% {
    transform: rotate(5deg) scale(1.03);
  }
}

.hab-confetti {
  position: absolute;
  inset: 0;
  z-index: 8;
  overflow: hidden;
  pointer-events: none;
}

.hab-confetti-piece {
  position: absolute;
  display: block;
  width: 11px;
  height: 15px;
  border-radius: 3px;
  opacity: 0;
  animation: hab-confetti-pop 0.7s cubic-bezier(0.34, 1.46, 0.64, 1) both;
}

.hab-confetti-piece.is-circle {
  width: 11px;
  height: 11px;
  border-radius: 50%;
}

.hab-confetti-piece.is-star {
  width: 16px;
  height: 16px;
  clip-path: polygon(
    50% 0%,
    61% 35%,
    98% 35%,
    68% 57%,
    79% 91%,
    50% 70%,
    21% 91%,
    32% 57%,
    2% 35%,
    39% 35%
  );
  border-radius: 0;
}

@keyframes hab-confetti-pop {
  0% {
    opacity: 0;
    transform: translateY(-22px) scale(0.2) rotate(0deg);
  }
  70% {
    opacity: 1;
    transform: translateY(0) scale(1.12) rotate(calc(var(--hab-rot) * 1.15));
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1) rotate(var(--hab-rot));
  }
}

@media (max-width: 680px) {
  .hab-stage {
    border-radius: 24px;
    padding: 12px;
    box-shadow:
      0 7px 0 #dfb976,
      0 18px 35px rgba(82, 53, 21, 0.2);
  }

  .hab-stage::before {
    inset: 6px;
    border-radius: 18px;
  }

  .hab-head {
    gap: 8px 12px;
  }

  .hab-heading {
    flex-basis: 100%;
  }

  .hab-eyebrow {
    padding: 3px 9px 3px 6px;
    font-size: 9.5px;
  }

  .hab-eyebrow svg {
    width: 16px;
    height: 16px;
  }

  .hab-title {
    margin: 5px 0 2px;
    font-size: clamp(27px, 8.5vw, 36px);
  }

  .hab-sub {
    margin-top: 3px;
    font-size: 12px;
  }

  .hab-controls {
    width: 100%;
    justify-content: space-between;
    gap: 7px;
    padding-top: 0;
  }

  .hab-progress,
  .hab-sound {
    min-height: 34px;
    padding: 5px 9px;
    border-radius: 13px;
    box-shadow: 2px 3px 0 rgba(36, 54, 66, 0.17);
  }

  .hab-progress {
    gap: 6px;
  }

  .hab-pip {
    width: 10px;
    height: 10px;
    border-width: 1.6px;
  }

  .hab-progress-text,
  .hab-sound {
    font-size: 11px;
  }

  .hab-sound svg {
    width: 17px;
    height: 17px;
  }

  .hab-board {
    grid-template-columns: 1fr;
    gap: 8px;
    margin-top: 10px;
  }

  .hab-zone {
    aspect-ratio: auto;
    height: 118px;
    border-radius: 17px;
    box-shadow:
      0 4px 0 rgba(36, 54, 66, 0.26),
      0 8px 14px rgba(68, 46, 20, 0.16);
  }

  .hab-zone:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow:
      0 6px 0 rgba(36, 54, 66, 0.26),
      0 10px 16px rgba(68, 46, 20, 0.18);
  }

  .hab-zone.is-over {
    transform: translateY(-3px) scale(1.012);
    box-shadow:
      0 0 0 4px var(--hab-coral),
      0 0 0 7px #fff,
      0 7px 0 rgba(36, 54, 66, 0.26);
  }

  .hab-zone::after {
    border-radius: 13px;
  }

  .hab-scene-plate {
    top: 7px;
    left: 7px;
    padding: 4px 8px 5px;
    border-radius: 9px;
    box-shadow: 2px 2px 0 rgba(36, 54, 66, 0.26);
  }

  .hab-scene-plate strong {
    font-size: 14px;
  }

  .hab-scene-plate small {
    margin-top: 2px;
    font-size: 7.5px;
  }

  .hab-drop-tag {
    top: 8px;
    right: 7px;
    padding: 4px 8px;
    font-size: 9.5px;
  }

  .hab-slots {
    left: auto;
    right: 9px;
    bottom: 8px;
    gap: 5px;
  }

  .hab-slot {
    width: 62px;
    border-width: 2px;
  }

  .hab-tray {
    margin-top: 10px;
    padding: 9px 10px 10px;
    border-radius: 17px;
  }

  .hab-tray-legend {
    font-size: 10.5px;
  }

  .hab-help,
  .hab-hint {
    margin-bottom: 6px;
    font-size: 11.5px;
  }

  .hab-hint {
    padding: 6px 8px;
    border-radius: 11px;
  }

  .hab-tokens {
    gap: 5px;
  }

  .hab-token {
    width: clamp(74px, 22vw, 96px);
    padding: 3px 2px 1px;
    border-radius: 18px;
  }

  .hab-sticker {
    padding: 4px;
  }

  .hab-token-name {
    font-size: 11px;
  }

  .hab-footnote {
    margin-top: 5px;
    font-size: 9.5px;
  }

  .hab-finish {
    padding: 4px 0 0;
    gap: 8px;
  }

  .hab-finish-copy strong {
    font-size: 20px;
  }

  .hab-finish-copy span {
    font-size: 11.5px;
  }

  .hab-again {
    min-height: 38px;
    padding: 6px 13px 6px 10px;
    border-radius: 13px;
    font-size: 12.5px;
    box-shadow: 2px 3px 0 var(--hab-ink);
  }

  .hab-again svg {
    width: 18px;
    height: 18px;
  }

  .hab-ghost {
    width: 88px;
  }
}

@media (max-width: 380px) {
  .hab-stage {
    padding: 9px;
    border-radius: 20px;
  }

  .hab-stage::before {
    inset: 4px;
    border-radius: 15px;
  }

  .hab-title {
    font-size: 26px;
  }

  .hab-sub {
    font-size: 11px;
  }

  .hab-progress {
    padding: 4px 7px;
  }

  .hab-progress-text {
    font-size: 10px;
  }

  .hab-pip {
    width: 8px;
    height: 8px;
  }

  .hab-sound {
    padding: 4px 8px 4px 6px;
    font-size: 10px;
  }

  .hab-zone {
    height: 106px;
  }

  .hab-slot {
    width: 54px;
  }

  .hab-token {
    width: clamp(70px, 21.5vw, 86px);
  }

  .hab-token-name {
    font-size: 10px;
  }

  .hab-footnote {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hab-stage *,
  .hab-stage *::before,
  .hab-stage *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    animation-delay: 0ms !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }

  .hab-token.is-selected .hab-sticker-wobble,
  .hab-ghost-wobble {
    animation: none !important;
  }
}
`;export{e as default};