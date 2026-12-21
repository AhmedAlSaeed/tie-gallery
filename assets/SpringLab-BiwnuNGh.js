var e=`.spl-stage {
  --navy-deep: #051826;
  --navy: #0a2638;
  --cyan: #8fd8e6;
  --paper: #f4eedf;
  --paper-ink: #132f3f;
  --paper-line: rgba(21, 50, 67, 0.16);
  --accent: #ff7a45;
  --accent-deep: #d95227;
  --good: #1f6959;
  --bad: #b6422b;
  width: 100%;
  max-width: 1100px;
  min-height: 620px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.14fr) minmax(0, 0.86fr);
  overflow: hidden;
  border-radius: 24px;
  background: var(--navy-deep);
  color: #eef7f4;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  box-shadow: 0 28px 70px rgba(2, 12, 22, 0.35);
  box-sizing: border-box;
  isolation: isolate;
}

.spl-stage *,
.spl-stage *::before,
.spl-stage *::after {
  box-sizing: border-box;
}

.spl-bench {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 24px 28px 22px;
  color: #eef7f4;
  background-color: #0a2638;
  background-image:
    radial-gradient(circle at 24% 16%, rgba(143, 216, 230, 0.15), transparent 44%),
    linear-gradient(rgba(143, 216, 230, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(143, 216, 230, 0.05) 1px, transparent 1px),
    linear-gradient(rgba(143, 216, 230, 0.11) 1px, transparent 1px),
    linear-gradient(90deg, rgba(143, 216, 230, 0.11) 1px, transparent 1px);
  background-size:
    auto,
    18px 18px,
    18px 18px,
    90px 90px,
    90px 90px;
  overflow: hidden;
}

.spl-bench::after {
  content: '';
  position: absolute;
  inset: 12px;
  border: 1px solid rgba(143, 216, 230, 0.22);
  pointer-events: none;
}

.spl-bench-head,
.spl-figure-wrap,
.spl-controls,
.spl-readouts {
  position: relative;
  z-index: 1;
}

.spl-bench-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(143, 216, 230, 0.28);
}

.spl-kicker {
  margin: 0;
  color: var(--cyan);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.spl-title {
  margin: 5px 0 0;
  color: #f5f1e5;
  font-size: clamp(2.4rem, 4.6vw, 3.9rem);
  font-stretch: condensed;
  font-weight: 900;
  letter-spacing: -0.065em;
  line-height: 0.84;
  text-transform: uppercase;
}

.spl-title span {
  color: var(--accent);
}

.spl-stamp {
  display: grid;
  gap: 2px;
  padding: 7px 9px;
  border: 1px solid rgba(143, 216, 230, 0.35);
  border-radius: 5px;
  color: #bde8f0;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 9px;
  letter-spacing: 0.14em;
  text-align: right;
  text-transform: uppercase;
  white-space: nowrap;
}

.spl-figure-wrap {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 0;
  margin: 0 -4px;
  padding: 6px 0 2px;
}

.spl-rig {
  display: block;
  width: 100%;
  max-width: 620px;
  height: auto;
  max-height: 468px;
  filter: drop-shadow(0 14px 22px rgba(1, 10, 18, 0.25));
}

.spl-figure-note {
  position: absolute;
  top: 8px;
  color: rgba(176, 230, 240, 0.64);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8.5px;
  letter-spacing: 0.04em;
  pointer-events: none;
}

.spl-figure-note--left {
  left: 4px;
}

.spl-figure-note--right {
  right: 4px;
  text-align: right;
}

.spl-rig .rg-halo {
  fill: rgba(2, 9, 16, 0.62);
  filter: blur(8px);
}

.spl-rig .rg-fill {
  stroke: #071a27;
  stroke-linejoin: round;
  stroke-width: 0.72;
}

.spl-rig .rg-nostroke {
  stroke: none;
}

.spl-rig .rg-lo-t3 {
  fill: #abc3c5;
}

.spl-rig .rg-lo-t2 {
  fill: #7d9ea4;
}

.spl-rig .rg-lo-t1 {
  fill: #547a84;
}

.spl-rig .rg-lo-t0 {
  fill: #325965;
}

.spl-rig .rg-mid-t3 {
  fill: #eaf0e7;
}

.spl-rig .rg-mid-t2 {
  fill: #bfd2cf;
}

.spl-rig .rg-mid-t1 {
  fill: #8ca9ab;
}

.spl-rig .rg-mid-t0 {
  fill: #5f838a;
}

.spl-rig .rg-hi-t3 {
  fill: #f7f1df;
}

.spl-rig .rg-hi-t2 {
  fill: #d7cfb7;
}

.spl-rig .rg-hi-t1 {
  fill: #aca68d;
}

.spl-rig .rg-hi-t0 {
  fill: #807d6a;
}

.spl-rig .rg-lit-t3 {
  fill: #ffd09b;
}

.spl-rig .rg-lit-t2 {
  fill: #ff8a50;
}

.spl-rig .rg-lit-t1 {
  fill: #df5f2d;
}

.spl-rig .rg-lit-t0 {
  fill: #a33a18;
}

.spl-rig .rg-edge {
  fill: none;
  stroke: #071a27;
  stroke-linecap: round;
  stroke-width: 0.7;
}

.spl-rig .rg-groove {
  fill: none;
  stroke: rgba(8, 29, 42, 0.55);
  stroke-linecap: round;
  stroke-width: 0.65;
}

.spl-rig .rg-inner {
  fill: none;
  stroke: rgba(77, 113, 124, 0.46);
  stroke-linecap: round;
  stroke-width: 0.55;
}

.spl-rig .rg-inner-lit {
  fill: none;
  stroke: rgba(255, 236, 212, 0.48);
  stroke-linecap: round;
  stroke-width: 0.55;
}

.spl-rig .rg-ring-lo,
.spl-rig .rg-ring-hi,
.spl-rig .rg-bore-ring {
  fill: none;
  stroke-linecap: round;
}

.spl-rig .rg-ring-lo {
  stroke: #0a2231;
  stroke-width: 0.65;
}

.spl-rig .rg-ring-hi {
  stroke: #0a2231;
  stroke-width: 0.85;
}

.spl-rig .rg-bore-ring {
  stroke: #071a27;
  stroke-width: 0.75;
}

.spl-rig .rg-bore {
  fill: #092534;
  stroke: none;
}

.spl-rig .rg-dot-lo {
  fill: #071b29;
}

.spl-rig .rg-dot-mass {
  fill: #4d1b0d;
}

.spl-rig .rg-rule-lo {
  fill: none;
  stroke: rgba(22, 52, 71, 0.48);
  stroke-linecap: round;
  stroke-width: 0.7;
}

.spl-rig .rg-tick-lo {
  fill: none;
  stroke: #3f616c;
  stroke-linecap: round;
  stroke-width: 0.65;
}

.spl-rig .rg-tick-mid {
  fill: none;
  stroke: #163447;
  stroke-linecap: round;
  stroke-width: 0.95;
}

.spl-rig .rg-tick-zero {
  fill: none;
  stroke: #d95227;
  stroke-linecap: round;
  stroke-width: 1.5;
}

.spl-rig .rg-coil-back {
  fill: none;
  stroke: #7d9ba2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.7;
  opacity: 0.85;
}

.spl-rig .rg-coil-shadow {
  fill: none;
  stroke: #071a27;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 3.8;
}

.spl-rig .rg-coil-front {
  fill: none;
  stroke: #f5f1e2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}

.spl-rig .rg-pointer {
  fill: none;
  stroke: #ff7a45;
  stroke-linecap: round;
  stroke-width: 1.45;
}

.spl-rig .rg-pointer-dot {
  fill: #ff7a45;
  stroke: #fff1dc;
  stroke-width: 1;
}

.spl-controls {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
  gap: 12px 14px;
  align-items: end;
  padding-top: 12px;
  border-top: 1px solid rgba(143, 216, 230, 0.22);
}

.spl-control {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.spl-control-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px;
  color: #a9dbe5;
  font-size: 9.5px;
  letter-spacing: 0.03em;
  white-space: nowrap;
}

.spl-control-head output {
  color: #f7f1e3;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 10px;
  letter-spacing: 0;
  text-transform: none;
}

.spl-control input[type='range'] {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 18px;
  margin: 0;
  background: transparent;
  cursor: pointer;
}

.spl-control input[type='range']::-webkit-slider-runnable-track {
  height: 3px;
  border-radius: 99px;
  background: linear-gradient(90deg, rgba(143, 216, 230, 0.82), rgba(143, 216, 230, 0.24));
}

.spl-control input[type='range']::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 13px;
  height: 13px;
  margin-top: -5px;
  border: 2px solid #f9f2df;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 1px rgba(2, 12, 22, 0.5);
}

.spl-control input[type='range']::-moz-range-track {
  height: 3px;
  border: 0;
  border-radius: 99px;
  background: linear-gradient(90deg, rgba(143, 216, 230, 0.82), rgba(143, 216, 230, 0.24));
}

.spl-control input[type='range']::-moz-range-thumb {
  width: 13px;
  height: 13px;
  border: 2px solid #f9f2df;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 1px rgba(2, 12, 22, 0.5);
}

.spl-control input[type='range']:focus-visible {
  outline: none;
}

.spl-control input[type='range']:focus-visible::-webkit-slider-thumb {
  box-shadow: 0 0 0 3px rgba(143, 216, 230, 0.32);
}

.spl-control input[type='range']:focus-visible::-moz-range-thumb {
  box-shadow: 0 0 0 3px rgba(143, 216, 230, 0.32);
}

.spl-pause {
  height: 34px;
  padding: 0 13px;
  border: 1px solid rgba(143, 216, 230, 0.45);
  border-radius: 999px;
  background: rgba(143, 216, 230, 0.1);
  color: #eff8f5;
  font-family: inherit;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease;
}

.spl-pause:hover:not(:disabled),
.spl-pause:focus-visible {
  border-color: var(--cyan);
  background: rgba(143, 216, 230, 0.22);
  outline: none;
}

.spl-pause:focus-visible {
  box-shadow: 0 0 0 2px rgba(143, 216, 230, 0.32);
}

.spl-pause:disabled {
  cursor: default;
  opacity: 0.65;
}

.spl-readouts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 8px;
  margin-top: 12px;
}

.spl-readout {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  padding: 8px 10px;
  border: 1px solid rgba(143, 216, 230, 0.16);
  border-radius: 8px;
  background: rgba(4, 20, 32, 0.28);
}

.spl-readout span {
  overflow: hidden;
  color: #8ecbd9;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8.5px;
  letter-spacing: 0.02em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.spl-readout strong {
  color: #f6f1e2;
  font-size: 1.08rem;
  font-variant-numeric: tabular-nums;
  font-weight: 800;
  letter-spacing: -0.03em;
}

.spl-paper {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 24px 28px 22px 34px;
  color: var(--paper-ink);
  background-color: var(--paper);
  background-image:
    linear-gradient(rgba(21, 50, 67, 0.055) 1px, transparent 1px),
    radial-gradient(rgba(21, 50, 67, 0.055) 0.55px, transparent 0.75px);
  background-size:
    100% 32px,
    4px 4px;
  overflow: hidden;
}

.spl-paper::before {
  content: '';
  position: absolute;
  inset: 11px;
  border: 1px solid rgba(21, 50, 67, 0.28);
  pointer-events: none;
}

.spl-paper::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 22px;
  width: 1px;
  background: rgba(200, 92, 65, 0.22);
  pointer-events: none;
}

.spl-paper > * {
  position: relative;
  z-index: 1;
}

.spl-paper-head {
  padding-bottom: 12px;
  border-bottom: 1px solid var(--paper-line);
}

.spl-paper-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px 10px;
  color: #587071;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.spl-paper-title {
  margin: 9px 0 10px;
  color: #132f3f;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(2rem, 3.7vw, 2.9rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 0.95;
}

.spl-scenario {
  padding: 10px 12px;
  border-left: 3px solid var(--accent);
  border-radius: 0 8px 8px 0;
  background: rgba(255, 251, 240, 0.72);
}

.spl-scenario-label {
  display: block;
  margin-bottom: 4px;
  color: var(--accent-deep);
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.spl-scenario p {
  margin: 0;
  color: #294753;
  font-size: 12px;
  line-height: 1.5;
}

.spl-scenario strong {
  color: #12313f;
  font-variant-numeric: tabular-nums;
  font-weight: 700;
}

.spl-form {
  display: flex;
  flex-direction: column;
  gap: 11px;
  padding-top: 12px;
}

.spl-questions {
  display: flex;
  flex-direction: column;
  gap: 9px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.spl-question {
  padding: 10px 11px;
  border: 1px solid rgba(21, 50, 67, 0.16);
  border-radius: 10px;
  background: rgba(255, 252, 243, 0.6);
}

.spl-question-head {
  display: flex;
  align-items: flex-start;
  gap: 9px;
}

.spl-question-no {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 23px;
  height: 23px;
  border-radius: 50%;
  background: #17394b;
  color: #f4eedf;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 9px;
  font-weight: 700;
}

.spl-question-copy {
  min-width: 0;
}

.spl-question-copy label {
  display: block;
  color: #132f3f;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 15px;
  font-weight: 700;
  line-height: 1.15;
}

.spl-question-copy p {
  margin: 3px 0 0;
  color: #50666a;
  font-size: 11px;
  line-height: 1.4;
}

.spl-answer-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 9px;
  margin-top: 8px;
  padding-left: 32px;
}

.spl-answer-field {
  display: inline-flex;
  align-items: center;
  overflow: hidden;
  border: 1px solid rgba(21, 50, 67, 0.32);
  border-radius: 7px;
  background: #fffdf6;
  transition:
    border-color 0.16s ease,
    box-shadow 0.16s ease;
}

.spl-answer-field:focus-within {
  border-color: #17394b;
  box-shadow: 0 0 0 2px rgba(23, 57, 75, 0.14);
}

.spl-answer-field input {
  width: 84px;
  padding: 6px 8px;
  border: 0;
  outline: none;
  background: transparent;
  color: #132f3f;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

.spl-answer-field input::placeholder {
  color: rgba(21, 50, 67, 0.32);
}

.spl-answer-field input[aria-invalid='true'] {
  background: rgba(182, 66, 43, 0.07);
}

.spl-unit {
  padding: 5px 7px 5px 0;
  color: #667b7c;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 700;
}

.spl-tolerance {
  color: #708485;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8.5px;
  letter-spacing: 0.05em;
  white-space: nowrap;
}

.spl-error {
  margin: 6px 0 0 32px;
  color: var(--bad);
  font-size: 10.5px;
  font-weight: 600;
}

.spl-feedback {
  margin: 8px 0 0 32px;
  padding: 8px 10px;
  border-left: 3px solid var(--good);
  border-radius: 8px;
  background: rgba(31, 102, 87, 0.08);
}

.spl-feedback[data-ok='false'] {
  border-left-color: var(--bad);
  background: rgba(182, 66, 43, 0.07);
}

.spl-feedback-head {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #265349;
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.spl-feedback[data-ok='false'] .spl-feedback-head {
  color: #8f3825;
}

.spl-feedback-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--good);
  color: #fff9ec;
  font-size: 9px;
  line-height: 1;
}

.spl-feedback[data-ok='false'] .spl-feedback-mark {
  background: var(--bad);
}

.spl-feedback-score {
  margin-left: auto;
  font-weight: 700;
}

.spl-feedback p {
  margin: 5px 0 0;
  color: #36525a;
  font-size: 10.5px;
  line-height: 1.45;
}

.spl-feedback-answer {
  color: #617678;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 9.5px;
}

.spl-derivation {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 6px;
  padding: 5px 7px;
  border-radius: 5px;
  background: rgba(21, 50, 67, 0.07);
}

.spl-derivation span {
  color: #6b7f80;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.spl-derivation code {
  overflow-wrap: anywhere;
  color: #17394b;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 9.5px;
  line-height: 1.4;
  white-space: pre-wrap;
}

.spl-form-actions {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 2px;
}

.spl-submit {
  flex: 1;
  padding: 10px 16px;
  border: 0;
  border-radius: 999px;
  background: #17394b;
  color: #f7f1e2;
  font-family: inherit;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    background 0.16s ease,
    transform 0.16s ease;
}

.spl-submit:hover:not(:disabled),
.spl-submit:focus-visible {
  background: #0d2938;
  outline: none;
}

.spl-submit:focus-visible {
  box-shadow: 0 0 0 3px rgba(23, 57, 75, 0.22);
}

.spl-submit:disabled {
  cursor: default;
  opacity: 0.6;
}

.spl-retry {
  padding: 9px 14px;
  border: 1px solid rgba(21, 50, 67, 0.32);
  border-radius: 999px;
  background: transparent;
  color: #294753;
  font-family: inherit;
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

.spl-retry:hover,
.spl-retry:focus-visible {
  border-color: #17394b;
  background: rgba(21, 50, 67, 0.06);
  outline: none;
}

.spl-retry:focus-visible {
  box-shadow: 0 0 0 2px rgba(23, 57, 75, 0.16);
}

.spl-result {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid rgba(21, 50, 67, 0.2);
  border-radius: 10px;
  background: #fffdf6;
}

.spl-result-score {
  display: flex;
  flex-direction: column;
  padding-right: 12px;
  border-right: 1px solid rgba(21, 50, 67, 0.16);
  line-height: 1;
}

.spl-result-score span {
  color: #667b7c;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.spl-result-score strong {
  margin-top: 4px;
  color: #17394b;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 26px;
  font-variant-numeric: tabular-nums;
  font-weight: 700;
}

.spl-result-score small {
  color: #607578;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  font-size: 11px;
}

.spl-result-copy p {
  margin: 0;
  color: #17394b;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.spl-result-copy span {
  display: block;
  margin-top: 3px;
  color: #586f72;
  font-size: 10px;
  line-height: 1.4;
}

@media (max-width: 880px) {
  .spl-stage {
    grid-template-columns: minmax(0, 1fr);
    border-radius: 18px;
  }

  .spl-bench {
    padding: 20px 22px 18px;
  }

  .spl-rig {
    max-height: 430px;
  }

  .spl-paper {
    padding: 22px 22px 20px 30px;
  }
}

@media (max-width: 620px) {
  .spl-bench,
  .spl-paper {
    padding: 18px 16px;
  }

  .spl-paper {
    padding-left: 26px;
  }

  .spl-controls {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .spl-pause {
    grid-column: 1 / -1;
    width: 100%;
  }

  .spl-stamp {
    display: none;
  }

  .spl-figure-note {
    font-size: 7.5px;
  }

  .spl-answer-row {
    padding-left: 0;
  }

  .spl-error,
  .spl-feedback {
    margin-left: 0;
  }
}

@media (max-width: 380px) {
  .spl-bench,
  .spl-paper {
    padding: 16px 12px;
  }

  .spl-paper {
    padding-left: 22px;
  }

  .spl-title {
    font-size: 2.25rem;
  }

  .spl-controls {
    grid-template-columns: minmax(0, 1fr);
  }

  .spl-control-head {
    font-size: 8px;
  }

  .spl-readout span {
    font-size: 7.5px;
  }

  .spl-answer-row {
    gap: 6px;
  }

  .spl-tolerance {
    font-size: 8px;
  }

  .spl-form-actions {
    flex-wrap: wrap;
  }

  .spl-submit {
    flex-basis: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .spl-stage * {
    transition: none;
    animation: none;
    scroll-behavior: auto;
  }
}

.spl-rubric {
  display: block;
  margin-top: 4px;
  font-size: 12px;
  opacity: 0.7;
}
`;export{e as default};