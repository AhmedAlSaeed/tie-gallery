var e=`.rbt-stage {
  --rbt-ink: #3d485d;
  --rbt-ink-deep: #283248;
  --rbt-cream: #fffaf0;
  --rbt-paper: #fff7ea;
  --rbt-linen: #f7e6d4;
  --rbt-line: #d9c7b6;
  --rbt-coral: #f08a72;
  --rbt-coral-deep: #c05a45;
  --rbt-mint: #9fe0c8;
  --rbt-butter: #ffe08f;
  --rbt-lilac: #cbb8ee;
  --rbt-muted: #625044;
  width: 100%;
  max-width: 1100px;
  min-width: 0;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
  overflow: hidden;
  border-radius: 30px;
  border: 1px solid rgba(61, 72, 93, 0.14);
  background: var(--rbt-paper);
  color: var(--rbt-ink);
  font-family: 'Avenir Next', 'Trebuchet MS', ui-rounded, system-ui, sans-serif;
  box-shadow:
    0 28px 64px rgba(91, 58, 37, 0.24),
    0 2px 0 rgba(255, 255, 255, 0.75) inset;
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
}

.rbt-stage *,
.rbt-stage *::before,
.rbt-stage *::after {
  box-sizing: border-box;
}

.rbt-workshop {
  min-width: 0;
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 24px 24px 16px;
  background:
    radial-gradient(420px 360px at 16% 8%, rgba(255, 224, 143, 0.45), transparent 70%),
    radial-gradient(380px 340px at 92% 76%, rgba(203, 184, 238, 0.28), transparent 72%),
    repeating-linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.28) 0 12px,
      rgba(255, 255, 255, 0) 12px 24px
    ),
    linear-gradient(168deg, #f9e2c7 0%, #f4d3b7 100%);
  isolation: isolate;
}

.rbt-workshop::before {
  content: '';
  position: absolute;
  inset: 12px;
  border: 1.5px solid rgba(61, 72, 93, 0.16);
  border-radius: 22px;
  pointer-events: none;
}

.rbt-workshop-head {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}

.rbt-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.rbt-brand-mark {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border-radius: 14px;
  background: var(--rbt-coral);
  border: 2.5px solid var(--rbt-ink);
  box-shadow: 0 3px 0 rgba(61, 72, 93, 0.22);
}

.rbt-brand-mark svg {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: var(--rbt-cream);
  stroke-width: 2.4;
  stroke-linecap: round;
}

.rbt-brand > span:last-child {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.rbt-brand strong {
  font-size: 15px;
  font-weight: 800;
  letter-spacing: -0.01em;
  line-height: 1.1;
  color: var(--rbt-ink);
}

.rbt-brand small {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--rbt-muted);
}

.rbt-power {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px 6px 12px;
  border-radius: 999px;
  background: rgba(255, 250, 240, 0.78);
  border: 2px solid rgba(61, 72, 93, 0.2);
  box-shadow: 0 2px 0 rgba(61, 72, 93, 0.08);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--rbt-muted);
}

.rbt-power-label {
  color: var(--rbt-muted);
}

.rbt-power-pips {
  display: inline-flex;
  gap: 4px;
}

.rbt-power-pips i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #e4d1bd;
  border: 1.5px solid rgba(61, 72, 93, 0.35);
  transition:
    background 0.35s ease,
    box-shadow 0.35s ease;
}

.rbt-power-pips i.is-on {
  background: var(--rbt-butter);
  box-shadow: 0 0 8px rgba(255, 208, 95, 0.9);
}

.rbt-power strong {
  font-size: 10px;
  font-weight: 800;
  color: var(--rbt-ink);
}

.rbt-robot-wrap {
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  margin: 4px -4px 0;
}

.rbt-robot {
  display: block;
  width: 100%;
  max-width: 540px;
  height: auto;
  overflow: visible;
}

.rbt-robot text {
  font-family: inherit;
}

.rbt-bench-caption {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: fit-content;
  max-width: 100%;
  margin: 6px auto 0;
  padding: 7px 13px;
  border-radius: 999px;
  border: 1.5px solid rgba(61, 72, 93, 0.16);
  background: rgba(255, 250, 240, 0.7);
  font-size: 11.5px;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
  color: #765540;
}

.rbt-caption-dot {
  width: 7px;
  height: 7px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--rbt-coral);
  box-shadow: 0 0 0 3px rgba(240, 138, 114, 0.2);
}

.rbt-robot-body {
  transform-box: fill-box;
  transform-origin: center bottom;
  animation: rbt-bob 5.2s ease-in-out infinite;
}

.rbt-eye {
  transform-box: fill-box;
  transform-origin: center;
  animation: rbt-blink 5.6s ease-in-out infinite;
}

.rbt-eye-sparkle {
  opacity: 0;
  transition: opacity 0.35s ease;
}

.rbt-stage[data-won='true'] .rbt-eye-sparkle {
  opacity: 1;
}

.rbt-eyes-closed {
  opacity: 0;
  transition: opacity 0.35s ease;
}

.rbt-eyes-open {
  opacity: 1;
  transition: opacity 0.35s ease;
}

.rbt-stage[data-stage='0'] .rbt-eyes-open {
  opacity: 0;
}

.rbt-stage[data-stage='0'] .rbt-eyes-closed {
  opacity: 1;
}

.rbt-mouth {
  opacity: 0;
  transition: opacity 0.25s ease;
}

.rbt-stage[data-stage='0'] .rbt-mouth-rest {
  opacity: 1;
}

.rbt-stage[data-stage='1'] .rbt-mouth-smile,
.rbt-stage[data-stage='2'] .rbt-mouth-smile {
  opacity: 1;
}

.rbt-stage[data-won='true'] .rbt-mouth-smile {
  opacity: 0;
}

.rbt-stage[data-won='true'] .rbt-mouth-joy {
  opacity: 1;
}

.rbt-cheek {
  opacity: 0.12;
  transition: opacity 0.4s ease;
}

.rbt-stage[data-stage='1'] .rbt-cheek,
.rbt-stage[data-stage='2'] .rbt-cheek {
  opacity: 0.58;
}

.rbt-stage[data-won='true'] .rbt-cheek {
  opacity: 0.86;
}

.rbt-core-glow {
  opacity: 0.05;
  transition: opacity 0.7s ease;
}

.rbt-stage[data-stage='1'] .rbt-core-glow {
  opacity: 0.24;
}

.rbt-stage[data-stage='2'] .rbt-core-glow {
  opacity: 0.42;
}

.rbt-stage[data-stage='3'] .rbt-core-glow {
  opacity: 0.62;
}

.rbt-bulb-glow {
  opacity: 0.03;
  transition: opacity 0.6s ease;
}

.rbt-stage[data-stage='1'] .rbt-bulb-glow {
  opacity: 0.35;
}

.rbt-stage[data-stage='2'] .rbt-bulb-glow {
  opacity: 0.58;
}

.rbt-stage[data-stage='3'] .rbt-bulb-glow {
  opacity: 0.9;
  animation: rbt-bulb-pulse 1.9s ease-in-out infinite alternate;
}

.rbt-wire {
  opacity: 0.26;
  transition:
    opacity 0.55s ease,
    filter 0.55s ease;
}

.rbt-wire.is-live {
  opacity: 1;
  filter: drop-shadow(0 0 3px rgba(255, 230, 150, 0.9));
}

.rbt-trace {
  opacity: 0.24;
  transition:
    opacity 0.5s ease,
    filter 0.5s ease;
}

.rbt-trace.is-live {
  opacity: 1;
  filter: drop-shadow(0 0 3px rgba(255, 230, 150, 0.85));
}

.rbt-led {
  transition:
    fill 0.4s ease,
    filter 0.4s ease;
}

.rbt-led.is-live {
  fill: var(--rbt-butter);
  filter: drop-shadow(0 0 5px rgba(255, 220, 120, 0.95));
}

.rbt-spark {
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  transition: opacity 0.5s ease;
}

.rbt-spark.is-on {
  opacity: 1;
  animation: rbt-sparkle 3s ease-in-out infinite;
}

.rbt-spark.spark-2.is-on {
  animation-delay: 0.7s;
}

.rbt-spark.spark-3.is-on {
  animation-delay: 0.3s;
}

.rbt-spark.spark-4.is-on {
  animation-delay: 1.1s;
}

.rbt-arm-wave {
  transform-box: view-box;
  transform-origin: 387px 310px;
  transition: transform 0.35s cubic-bezier(0.3, 1.4, 0.5, 1);
}

.rbt-stage[data-won='true'] .rbt-arm-wave {
  transform: rotate(-105deg);
  animation: rbt-wave 1.1s ease-in-out infinite alternate;
}

.rbt-stars-win {
  opacity: 0;
  transition: opacity 0.35s ease;
}

.rbt-stage[data-won='true'] .rbt-stars-win {
  opacity: 1;
}

.rbt-stars-win path {
  transform-box: fill-box;
  transform-origin: center;
  animation: rbt-sparkle 1.8s ease-in-out infinite;
}

.rbt-stars-win path:nth-child(2) {
  animation-delay: 0.3s;
}

.rbt-stars-win path:nth-child(3) {
  animation-delay: 0.6s;
}

.rbt-panel {
  min-width: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 128px;
  grid-auto-flow: row dense;
  align-items: stretch;
  row-gap: 13px;
  column-gap: 9px;
  padding: 29px 32px 30px;
  background:
    radial-gradient(rgba(61, 72, 93, 0.05) 0.7px, transparent 0.8px),
    linear-gradient(180deg, #fffdf7 0%, #fbf3e7 100%);
  background-size:
    14px 14px,
    100% 100%;
  border-left: 2px solid rgba(61, 72, 93, 0.12);
}

.rbt-panel > [data-tie-live] {
  position: absolute;
}

.rbt-panel > :not([data-tie-live]) {
  grid-column: 1 / -1;
}

.rbt-panel > [data-tie-field] {
  min-width: 0;
  grid-column: 1 / -1;
}

.rbt-panel.is-won > [data-tie-field] {
  display: none;
}

.rbt-panel > .rbt-panel-head {
  order: 1;
}

.rbt-panel > .rbt-stages {
  order: 2;
}

.rbt-panel > .rbt-brief,
.rbt-panel > .rbt-win {
  order: 3;
}

.rbt-panel > [data-tie-path='gate'] {
  order: 4;
}

.rbt-panel > [data-tie-path='inputA'] {
  order: 5;
  grid-column: 1;
}

.rbt-panel > [data-tie-path='inputB'] {
  order: 5;
  grid-column: 2;
}

.rbt-panel > .rbt-lamp-card {
  order: 5;
  grid-column: 3;
}

.rbt-panel > .rbt-truth {
  order: 6;
}

.rbt-panel > .rbt-feedback {
  order: 7;
}

.rbt-panel > .rbt-hint-note {
  order: 8;
}

.rbt-panel > .rbt-actions {
  order: 9;
}

.rbt-switch {
  height: 100%;
}

.rbt-switch [data-slot='field-control'] {
  display: block;
}

.rbt-switch [data-slot='field-error']:empty {
  display: none;
}

.rbt-field-error {
  min-height: 0;
  margin: 5px 0 0;
  font-size: 10.5px;
  font-weight: 600;
  line-height: 1.35;
  color: #973c2e;
}

.rbt-field-error:empty {
  display: none;
}

.rbt-gate-field legend {
  margin-bottom: 7px;
}

.rbt-panel-head {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.rbt-kicker {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--rbt-coral-deep);
}

.rbt-panel-head h2 {
  margin: 0;
  font-size: clamp(26px, 3.2vw, 34px);
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.02;
  color: var(--rbt-ink);
}

.rbt-sub {
  margin: 2px 0 0;
  max-width: 44ch;
  font-size: 13px;
  line-height: 1.5;
  color: var(--rbt-muted);
}

.rbt-stages {
  list-style: none;
  margin: 0;
  padding: 5px;
  display: flex;
  gap: 5px;
  border-radius: 15px;
  border: 2px solid rgba(61, 72, 93, 0.1);
  background: var(--rbt-linen);
}

.rbt-stage-step {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 7px;
  border-radius: 10px;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.01em;
  color: #614d40;
  transition:
    background 0.25s ease,
    color 0.25s ease;
}

.rbt-stage-step > span:last-child {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.rbt-step-dot {
  width: 21px;
  height: 21px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1.8px solid #d4c0ad;
  background: var(--rbt-cream);
  font-size: 10px;
  font-weight: 800;
  color: #614d40;
  transition:
    background 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease;
}

.rbt-stage-step.is-current {
  background: var(--rbt-cream);
  color: var(--rbt-ink);
  box-shadow: 0 2px 0 rgba(61, 72, 93, 0.09);
}

.rbt-stage-step.is-current .rbt-step-dot {
  background: var(--rbt-butter);
  border-color: var(--rbt-ink);
  color: var(--rbt-ink);
}

.rbt-stage-step.is-done {
  color: #3f7265;
}

.rbt-stage-step.is-done .rbt-step-dot {
  background: var(--rbt-mint);
  border-color: #4f9a86;
  color: #1f5447;
}

.rbt-brief {
  padding: 11px 14px 12px;
  border-radius: 14px;
  border: 2px solid rgba(61, 72, 93, 0.13);
  border-left: 5px solid var(--rbt-coral);
  background: #fff2df;
}

.rbt-system-tag {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: #973c2e;
}

.rbt-system-tag i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--rbt-coral);
  box-shadow: 0 0 0 3px rgba(240, 138, 114, 0.22);
}

.rbt-brief p {
  margin: 5px 0 0;
  font-size: 13px;
  line-height: 1.5;
  color: #465066;
}

.rbt-gates {
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
}

.rbt-gates legend {
  padding: 0;
  margin-bottom: 7px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: var(--rbt-muted);
}

.rbt-gate-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.rbt-gate {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 9px 9px 9px 10px;
  border-radius: 15px;
  border: 2px solid var(--rbt-line);
  background: var(--rbt-cream);
  box-shadow: 0 3px 0 rgba(61, 72, 93, 0.08);
  cursor: pointer;
  transition:
    transform 0.16s ease,
    border-color 0.16s ease,
    background 0.16s ease,
    box-shadow 0.16s ease;
}

.rbt-gate:hover {
  transform: translateY(-1px);
  border-color: #b8a48f;
  box-shadow: 0 4px 0 rgba(61, 72, 93, 0.1);
}

.rbt-gate input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.rbt-gate:focus-within {
  outline: 3px solid #3d6bb3;
  outline-offset: 2px;
}

.rbt-gate-glyph {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 11px;
  border: 2px solid var(--rbt-ink);
  font-size: 18px;
  font-weight: 800;
  line-height: 1;
  color: var(--rbt-ink);
}

.rbt-gate:nth-child(1) .rbt-gate-glyph {
  background: #c9eddd;
}

.rbt-gate:nth-child(2) .rbt-gate-glyph {
  background: #ffe3a0;
}

.rbt-gate:nth-child(3) .rbt-gate-glyph {
  background: #d8c8f3;
}

.rbt-gate-copy {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.rbt-gate-copy strong {
  font-size: 13.5px;
  font-weight: 800;
  letter-spacing: 0.02em;
  line-height: 1.15;
  color: var(--rbt-ink);
}

.rbt-gate-copy small {
  font-size: 10px;
  font-weight: 600;
  line-height: 1.25;
  color: #614d40;
}

.rbt-gate-check {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  border-radius: 50%;
  border: 2px solid #cdbba8;
  background: transparent;
  transition:
    background 0.18s ease,
    box-shadow 0.18s ease,
    border-color 0.18s ease;
}

.rbt-gate.is-on {
  border-color: var(--rbt-ink);
  transform: translateY(-1px);
  box-shadow: 0 4px 0 rgba(61, 72, 93, 0.2);
}

.rbt-gate:nth-child(1).is-on {
  background: #dff5ea;
}

.rbt-gate:nth-child(2).is-on {
  background: #fff0c8;
}

.rbt-gate:nth-child(3).is-on {
  background: #efe5ff;
}

.rbt-gate.is-on .rbt-gate-check {
  border-color: var(--rbt-ink);
  background: var(--rbt-ink);
  box-shadow: inset 0 0 0 3px var(--rbt-cream);
}

.rbt-bench-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 128px;
  gap: 9px;
  align-items: stretch;
}

.rbt-switch-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  min-width: 0;
}

.rbt-switch {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  padding: 9px 10px 10px;
  border-radius: 15px;
  border: 2px solid var(--rbt-line);
  background: var(--rbt-cream);
  cursor: pointer;
  transition:
    border-color 0.18s ease,
    background 0.18s ease,
    box-shadow 0.18s ease;
}

.rbt-switch:hover {
  border-color: #b8a48f;
}

.rbt-switch:focus-within {
  outline: 3px solid #3d6bb3;
  outline-offset: 2px;
}

.rbt-switch.is-on {
  border-color: var(--rbt-ink);
  background: #fff3d3;
  box-shadow: 0 3px 0 rgba(61, 72, 93, 0.12);
}

.rbt-switch-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
}

.rbt-switch-head strong {
  font-size: 11.5px;
  font-weight: 800;
  color: var(--rbt-ink);
}

.rbt-switch-state {
  padding: 2px 6px;
  border-radius: 999px;
  background: #efe2d4;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: #614d40;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.rbt-switch.is-on .rbt-switch-state {
  background: var(--rbt-butter);
  color: var(--rbt-ink);
}

.rbt-switch input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.rbt-switch-track {
  position: relative;
  display: block;
  width: 100%;
  height: 28px;
  border-radius: 999px;
  border: 2px solid #c7b4a2;
  background: #eadacc;
  transition:
    background 0.2s ease,
    border-color 0.2s ease;
}

.rbt-switch.is-on .rbt-switch-track {
  background: var(--rbt-butter);
  border-color: var(--rbt-ink);
}

.rbt-switch-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fffaf0;
  border: 2px solid #b8a48f;
  box-shadow: 0 1px 2px rgba(61, 72, 93, 0.24);
  transition:
    left 0.2s cubic-bezier(0.3, 1.4, 0.5, 1),
    background 0.2s ease,
    border-color 0.2s ease;
}

.rbt-switch.is-on .rbt-switch-thumb {
  left: calc(100% - 21px);
  background: var(--rbt-ink);
  border-color: var(--rbt-ink);
}

.rbt-lamp-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-width: 0;
  padding: 8px 8px 9px;
  border-radius: 15px;
  border: 2px solid var(--rbt-line);
  background: #f7ebdf;
  text-align: center;
  transition:
    background 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.rbt-lamp-card[data-on='true'] {
  background: #fff6d8;
  border-color: var(--rbt-ink);
  box-shadow: 0 3px 0 rgba(61, 72, 93, 0.12);
}

.rbt-lamp-kicker {
  font-size: 8.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #614d40;
}

.rbt-lamp-face {
  display: grid;
  place-items: center;
  margin: 2px 0;
}

.rbt-lamp-bulb {
  position: relative;
  display: block;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2.5px solid #b6a390;
  background: #e6d5c3;
  transition:
    background 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.rbt-lamp-bulb i {
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: #cdb8a5;
  transition: background 0.25s ease;
}

.rbt-lamp-card[data-on='true'] .rbt-lamp-bulb {
  border-color: var(--rbt-ink);
  background: #ffecc0;
  box-shadow: 0 0 14px rgba(255, 214, 102, 0.95);
  animation: rbt-bulb-pulse 1.8s ease-in-out infinite alternate;
}

.rbt-lamp-card[data-on='true'] .rbt-lamp-bulb i {
  background: radial-gradient(circle at 34% 30%, #fffdf0, #ffe078 55%, #f5ad50);
}

.rbt-lamp-card strong {
  font-size: 12px;
  font-weight: 800;
  line-height: 1.15;
  color: var(--rbt-ink);
}

.rbt-lamp-card[data-on='true'] strong {
  color: #a65b1e;
}

.rbt-lamp-card small {
  font-size: 9px;
  font-weight: 700;
  line-height: 1.25;
  color: #614d40;
}

.rbt-truth {
  border-radius: 16px;
  border: 2px solid var(--rbt-line);
  background: var(--rbt-cream);
  overflow: hidden;
}

.rbt-truth-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  background: #fff3e4;
  border-bottom: 1.5px solid #e4d2c0;
}

.rbt-truth-head h3 {
  margin: 0;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--rbt-ink);
}

.rbt-truth-head span {
  font-size: 10px;
  font-weight: 700;
  color: #614d40;
}

.rbt-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: 12px;
}

.rbt-table caption {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

.rbt-table thead th {
  padding: 6px 6px 5px;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: #614d40;
  background: rgba(255, 243, 228, 0.55);
  border-bottom: 1.5px solid #ecddcd;
}

.rbt-table thead th:nth-child(1),
.rbt-table thead th:nth-child(2) {
  width: 13%;
}

.rbt-table tbody td {
  padding: 5px 6px;
  text-align: center;
  font-weight: 800;
  color: #4c566c;
  border-bottom: 1px solid #f0e2d3;
  transition: background 0.2s ease;
}

.rbt-table tbody tr:last-child td {
  border-bottom: 0;
}

.rbt-table tbody tr.is-active td {
  background: #fff1cc;
}

.rbt-table tbody tr.is-active td:first-child {
  box-shadow: inset 3px 0 0 var(--rbt-coral);
}

.rbt-table tbody tr.is-miss td {
  background: #fff0e8;
}

.rbt-table tbody tr.is-miss.is-active td {
  background: #ffe9c4;
}

.rbt-bit {
  display: inline-grid;
  place-items: center;
  min-width: 24px;
  height: 21px;
  padding: 0 5px;
  border-radius: 8px;
  border: 1.5px solid var(--rbt-line);
  background: #f4e9dc;
  color: #614d40;
  font-size: 11px;
  font-weight: 800;
  line-height: 1;
}

.rbt-bit.is-one {
  border-color: #7fc9b4;
  background: #dff5ea;
  color: #265b4e;
}

.rbt-bit.is-empty {
  border-style: dashed;
  background: transparent;
  color: #614d40;
}

.rbt-row-mark {
  display: inline-block;
  min-width: 13px;
  margin-left: 3px;
  font-size: 11.5px;
  font-weight: 800;
  vertical-align: middle;
}

.rbt-table tbody tr.is-match .rbt-row-mark {
  color: #2f9a7e;
}

.rbt-table tbody tr.is-miss .rbt-row-mark {
  color: #d2624e;
}

.rbt-feedback {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 0;
  padding: 9px 11px;
  border-radius: 13px;
  border: 2px solid;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.45;
  animation: rbt-pop 0.24s ease;
}

.rbt-feedback.is-good {
  background: #dff4e9;
  border-color: #8ed3bc;
  color: #2b6555;
}

.rbt-feedback.is-bad {
  background: #ffe8df;
  border-color: #f2a28e;
  color: #934232;
}

.rbt-feedback.is-warn {
  background: #fff1cb;
  border-color: #e8c36b;
  color: #745617;
}

.rbt-feedback-mark {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.6);
  font-size: 11px;
  font-weight: 800;
}

.rbt-hint-note {
  margin: 0;
  padding: 9px 12px;
  border-radius: 13px;
  border: 2px solid #cdb8ee;
  background: #f2e9ff;
  font-size: 12px;
  line-height: 1.45;
  color: #55427a;
  animation: rbt-pop 0.24s ease;
}

.rbt-hint-note strong {
  font-weight: 800;
}

.rbt-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 1px;
}

.rbt-stage button {
  font: inherit;
  cursor: pointer;
}

.rbt-stage button:focus-visible {
  outline: 3px solid #3d6bb3;
  outline-offset: 3px;
}

.rbt-install {
  flex: 1;
  min-height: 44px;
  padding: 11px 16px;
  border-radius: 14px;
  border: 2px solid var(--rbt-ink-deep);
  background: var(--rbt-ink);
  color: #fff8ea;
  font-size: 13px !important;
  font-weight: 800;
  letter-spacing: 0.01em;
  box-shadow: 0 4px 0 #1d2638;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease,
    background 0.18s ease;
}

.rbt-install:hover {
  transform: translateY(-1px);
  background: #33405a;
  box-shadow: 0 5px 0 #1d2638;
}

.rbt-install:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 #1d2638;
}

.rbt-hint-button {
  min-height: 44px;
  padding: 11px 16px;
  border-radius: 14px;
  border: 2px solid #cbb8a6;
  background: var(--rbt-cream);
  color: #5e544c;
  font-size: 12.5px !important;
  font-weight: 800;
  box-shadow: 0 3px 0 rgba(61, 72, 93, 0.1);
  transition:
    transform 0.15s ease,
    background 0.18s ease,
    border-color 0.18s ease;
}

.rbt-hint-button:hover {
  transform: translateY(-1px);
  border-color: #b09a85;
  background: #fff3e2;
}

.rbt-hint-button:active {
  transform: translateY(1px);
}

.rbt-win {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 8px 2px 4px;
  text-align: center;
  animation: rbt-pop 0.4s ease;
}

.rbt-win-badge {
  width: 58px;
  height: 58px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 3px solid var(--rbt-ink);
  background: var(--rbt-butter);
  box-shadow: 0 5px 0 rgba(61, 72, 93, 0.18);
}

.rbt-win-badge svg {
  width: 38px;
  height: 38px;
  fill: var(--rbt-coral);
  stroke: var(--rbt-ink);
  stroke-width: 3;
  stroke-linejoin: round;
  animation: rbt-wiggle 2.8s ease-in-out infinite;
  transform-origin: center;
}

.rbt-win-kicker {
  margin: 4px 0 0;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--rbt-coral-deep);
}

.rbt-win h3 {
  margin: 0;
  font-size: clamp(22px, 2.8vw, 27px);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.05;
  color: var(--rbt-ink);
}

.rbt-win-stars {
  display: flex;
  gap: 4px;
  font-size: 28px;
  line-height: 1;
}

.rbt-win-stars span {
  color: #e3d2c1;
  transition:
    color 0.3s ease,
    transform 0.3s ease;
}

.rbt-win-stars span.is-on {
  color: #ffc247;
  text-shadow: 0 2px 0 rgba(160, 101, 18, 0.18);
  animation: rbt-star-pop 0.5s cubic-bezier(0.3, 1.6, 0.5, 1) both;
}

.rbt-win-stars span.is-on:nth-child(2) {
  animation-delay: 0.1s;
}

.rbt-win-stars span.is-on:nth-child(3) {
  animation-delay: 0.2s;
}

.rbt-win-score {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 6px;
  margin: 2px 0 0;
  color: var(--rbt-muted);
}

.rbt-win-score strong {
  font-size: 40px;
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1;
  color: var(--rbt-ink);
}

.rbt-win-score span {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--rbt-muted);
}

.rbt-win-copy {
  margin: 0;
  max-width: 34ch;
  font-size: 12.5px;
  line-height: 1.5;
  color: #5f5a55;
}

.rbt-win-stats {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 7px;
  margin: 4px 0 2px;
}

.rbt-win-stats div {
  padding: 7px 6px 8px;
  border-radius: 12px;
  border: 2px solid #e2d0bf;
  background: #fff2df;
}

.rbt-win-stats dt {
  font-size: 8.5px;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #614d40;
}

.rbt-win-stats dd {
  margin: 2px 0 0;
  font-size: 15px;
  font-weight: 800;
  color: var(--rbt-ink);
}

.rbt-replay {
  margin-top: 4px;
  min-height: 44px;
  padding: 11px 24px;
  border-radius: 14px;
  border: 2px solid var(--rbt-ink);
  background: var(--rbt-coral);
  color: var(--rbt-ink);
  font-size: 13px !important;
  font-weight: 800;
  box-shadow: 0 4px 0 #bf6654;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease,
    background 0.18s ease;
}

.rbt-replay:hover {
  transform: translateY(-1px);
  background: #ff9d86;
  box-shadow: 0 5px 0 #bf6654;
}

.rbt-replay:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 #bf6654;
}

@keyframes rbt-bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-3px);
  }
}

@keyframes rbt-blink {
  0%,
  43%,
  49%,
  100% {
    transform: scaleY(1);
  }
  46% {
    transform: scaleY(0.08);
  }
}

@keyframes rbt-bulb-pulse {
  from {
    opacity: 0.72;
  }
  to {
    opacity: 1;
  }
}

@keyframes rbt-sparkle {
  0%,
  100% {
    transform: scale(0.82) rotate(-4deg);
    opacity: 0.65;
  }
  50% {
    transform: scale(1.08) rotate(5deg);
    opacity: 1;
  }
}

@keyframes rbt-wave {
  from {
    transform: rotate(-97deg);
  }
  to {
    transform: rotate(-113deg);
  }
}

@keyframes rbt-pop {
  from {
    opacity: 0;
    transform: translateY(5px) scale(0.99);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes rbt-star-pop {
  from {
    transform: scale(0.4) rotate(-16deg);
    opacity: 0;
  }
  to {
    transform: scale(1) rotate(0);
    opacity: 1;
  }
}

@keyframes rbt-wiggle {
  0%,
  100% {
    transform: rotate(-7deg);
  }
  50% {
    transform: rotate(7deg);
  }
}

@media (max-width: 980px) {
  .rbt-stage {
    grid-template-columns: minmax(0, 1fr);
    max-width: 720px;
  }

  .rbt-workshop {
    padding: 20px 22px 8px;
  }

  .rbt-robot {
    max-width: 430px;
  }

  .rbt-panel {
    border-left: 0;
    border-top: 2px solid rgba(61, 72, 93, 0.12);
    padding: 22px 26px 26px;
  }
}

@media (max-width: 620px) {
  .rbt-stage {
    border-radius: 22px;
  }

  .rbt-workshop {
    padding: 14px 12px 4px;
  }

  .rbt-workshop::before {
    inset: 7px;
    border-radius: 17px;
  }

  .rbt-brand-mark {
    width: 36px;
    height: 36px;
    border-radius: 12px;
  }

  .rbt-brand-mark svg {
    width: 21px;
    height: 21px;
  }

  .rbt-brand strong {
    font-size: 14px;
  }

  .rbt-power {
    padding: 5px 9px;
    gap: 6px;
  }

  .rbt-robot {
    max-width: 360px;
  }

  .rbt-panel {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 18px 16px 22px;
    gap: 11px;
  }

  .rbt-panel > .rbt-lamp-card {
    grid-column: 1 / -1;
  }

  .rbt-panel-head h2 {
    font-size: 27px;
  }

  .rbt-stages {
    gap: 4px;
    padding: 4px;
  }

  .rbt-stage-step {
    gap: 5px;
    padding: 4px 5px;
    font-size: 9.5px;
  }

  .rbt-step-dot {
    width: 19px;
    height: 19px;
    font-size: 9px;
  }

  .rbt-bench-row {
    grid-template-columns: minmax(0, 1fr);
  }

  .rbt-lamp-card {
    flex-direction: row;
    justify-content: flex-start;
    gap: 8px;
    padding: 8px 12px;
    text-align: left;
    flex-wrap: wrap;
  }

  .rbt-lamp-face {
    margin: 0;
  }

  .rbt-lamp-card small {
    flex-basis: 100%;
  }

  .rbt-actions {
    gap: 7px;
  }

  .rbt-install {
    min-width: 180px;
  }
}

@media (max-width: 470px) {
  .rbt-stage {
    border-radius: 18px;
  }

  .rbt-workshop {
    padding: 12px 9px 2px;
  }

  .rbt-workshop-head {
    gap: 8px;
  }

  .rbt-brand small {
    font-size: 9.5px;
  }

  .rbt-bench-caption {
    font-size: 10.5px;
    padding: 6px 10px;
  }

  .rbt-panel {
    padding: 15px 12px 18px;
    gap: 10px;
  }

  .rbt-kicker {
    font-size: 9.5px;
  }

  .rbt-panel-head h2 {
    font-size: 25px;
  }

  .rbt-sub {
    font-size: 12px;
  }

  .rbt-stage-step > span:last-child {
    font-size: 9px;
    white-space: normal;
    line-height: 1.12;
    text-overflow: clip;
  }

  .rbt-gate-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 6px;
  }

  .rbt-gate {
    padding: 7px 9px;
  }

  .rbt-gate-glyph {
    width: 30px;
    height: 30px;
    font-size: 16px;
  }

  .rbt-gate-copy {
    flex-direction: row;
    align-items: baseline;
    gap: 7px;
  }

  .rbt-gate-copy strong {
    font-size: 13px;
  }

  .rbt-gate-copy small {
    font-size: 10px;
  }

  .rbt-switch {
    padding: 8px 9px 9px;
    gap: 6px;
  }

  .rbt-switch-head {
    flex-wrap: wrap;
  }

  .rbt-switch-head strong {
    font-size: 11px;
  }

  .rbt-brief {
    padding: 10px 11px;
  }

  .rbt-brief p {
    font-size: 12px;
  }

  .rbt-truth-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 1px;
    padding: 7px 10px;
  }

  .rbt-table {
    font-size: 11px;
  }

  .rbt-table thead th {
    font-size: 8px;
    letter-spacing: 0.05em;
    padding: 5px 3px;
  }

  .rbt-table tbody td {
    padding: 4px 3px;
  }

  .rbt-bit {
    min-width: 21px;
    height: 20px;
    font-size: 10px;
  }

  .rbt-row-mark {
    min-width: 10px;
    margin-left: 1px;
    font-size: 10px;
  }

  .rbt-feedback {
    font-size: 11.5px;
    padding: 8px 9px;
  }

  .rbt-hint-note {
    font-size: 11.5px;
    padding: 8px 10px;
  }

  .rbt-install,
  .rbt-hint-button {
    flex: 1 1 auto;
    min-height: 42px;
    padding: 10px 12px;
  }

  .rbt-install {
    font-size: 12px !important;
  }

  .rbt-hint-button {
    font-size: 12px !important;
  }

  .rbt-win h3 {
    font-size: 22px;
  }

  .rbt-win-stats dd {
    font-size: 14px;
  }
}

@media (max-width: 360px) {
  .rbt-workshop {
    padding: 10px 7px 0;
  }

  .rbt-panel {
    padding: 13px 10px 16px;
  }

  .rbt-brand-mark {
    width: 32px;
    height: 32px;
  }

  .rbt-brand strong {
    font-size: 13px;
  }

  .rbt-brand small {
    font-size: 9px;
  }

  .rbt-power {
    font-size: 9px;
    padding: 4px 7px;
  }

  .rbt-power strong {
    font-size: 9px;
  }

  .rbt-panel-head h2 {
    font-size: 23px;
  }

  .rbt-stage-step {
    font-size: 8.5px;
    gap: 3px;
  }

  .rbt-step-dot {
    width: 17px;
    height: 17px;
    font-size: 8px;
  }

  .rbt-switch {
    padding: 7px 7px 8px;
  }

  .rbt-switch-head strong {
    font-size: 10px;
  }

  .rbt-switch-state {
    font-size: 8px;
    padding: 2px 5px;
  }

  .rbt-gate {
    padding: 6px 8px;
  }

  .rbt-gate-copy small {
    font-size: 9.5px;
  }

  .rbt-win-stats dt {
    font-size: 7.5px;
    letter-spacing: 0.04em;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rbt-stage *,
  .rbt-stage *::before,
  .rbt-stage *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }

  .rbt-robot-body {
    transform: none !important;
  }

  .rbt-eye {
    transform: none !important;
  }

  .rbt-spark.is-on {
    transform: none !important;
    opacity: 1 !important;
  }

  .rbt-arm-wave {
    transform: none !important;
  }

  .rbt-stage[data-won='true'] .rbt-arm-wave {
    transform: rotate(-105deg) !important;
  }
}

.rbt-rubric {
  margin: 8px 0 0;
  font-size: 12px;
  opacity: 0.75;
}
`;export{e as default};