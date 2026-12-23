var e=`.bp-stage {
  --bp-deep: #072a52;
  --bp-blue: #0b3f72;
  --bp-line: #dcf7ff;
  --bp-cyan: #79e4ff;
  --bp-paper: #f6f2e5;
  --bp-paper-deep: #ebe5d4;
  --bp-ink: #0b3a68;
  --bp-red: #bf3528;
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 0.98fr) minmax(0, 1.02fr);
  overflow: hidden;
  border-radius: 18px;
  background: #0a3b6b;
  color: #dcf7ff;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  box-shadow: 0 24px 60px rgba(5, 27, 53, 0.22);
  box-sizing: border-box;
  isolation: isolate;
}

.bp-stage *,
.bp-stage *::before,
.bp-stage *::after {
  box-sizing: border-box;
}

.bp-sheet {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 24px 27px 18px;
  color: var(--bp-line);
  background-color: var(--bp-blue);
  background-image:
    radial-gradient(circle at 18% 12%, rgba(121, 228, 255, 0.2), transparent 42%),
    radial-gradient(circle at 86% 84%, rgba(5, 28, 55, 0.42), transparent 48%),
    linear-gradient(rgba(191, 233, 255, 0.085) 1px, transparent 1px),
    linear-gradient(90deg, rgba(191, 233, 255, 0.085) 1px, transparent 1px),
    radial-gradient(rgba(5, 29, 57, 0.28) 0.7px, transparent 0.9px);
  background-size:
    auto,
    auto,
    24px 24px,
    24px 24px,
    4px 4px;
  overflow: hidden;
}

.bp-sheet::after {
  content: '';
  position: absolute;
  inset: 11px;
  border: 1px solid rgba(201, 243, 255, 0.36);
  pointer-events: none;
}

.bp-sheet-top {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 9px;
  border-bottom: 1px solid rgba(201, 243, 255, 0.46);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.bp-hero {
  position: relative;
  z-index: 1;
  margin-top: 13px;
}

.bp-kicker {
  display: block;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--bp-cyan);
}

.bp-title {
  display: flex;
  flex-direction: column;
  margin: 3px 0 6px;
  color: #effcff;
  font-size: clamp(48px, 6.4vw, 76px);
  font-weight: 800;
  font-stretch: condensed;
  letter-spacing: -0.06em;
  line-height: 0.78;
  text-transform: uppercase;
}

.bp-title span {
  color: var(--bp-cyan);
  margin-left: 0.42em;
}

.bp-lede {
  max-width: 39ch;
  margin: 0;
  color: rgba(220, 247, 255, 0.76);
  font-size: 11.5px;
  line-height: 1.45;
}

.bp-plan-card {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  margin-top: 12px;
  border: 1px solid rgba(201, 243, 255, 0.42);
  background: rgba(6, 34, 65, 0.36);
}

.bp-plan-head {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 10px;
  border-bottom: 1px dashed rgba(201, 243, 255, 0.38);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.bp-plan-room {
  color: #f0fcff;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bp-plan-wrap {
  flex: 1;
  min-height: 0;
  height: clamp(190px, 28vw, 292px);
  padding: 2px 4px 0;
}

.bp-plan-svg {
  display: block;
  width: 100%;
  height: 100%;
}

.bp-plan-name {
  fill: #b9eeff;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 9px;
  letter-spacing: 0.1em;
  opacity: 0.75;
}

.bp-dim-text {
  fill: #dcf7ff;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.bp-scale-text {
  fill: #bfe9ff;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 9px;
}

.bp-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid rgba(201, 243, 255, 0.42);
}

.bp-stats div {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 7px 10px 8px;
  border-right: 1px solid rgba(201, 243, 255, 0.22);
  min-width: 0;
}

.bp-stats div:last-child {
  border-right: none;
}

.bp-stats span {
  color: rgba(191, 233, 255, 0.65);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 7.5px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.bp-stats strong {
  color: #f0fcff;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}

.bp-sheet-foot {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-top: 11px;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 7.5px;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: rgba(191, 233, 255, 0.58);
}

.bp-desk {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  padding: 24px 26px 17px;
  color: var(--bp-ink);
  background-color: var(--bp-paper);
  background-image:
    linear-gradient(rgba(11, 63, 114, 0.065) 1px, transparent 1px),
    linear-gradient(90deg, rgba(11, 63, 114, 0.065) 1px, transparent 1px),
    radial-gradient(rgba(11, 63, 114, 0.1) 0.6px, transparent 0.8px);
  background-size:
    22px 22px,
    22px 22px,
    4px 4px;
}

.bp-desk-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
}

.bp-desk-kicker {
  display: block;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(11, 58, 104, 0.62);
}

.bp-desk-head h3 {
  margin: 2px 0 0;
  color: var(--bp-ink);
  font-size: 25px;
  font-weight: 800;
  font-stretch: condensed;
  letter-spacing: -0.03em;
  line-height: 1;
  text-transform: uppercase;
}

.bp-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  margin-top: 2px;
  padding: 5px 9px 5px 7px;
  border: 1px solid rgba(11, 58, 104, 0.55);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.35);
  color: var(--bp-ink);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    background 160ms ease,
    color 160ms ease,
    border-color 160ms ease;
}

.bp-toggle:hover {
  border-color: var(--bp-ink);
  background: rgba(121, 228, 255, 0.25);
}

.bp-toggle.is-on {
  background: var(--bp-ink);
  border-color: var(--bp-ink);
  color: #effcff;
}

.bp-toggle-track {
  position: relative;
  display: inline-block;
  width: 25px;
  height: 13px;
  border: 1px solid currentColor;
  border-radius: 999px;
  opacity: 0.75;
}

.bp-toggle-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
  transition: transform 160ms ease;
}

.bp-toggle.is-on .bp-toggle-knob {
  transform: translateX(12px);
}

.bp-toggle-state {
  opacity: 0.62;
  min-width: 17px;
}

.bp-grid-shell {
  container-type: inline-size;
  position: relative;
  flex: 1;
  min-height: 0;
  min-width: 0;
}

.bp-guides {
  position: absolute;
  inset: 14px 16px 91px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  opacity: 0;
  transform: translateY(4px);
  transition:
    opacity 180ms ease,
    transform 180ms ease;
  pointer-events: none;
  z-index: 0;
}

.bp-grid-shell.is-guides .bp-guides {
  opacity: 1;
  transform: translateY(0);
}

.bp-guide-column {
  position: relative;
  min-height: 0;
  border-left: 1px dashed rgba(3, 105, 161, 0.52);
  border-right: 1px dashed rgba(3, 105, 161, 0.52);
  background: repeating-linear-gradient(
    180deg,
    rgba(0, 157, 214, 0.12) 0 1px,
    transparent 1px 22px
  );
}

.bp-guide-column i {
  position: absolute;
  top: 4px;
  left: 5px;
  color: rgba(3, 88, 138, 0.7);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 7.5px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.bp-form {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.bp-form [data-tie-grid] {
  display: grid;
  gap: 12px;
  padding: 14px 16px 16px;
  align-content: start;
}

.bp-form [data-tie-field] {
  min-width: 0;
}

.bp-frame {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
  min-height: 100%;
  padding: 9px 10px 15px;
  border: 1.5px solid var(--bp-ink);
  border-radius: 2px;
  background: #faf7ec;
  color: var(--bp-ink);
  box-shadow: 3px 3px 0 rgba(11, 63, 114, 0.15);
  transition:
    background 160ms ease,
    border-color 160ms ease,
    box-shadow 160ms ease;
}

.bp-grid-shell.is-guides .bp-frame {
  background: rgba(250, 247, 236, 0.82);
}

.bp-frame::after {
  content: '';
  position: absolute;
  left: 7px;
  right: 7px;
  bottom: 4px;
  height: 6px;
  background-image:
    repeating-linear-gradient(90deg, rgba(11, 58, 104, 0.62) 0 1px, transparent 1px 5px),
    repeating-linear-gradient(90deg, rgba(11, 58, 104, 0.62) 0 1px, transparent 1px 25px);
  background-size:
    5px 3px,
    25px 6px;
  background-position:
    left bottom,
    left bottom;
  background-repeat: repeat-x;
  opacity: 0.5;
  pointer-events: none;
}

.bp-frame[data-invalid='true'] {
  border-color: var(--bp-red);
  box-shadow: 3px 3px 0 rgba(191, 53, 40, 0.22);
}

.bp-frame[data-invalid='true']::after {
  opacity: 0.35;
}

.bp-frame-head {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.bp-frame-index {
  display: inline-grid;
  place-items: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  border: 1px solid var(--bp-ink);
  border-radius: 50%;
  background: var(--bp-ink);
  color: #f4fcff;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 7.5px;
  font-weight: 700;
}

.bp-label {
  flex: 1;
  min-width: 0;
  color: var(--bp-ink);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 1.25;
  text-transform: uppercase;
}

.bp-frame-tick {
  flex: 1;
  max-width: 44px;
  height: 6px;
  background: repeating-linear-gradient(90deg, rgba(11, 58, 104, 0.45) 0 1px, transparent 1px 5px);
}

.bp-desc {
  margin: 0;
  color: rgba(11, 58, 104, 0.62);
  font-size: 9.5px;
  line-height: 1.35;
}

.bp-control {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  margin-top: auto;
  min-width: 0;
}

.bp-input {
  display: block;
  width: 100%;
  min-width: 0;
  border: 0;
  border-bottom: 1.5px solid rgba(11, 58, 104, 0.8);
  border-radius: 0;
  outline: none;
  background: transparent;
  color: var(--bp-deep);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  padding: 4px 1px 5px;
  appearance: none;
  transition:
    background 140ms ease,
    border-color 140ms ease,
    box-shadow 140ms ease;
}

.bp-input::placeholder {
  color: rgba(11, 58, 104, 0.34);
  font-size: 0.82em;
}

.bp-input:focus {
  border-bottom-color: #067fbe;
  background: rgba(121, 228, 255, 0.19);
  box-shadow: 0 2px 0 #067fbe;
}

.bp-input[aria-invalid='true'] {
  border-bottom-color: var(--bp-red);
}

.bp-input-number {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.01em;
  font-variant-numeric: tabular-nums;
  padding-right: 4px;
}

.bp-input-number::-webkit-outer-spin-button,
.bp-input-number::-webkit-inner-spin-button {
  appearance: none;
  margin: 0;
}

.bp-measure-wrap {
  display: flex;
  align-items: baseline;
  gap: 5px;
  min-width: 0;
}

.bp-unit {
  flex-shrink: 0;
  color: rgba(11, 58, 104, 0.66);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 700;
}

.bp-select-wrap {
  position: relative;
  min-width: 0;
}

.bp-select {
  padding-right: 20px;
  cursor: pointer;
}

.bp-select-caret {
  position: absolute;
  right: 3px;
  top: 50%;
  transform: translateY(-58%);
  color: rgba(11, 58, 104, 0.75);
  font-size: 14px;
  line-height: 1;
  pointer-events: none;
}

.bp-textarea {
  min-height: 48px;
  padding: 6px 7px;
  border: 1px solid rgba(11, 58, 104, 0.38);
  background: rgba(255, 255, 255, 0.38);
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 11px;
  line-height: 1.4;
  resize: vertical;
}

.bp-textarea:focus {
  background: rgba(255, 255, 255, 0.62);
}

.bp-error {
  margin-top: 1px;
}

.bp-error:empty {
  display: none;
}

.bp-measure-error {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  margin: 2px 0 0;
  padding: 4px 6px;
  border-left: 2px solid var(--bp-red);
  background: rgba(191, 53, 40, 0.08);
  color: #9e261c;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 9px;
  line-height: 1.35;
}

.bp-measure-tag {
  flex-shrink: 0;
  margin-top: 1px;
  padding: 1px 3px;
  border: 1px solid currentColor;
  font-size: 6.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.bp-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 9px;
  padding: 0 2px;
}

.bp-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 40px;
  padding: 0 16px;
  border: 1.5px solid var(--bp-ink);
  border-radius: 2px;
  background: var(--bp-ink);
  color: #f4fcff;
  box-shadow: 4px 4px 0 rgba(11, 63, 114, 0.2);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    transform 140ms ease,
    box-shadow 140ms ease,
    background 140ms ease;
}

.bp-submit svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: square;
}

.bp-submit:hover {
  background: #12548e;
  transform: translate(-1px, -1px);
  box-shadow: 5px 5px 0 rgba(11, 63, 114, 0.2);
}

.bp-submit:disabled {
  opacity: 0.55;
  cursor: default;
  transform: none;
}

.bp-clear {
  min-height: 40px;
  padding: 0 12px;
  border: 1px dashed rgba(11, 58, 104, 0.55);
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.35);
  color: var(--bp-ink);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    background 140ms ease,
    border-color 140ms ease;
}

.bp-clear:hover {
  border-color: var(--bp-ink);
  background: rgba(121, 228, 255, 0.22);
}

.bp-fineprint {
  margin: 0;
  padding: 0 2px;
  color: rgba(11, 58, 104, 0.56);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8px;
  line-height: 1.4;
  letter-spacing: 0.03em;
}

.bp-issued {
  position: relative;
  flex: 1;
  min-width: 0;
  padding: 20px 20px 18px;
  border: 1.5px solid var(--bp-ink);
  background: #faf7ec;
  box-shadow: 5px 5px 0 rgba(11, 63, 114, 0.18);
  animation: bp-rise 220ms ease both;
  overflow: hidden;
}

.bp-issued:focus-visible {
  outline: 2px solid var(--example-focus, #067fbe);
  outline-offset: 4px;
}

.bp-issued::after {
  content: 'ISSUED';
  position: absolute;
  right: -8px;
  bottom: 26px;
  transform: rotate(-8deg);
  border: 2px double rgba(11, 63, 114, 0.16);
  padding: 3px 8px;
  color: rgba(11, 63, 114, 0.14);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 30px;
  font-weight: 800;
  letter-spacing: 0.08em;
  pointer-events: none;
}

.bp-issued-head {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(11, 58, 104, 0.35);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.11em;
  text-transform: uppercase;
}

.bp-issued-code {
  color: var(--bp-red);
}

.bp-issued-kicker {
  margin: 15px 0 3px;
  color: rgba(11, 58, 104, 0.58);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.bp-issued-title {
  margin: 0 0 14px;
  color: var(--bp-deep);
  font-size: 34px;
  font-weight: 800;
  font-stretch: condensed;
  letter-spacing: -0.03em;
  line-height: 0.95;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}

.bp-issued-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: rgba(11, 58, 104, 0.2);
  border: 1px solid rgba(11, 58, 104, 0.2);
}

.bp-issued-grid div {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 8px 9px;
  background: #faf7ec;
  min-width: 0;
}

.bp-issued-grid span {
  color: rgba(11, 58, 104, 0.55);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 0.11em;
  text-transform: uppercase;
}

.bp-issued-grid strong {
  color: var(--bp-deep);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.bp-issued-note {
  position: relative;
  z-index: 1;
  margin: 13px 0 16px;
  padding-top: 10px;
  border-top: 1px dashed rgba(11, 58, 104, 0.34);
  color: rgba(11, 58, 104, 0.72);
  font-size: 11px;
  line-height: 1.45;
}

.bp-again {
  position: relative;
  z-index: 1;
  min-height: 38px;
  padding: 0 14px;
  border: 1.5px solid var(--bp-ink);
  border-radius: 2px;
  background: transparent;
  color: var(--bp-ink);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    background 140ms ease,
    color 140ms ease;
}

.bp-again:hover {
  background: var(--bp-ink);
  color: #f4fcff;
}

.bp-desk-foot {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px dashed rgba(11, 63, 114, 0.28);
  color: rgba(11, 58, 104, 0.5);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 7.5px;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

@keyframes bp-rise {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 920px) {
  .bp-stage {
    grid-template-columns: minmax(0, 1fr);
  }

  .bp-sheet {
    min-height: 480px;
  }

  .bp-plan-wrap {
    height: clamp(210px, 46vw, 310px);
  }
}

@container (max-width: 29.999rem) {
  .bp-guides {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .bp-guide-column:nth-child(n + 3) {
    display: none;
  }
}

@media (max-width: 640px) {
  .bp-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .bp-stats div:nth-child(2) {
    border-right: none;
  }

  .bp-stats div:nth-child(-n + 2) {
    border-bottom: 1px solid rgba(201, 243, 255, 0.22);
  }
}

@media (max-width: 520px) {
  .bp-sheet,
  .bp-desk {
    padding-left: 17px;
    padding-right: 17px;
  }

  .bp-title {
    font-size: 54px;
  }

  .bp-plan-wrap {
    height: 220px;
  }

  .bp-desk-head {
    flex-wrap: wrap;
    gap: 8px;
  }

  .bp-desk-head h3 {
    font-size: 23px;
  }

  .bp-issued-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .bp-issued-title {
    font-size: 28px;
  }
}

@media (max-width: 380px) {
  .bp-sheet {
    padding: 20px 14px 15px;
  }

  .bp-desk {
    padding: 20px 14px 15px;
  }

  .bp-sheet-top,
  .bp-sheet-foot,
  .bp-desk-foot {
    font-size: 7px;
    gap: 6px;
  }

  .bp-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .bp-submit,
  .bp-clear {
    width: 100%;
  }

  .bp-plan-head {
    flex-direction: column;
    gap: 3px;
  }

  .bp-issued {
    padding: 15px 13px 14px;
  }

  .bp-issued::after {
    font-size: 22px;
    bottom: 54px;
  }

  .bp-stats strong {
    font-size: 11px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bp-stage *,
  .bp-stage *::before,
  .bp-stage *::after {
    transition: none;
    animation: none;
  }
}
.bp-frame:focus-within .bp-frame-index {
  color: var(--bp-red);
}
.bp-frame:focus-within .bp-frame-tick {
  background: var(--bp-red);
}
.bp-toggle-state {
  font-variant-numeric: tabular-nums;
  min-inline-size: 3ch;
}
`;export{e as default};