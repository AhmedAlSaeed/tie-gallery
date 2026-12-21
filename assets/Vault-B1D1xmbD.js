var e=`.vlt-stage {
  --vlt-brass: #d8a94f;
  --vlt-brass-hi: #f8e2a4;
  --vlt-brass-lo: #8a5a1f;
  --vlt-ink: #0a0e11;
  --vlt-cream: #f4ead3;
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  border-radius: 24px;
  border: 1px solid rgba(216, 169, 79, 0.38);
  background:
    radial-gradient(120% 90% at 18% 8%, rgba(216, 169, 79, 0.1), transparent 46%),
    linear-gradient(150deg, #141c22, #0b1014 62%);
  color: var(--vlt-cream);
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  box-shadow:
    0 34px 80px rgba(0, 0, 0, 0.5),
    0 2px 0 rgba(255, 255, 255, 0.07) inset,
    0 0 0 1px rgba(0, 0, 0, 0.55);
  box-sizing: border-box;
}

.vlt-stage *,
.vlt-stage *::before,
.vlt-stage *::after {
  box-sizing: border-box;
}

.vlt-stage::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.018) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.018) 1px, transparent 1px);
  background-size: 34px 34px;
  pointer-events: none;
  z-index: 0;
}

.vlt-top {
  position: relative;
  z-index: 3;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 20px;
  padding: 14px clamp(16px, 2.6vw, 26px);
  background: linear-gradient(180deg, #1c262d, #11181d);
  border-bottom: 1px solid rgba(216, 169, 79, 0.32);
}

.vlt-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.vlt-seal {
  width: 42px;
  height: 42px;
  flex: none;
  filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.55));
}

.vlt-brand-copy {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.vlt-kicker {
  display: block;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--vlt-brass);
}

.vlt-title {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(20px, 2.6vw, 28px);
  line-height: 1.05;
  letter-spacing: 0.015em;
  color: #f8eed8;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.5);
}

.vlt-stats {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.vlt-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 999px;
  border: 1px solid rgba(216, 169, 79, 0.32);
  background: rgba(6, 10, 13, 0.55);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: #c9b58c;
  white-space: nowrap;
}

.vlt-chip strong {
  color: var(--vlt-brass-hi);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.vlt-pips {
  display: inline-flex;
  gap: 4px;
}

.vlt-pip {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #2b2216;
  box-shadow: inset 0 0 0 1px rgba(216, 169, 79, 0.42);
  transition:
    background 0.35s ease,
    box-shadow 0.35s ease;
}

.vlt-pip.is-lit {
  background: var(--vlt-brass-hi);
  box-shadow:
    0 0 9px rgba(248, 226, 164, 0.95),
    inset 0 0 0 1px rgba(255, 255, 255, 0.65);
}

.vlt-reset {
  border: 1px solid rgba(216, 169, 79, 0.36);
  border-radius: 999px;
  background: transparent;
  color: #cdb98e;
  padding: 8px 12px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;
}

.vlt-reset:hover {
  background: rgba(216, 169, 79, 0.14);
  border-color: rgba(248, 226, 164, 0.6);
  color: var(--vlt-brass-hi);
}

.vlt-reset:focus-visible {
  outline: 2px solid var(--vlt-brass-hi);
  outline-offset: 2px;
}

.vlt-body {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.06fr) minmax(0, 0.94fr);
  align-items: stretch;
}

.vlt-vault {
  position: relative;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: clamp(12px, 2.4vw, 26px) clamp(10px, 2vw, 22px) 12px;
  overflow: hidden;
  border-right: 1px solid rgba(216, 169, 79, 0.2);
  background:
    radial-gradient(circle at 50% 44%, rgba(216, 169, 79, 0.13), transparent 52%),
    repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.016) 0 1px, transparent 1px 30px),
    linear-gradient(180deg, #0c1217, #090d11 70%);
  box-shadow: inset 0 0 90px rgba(0, 0, 0, 0.55);
}

.vlt-vault::before {
  content: '';
  position: absolute;
  left: 6%;
  right: 6%;
  bottom: 28px;
  height: 34px;
  border-radius: 50%;
  background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.62), transparent 70%);
  filter: blur(8px);
  pointer-events: none;
}

.vlt-door-wrap {
  position: relative;
  width: min(100%, 520px);
  aspect-ratio: 500 / 560;
  perspective: 1500px;
  perspective-origin: 50% 45%;
  flex: none;
}

.vlt-housing,
.vlt-leaf {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}

.vlt-housing {
  z-index: 1;
  filter: drop-shadow(0 20px 30px rgba(0, 0, 0, 0.6));
}

.vlt-leaf {
  z-index: 2;
  transform-origin: 11% 54%;
  transition:
    transform 1.2s cubic-bezier(0.22, 0.82, 0.28, 1),
    filter 1.2s ease;
  will-change: transform;
  filter: drop-shadow(0 12px 20px rgba(0, 0, 0, 0.55));
}

.vlt-leaf.is-open {
  transform: rotateY(-68deg) translateZ(-18px);
  filter: drop-shadow(-14px 20px 28px rgba(0, 0, 0, 0.6)) brightness(0.86);
}

.vlt-stage.is-open .vlt-housing {
  filter: drop-shadow(0 20px 36px rgba(0, 0, 0, 0.7)) brightness(1.08);
}

.vlt-dial,
.vlt-wheel {
  transform-box: view-box;
  transform-origin: 250px 300px;
  transition: transform 0.9s cubic-bezier(0.2, 0.82, 0.26, 1);
}

.vlt-wheel {
  transition-duration: 1.05s;
}

.vlt-bolt {
  transition: transform 0.65s cubic-bezier(0.2, 0.82, 0.26, 1);
}

.vlt-bolt.is-retracted[data-side='top'] {
  transform: translateY(34px);
}

.vlt-bolt.is-retracted[data-side='right'] {
  transform: translateX(-34px);
}

.vlt-bolt.is-retracted[data-side='bottom'] {
  transform: translateY(-34px);
}

.vlt-bolt.is-retracted[data-side='left'] {
  transform: translateX(34px);
}

.vlt-open-plaque {
  position: absolute;
  z-index: 3;
  left: 50%;
  top: 53.5%;
  width: 35%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  border-radius: 50%;
  border: 2px solid var(--vlt-brass);
  background: radial-gradient(circle at 36% 28%, #3a3423, #17150e 48%, #080a08 82%);
  box-shadow:
    inset 0 0 24px rgba(248, 226, 164, 0.25),
    0 0 34px rgba(216, 169, 79, 0.42);
  color: var(--vlt-brass-hi);
  text-align: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.45s ease 0.65s;
}

.vlt-stage.is-open .vlt-open-plaque {
  opacity: 1;
}

.vlt-open-plaque span {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(5px, 0.85vw, 8px);
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #d8b46b;
}

.vlt-open-plaque strong {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(20px, 3.2vw, 38px);
  line-height: 1;
  text-shadow: 0 0 14px rgba(248, 226, 164, 0.55);
}

.vlt-open-plaque small {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(5px, 0.8vw, 8px);
  letter-spacing: 0.12em;
  color: #b79b68;
}

.vlt-vault-label {
  position: relative;
  z-index: 2;
  width: min(100%, 500px);
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding-top: 8px;
  border-top: 1px solid rgba(216, 169, 79, 0.18);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 8px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(201, 181, 140, 0.55);
}

.vlt-console {
  position: relative;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: clamp(18px, 2.6vw, 30px);
  background:
    radial-gradient(120% 100% at 100% 0%, rgba(216, 169, 79, 0.08), transparent 48%),
    linear-gradient(160deg, #1b242b, #12181d 56%, #0f1418);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
}

.vlt-console-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
}

.vlt-step {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--vlt-brass);
}

.vlt-kind {
  display: inline-flex;
  align-items: center;
  padding: 4px 8px;
  border-radius: 5px;
  border: 1px solid rgba(216, 169, 79, 0.34);
  background: rgba(216, 169, 79, 0.13);
  color: #f2d891;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.vlt-question {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(1.24rem, 2.1vw, 1.68rem);
  font-weight: 600;
  line-height: 1.28;
  color: #f9efd9;
  text-wrap: pretty;
}

.vlt-clue {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 12px 7px;
  border-radius: 14px;
  border: 1px solid rgba(216, 169, 79, 0.28);
  background:
    radial-gradient(130% 150% at 50% 0%, rgba(216, 169, 79, 0.1), transparent 56%), #0c1216;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.04),
    inset 0 0 28px rgba(0, 0, 0, 0.35);
}

.vlt-clue-head {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 8px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #bda476;
}

.vlt-clue svg {
  display: block;
  width: 100%;
  height: auto;
  max-height: 176px;
}

.vlt-clue svg text {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-weight: 600;
}

.vlt-form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: stretch;
  row-gap: 9px;
  column-gap: 10px;
  margin-top: 2px;
}

.vlt-form [data-tie-field],
.vlt-form > [data-tie-field] {
  display: contents;
}

.vlt-form > [data-tie-live] {
  position: absolute;
}

.vlt-form .vlt-field {
  display: contents;
}

.vlt-form .vlt-field-label {
  grid-column: 1 / -1;
  grid-row: 1;
}

.vlt-form .vlt-input-wrap {
  grid-column: 1;
  grid-row: 2;
}

.vlt-form > .vlt-submit {
  grid-column: 2;
  grid-row: 2;
}

.vlt-form > .vlt-wrong,
.vlt-form > .vlt-note,
.vlt-form .vlt-wrong {
  grid-column: 1 / -1;
}

.vlt-form .vlt-wrong:empty {
  display: none;
}

.vlt-field-label {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 4px 12px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #c8b382;
}

.vlt-points {
  font-size: 8px;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: #8f7d5d;
}

.vlt-entry {
  display: flex;
  align-items: stretch;
  gap: 10px;
}

.vlt-input-wrap {
  position: relative;
  flex: 1 1 170px;
  min-width: 0;
  display: flex;
  align-items: center;
  border-radius: 11px;
  border: 1px solid rgba(216, 169, 79, 0.45);
  background: #080c0f;
  box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.65);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.vlt-input-wrap:focus-within {
  border-color: var(--vlt-brass-hi);
  box-shadow:
    inset 0 2px 8px rgba(0, 0, 0, 0.65),
    0 0 0 3px rgba(216, 169, 79, 0.22);
}

.vlt-input {
  flex: 1;
  min-width: 0;
  width: 100%;
  border: 0;
  outline: none;
  background: transparent;
  padding: 13px 14px;
  color: #f9efd9;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(18px, 2.1vw, 22px);
  font-weight: 700;
  letter-spacing: 0.03em;
}

.vlt-input::placeholder {
  color: rgba(244, 234, 211, 0.27);
  font-weight: 500;
}

.vlt-unit {
  flex: none;
  padding: 0 14px 0 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #c79c49;
  white-space: nowrap;
}

.vlt-submit {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: 11px;
  border: 1px solid #f4d991;
  background: linear-gradient(180deg, #f8e3a6, #c8943f 48%, #8c5a1f);
  color: #1a1105;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow:
    0 4px 0 #4f320e,
    0 9px 18px rgba(0, 0, 0, 0.38),
    inset 0 1px 0 rgba(255, 255, 255, 0.7);
  transition:
    transform 0.12s ease,
    box-shadow 0.12s ease,
    filter 0.2s ease;
}

.vlt-submit svg,
.vlt-next svg {
  width: 16px;
  height: 16px;
  flex: none;
}

.vlt-submit:hover {
  filter: brightness(1.06);
}

.vlt-submit:active {
  transform: translateY(2px);
  box-shadow:
    0 2px 0 #4f320e,
    0 4px 10px rgba(0, 0, 0, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.55);
}

.vlt-submit:focus-visible,
.vlt-next:focus-visible,
.vlt-replay:focus-visible {
  outline: 2px solid #fff4d0;
  outline-offset: 3px;
}

.vlt-submit:disabled {
  opacity: 0.55;
  cursor: default;
}

.vlt-wrong {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 7px;
  padding: 10px 12px;
  border-left: 3px solid #e07a54;
  border-radius: 0 9px 9px 0;
  background: rgba(224, 122, 84, 0.11);
  color: #f4c9b8;
  font-size: 12.5px;
  line-height: 1.5;
}

.vlt-wrong strong {
  color: #ffd9c9;
}

.vlt-note {
  margin: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 9.5px;
  line-height: 1.6;
  letter-spacing: 0.03em;
  color: #8c7e66;
}

.vlt-right {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 13px 14px;
  border-radius: 13px;
  border: 1px solid rgba(216, 169, 79, 0.36);
  background: linear-gradient(160deg, rgba(216, 169, 79, 0.14), rgba(216, 169, 79, 0.035)), #11181d;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.045);
}

.vlt-right-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.vlt-explain-title {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(15px, 1.8vw, 18px);
  font-weight: 600;
  color: #f8ebcd;
}

.vlt-award {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  background: #f4d78e;
  color: #1a1205;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.06em;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
}

.vlt-steps {
  margin: 0;
  padding-left: 19px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  color: #ddd2ba;
  font-size: 12.5px;
  line-height: 1.52;
}

.vlt-steps li::marker {
  color: var(--vlt-brass);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 700;
}

.vlt-next,
.vlt-replay {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 13px 18px;
  border-radius: 11px;
  border: 1px solid #f4d991;
  background: linear-gradient(180deg, #f8e3a6, #c8943f 48%, #8c5a1f);
  color: #1a1105;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow:
    0 4px 0 #4f320e,
    0 9px 18px rgba(0, 0, 0, 0.34),
    inset 0 1px 0 rgba(255, 255, 255, 0.7);
  transition:
    transform 0.12s ease,
    box-shadow 0.12s ease,
    filter 0.2s ease;
}

.vlt-next:hover,
.vlt-replay:hover {
  filter: brightness(1.06);
}

.vlt-next:active,
.vlt-replay:active {
  transform: translateY(2px);
  box-shadow:
    0 2px 0 #4f320e,
    0 4px 10px rgba(0, 0, 0, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.55);
}

.vlt-final {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.vlt-final-title {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(1.45rem, 2.5vw, 2rem);
  font-weight: 600;
  line-height: 1.12;
  color: #f9efd9;
}

.vlt-final-score {
  display: flex;
  align-items: baseline;
  gap: 8px;
  color: var(--vlt-brass-hi);
}

.vlt-final-score strong {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(54px, 7vw, 80px);
  line-height: 0.95;
  letter-spacing: -0.02em;
  text-shadow: 0 0 26px rgba(248, 226, 164, 0.3);
}

.vlt-final-score span {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 14px;
  font-weight: 600;
  color: #b79f6f;
}

.vlt-rating {
  margin: 0;
  align-self: flex-start;
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid rgba(216, 169, 79, 0.4);
  background: rgba(216, 169, 79, 0.12);
  color: #f4da97;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.vlt-breakdown {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.vlt-breakdown li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 11px;
  border-radius: 10px;
  border: 1px solid rgba(216, 169, 79, 0.2);
  background: rgba(8, 12, 15, 0.5);
}

.vlt-bd-no {
  flex: none;
  width: 22px;
  height: 22px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid rgba(216, 169, 79, 0.4);
  color: var(--vlt-brass);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 9px;
  font-weight: 700;
}

.vlt-bd-copy {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.vlt-bd-copy strong {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #f2e7cf;
}

.vlt-bd-copy small {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 9px;
  letter-spacing: 0.03em;
  color: #958569;
}

.vlt-breakdown b {
  flex: none;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  color: var(--vlt-brass-hi);
}

.vlt-final-note {
  margin: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 9.5px;
  line-height: 1.6;
  color: #8c7e66;
}

@media (max-width: 900px) {
  .vlt-body {
    grid-template-columns: minmax(0, 1fr);
  }

  .vlt-vault {
    border-right: 0;
    border-bottom: 1px solid rgba(216, 169, 79, 0.22);
    padding: 16px 12px 10px;
  }

  .vlt-door-wrap {
    width: min(100%, 440px);
  }

  .vlt-console {
    min-height: 420px;
  }

  .vlt-clue svg {
    max-height: none;
  }
}

@media (max-width: 520px) {
  .vlt-stage {
    border-radius: 16px;
  }

  .vlt-top {
    padding: 12px;
    gap: 10px;
  }

  .vlt-seal {
    width: 34px;
    height: 34px;
  }

  .vlt-chip {
    padding: 6px 9px;
    font-size: 9px;
    gap: 6px;
  }

  .vlt-reset {
    padding: 6px 10px;
    font-size: 9px;
  }

  .vlt-console {
    padding: 15px 12px 18px;
    gap: 12px;
  }

  .vlt-question {
    font-size: 1.16rem;
  }

  .vlt-entry {
    flex-direction: column;
  }

  .vlt-input-wrap {
    flex: none;
    width: 100%;
  }

  .vlt-submit {
    width: 100%;
  }

  .vlt-vault-label {
    font-size: 7px;
    letter-spacing: 0.12em;
  }

  .vlt-open-plaque {
    width: 38%;
  }

  .vlt-open-plaque strong {
    font-size: 1.7rem;
  }
}

@media (max-width: 360px) {
  .vlt-brand {
    gap: 9px;
  }

  .vlt-kicker {
    font-size: 8px;
    letter-spacing: 0.14em;
  }

  .vlt-title {
    font-size: 18px;
  }

  .vlt-chip {
    padding: 5px 8px;
  }

  .vlt-points {
    letter-spacing: 0.02em;
  }
}

@media (prefers-reduced-motion: reduce) {
  .vlt-stage *,
  .vlt-stage *::before,
  .vlt-stage *::after {
    transition-duration: 0.001ms;
    transition-delay: 0ms;
    animation-duration: 0.001ms;
    animation-iteration-count: 1;
    scroll-behavior: auto;
  }
}
`;export{e as default};