var e=`.pr-stage {
  --pr-plum: #1a0d22;
  --pr-magenta: #ff2f98;
  --pr-cream: #fff6ec;
  --pr-pink-soft: #ffe0ef;
  --pr-mono: "SFMono-Regular", "IBM Plex Mono", Menlo, Consolas, monospace;
  --pr-display: "Arial Black", "Helvetica Neue", Impact, sans-serif;
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);
  overflow: hidden;
  border: 2px solid var(--pr-plum);
  border-radius: 20px;
  background: var(--pr-cream);
  color: var(--pr-plum);
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  box-shadow: 0 24px 60px rgba(26, 13, 34, 0.24);
  box-sizing: border-box;
  isolation: isolate;
}

.pr-stage *,
.pr-stage *::before,
.pr-stage *::after {
  box-sizing: border-box;
}

.pr-preview {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding: 21px 24px 19px;
  background-color: var(--pr-magenta);
  background-image:
    radial-gradient(rgba(26, 13, 34, 0.16) 0.8px, transparent 1px),
    radial-gradient(circle at 14% 12%, rgba(255, 255, 255, 0.28), transparent 38%),
    linear-gradient(145deg, rgba(26, 13, 34, 0.08), transparent 55%);
  background-size:
    5px 5px,
    auto,
    auto;
  overflow: hidden;
}

.pr-preview::after {
  content: '';
  position: absolute;
  inset: 9px;
  border: 1.5px solid rgba(26, 13, 34, 0.34);
  border-radius: 12px;
  pointer-events: none;
}

.pr-preview-head {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-family: var(--pr-mono);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.pr-preview-kicker {
  color: rgba(26, 13, 34, 0.76);
}

.pr-preview-live {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: 999px;
  background: var(--pr-plum);
  color: #ffd3e9;
  font-size: 7.5px;
  letter-spacing: 0.08em;
  white-space: nowrap;
}

.pr-preview-live i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #bdff6e;
  animation: pr-blink 1.8s ease-in-out infinite;
}

.pr-poster-wrap {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  flex: 1;
  min-height: 0;
  padding: 6px 2px 8px;
}

.pr-poster {
  position: relative;
  width: min(100%, 326px);
  aspect-ratio: 420 / 520;
  overflow: hidden;
  isolation: isolate;
  container-type: inline-size;
  color: var(--pr-ink);
  background: var(--pr-paper);
  box-shadow:
    8px 8px 0 rgba(26, 13, 34, 0.88),
    0 16px 32px rgba(26, 13, 34, 0.24);
  transform: rotate(-1.4deg);
  transition:
    background 180ms ease,
    transform 180ms ease;
}

.pr-poster:hover {
  transform: rotate(0deg) translateY(-2px);
}

.pr-art {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  mix-blend-mode: multiply;
  pointer-events: none;
}

.pr-poster-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 5.5cqi 6cqi 5cqi;
  mix-blend-mode: multiply;
}

.pr-poster-meta {
  display: flex;
  justify-content: space-between;
  gap: 2cqi;
  padding-bottom: 2.2cqi;
  border-bottom: 0.35cqi solid var(--pr-ink);
  color: var(--pr-ink);
  font-family: var(--pr-mono);
  font-size: 2.55cqi;
  font-weight: 700;
  letter-spacing: 0.07em;
  line-height: 1.2;
  text-transform: uppercase;
}

.pr-poster-meta span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pr-poster-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1;
  gap: 2.6cqi;
  min-height: 0;
  padding: 4.5cqi 0 3cqi;
}

.pr-poster-sub {
  align-self: flex-start;
  max-width: 100%;
  margin: 0;
  padding: 1cqi 1.6cqi;
  background: var(--pr-plum);
  color: var(--pr-paper);
  font-family: var(--pr-mono);
  font-size: 2.9cqi;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 1.25;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}

.pr-poster-headline {
  margin: 0;
  color: var(--pr-ink);
  font-family: var(--pr-display);
  font-size: min(17.5cqi, var(--pr-head, 56px));
  font-weight: 900;
  letter-spacing: -0.055em;
  line-height: 0.84;
  text-transform: uppercase;
  overflow-wrap: anywhere;
  text-wrap: balance;
}

.pr-poster-bottom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 3cqi;
  padding-top: 2.4cqi;
  border-top: 0.35cqi solid var(--pr-ink);
}

.pr-barcode {
  display: flex;
  align-items: flex-end;
  gap: 1px;
  flex-shrink: 0;
  height: 4.4cqi;
  min-height: 15px;
  overflow: hidden;
}

.pr-barcode span {
  display: block;
  flex-shrink: 0;
  background: var(--pr-ink);
}

.pr-poster-meta-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.6cqi 1.6cqi;
  color: var(--pr-ink);
  font-family: var(--pr-mono);
  font-size: 2.25cqi;
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 1.35;
  text-align: right;
  text-transform: uppercase;
}

.pr-crop {
  position: absolute;
  z-index: 2;
  width: 12px;
  height: 12px;
  color: var(--pr-ink);
  opacity: 0.72;
  pointer-events: none;
}

.pr-crop-tl {
  top: 7px;
  left: 7px;
  border-top: 1.5px solid currentColor;
  border-left: 1.5px solid currentColor;
}

.pr-crop-tr {
  top: 7px;
  right: 7px;
  border-top: 1.5px solid currentColor;
  border-right: 1.5px solid currentColor;
}

.pr-crop-bl {
  bottom: 7px;
  left: 7px;
  border-bottom: 1.5px solid currentColor;
  border-left: 1.5px solid currentColor;
}

.pr-crop-br {
  bottom: 7px;
  right: 7px;
  border-bottom: 1.5px solid currentColor;
  border-right: 1.5px solid currentColor;
}

.pr-preview-foot {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  overflow: hidden;
  border: 1.5px solid var(--pr-plum);
  border-radius: 10px;
  background: var(--pr-plum);
  box-shadow: 4px 4px 0 rgba(26, 13, 34, 0.28);
}

.pr-preview-foot div {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding: 7px 9px 8px;
  background: #fff6ec;
}

.pr-preview-foot span {
  color: rgba(26, 13, 34, 0.78);
  font-family: var(--pr-mono);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.pr-preview-foot strong {
  color: var(--pr-plum);
  font-family: var(--pr-mono);
  font-size: 10px;
  font-weight: 700;
  line-height: 1.2;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pr-order {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  padding: 23px 24px 16px;
  color: var(--pr-plum);
  background-color: var(--pr-cream);
  background-image:
    radial-gradient(rgba(255, 47, 152, 0.17) 0.8px, transparent 1px),
    linear-gradient(rgba(26, 13, 34, 0.04) 1px, transparent 1px);
  background-size:
    7px 7px,
    100% 24px;
}

.pr-order-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
}

.pr-kicker {
  display: block;
  color: rgba(26, 13, 34, 0.78);
  font-family: var(--pr-mono);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.pr-title {
  display: flex;
  flex-direction: column;
  margin: 2px 0 0;
  color: var(--pr-plum);
  font-family: var(--pr-display);
  font-size: clamp(42px, 5.1vw, 66px);
  font-weight: 900;
  letter-spacing: -0.065em;
  line-height: 0.78;
  text-transform: uppercase;
}

.pr-title span {
  margin-left: 0.38em;
  color: var(--pr-magenta);
  text-shadow: 2px 2px 0 var(--pr-plum);
}

.pr-edition-chip {
  flex-shrink: 0;
  margin-top: 3px;
  padding: 5px 8px;
  border: 1.5px solid var(--pr-plum);
  border-radius: 999px;
  background: var(--pr-magenta);
  color: var(--pr-plum);
  box-shadow: 2px 2px 0 var(--pr-plum);
  font-family: var(--pr-mono);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transform: rotate(2deg);
  white-space: nowrap;
}

.pr-intro {
  max-width: 48ch;
  margin: 0;
  color: rgba(26, 13, 34, 0.72);
  font-size: 11px;
  line-height: 1.45;
}

.pr-form {
  display: flex;
  flex-direction: column;
  gap: 11px;
  min-width: 0;
}

.pr-form [data-tie-grid] {
  display: grid;
  gap: 10px;
  padding: 0;
  align-content: start;
}

.pr-form [data-tie-field] {
  min-width: 0;
}

.pr-frame {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
  min-height: 100%;
  padding: 9px 10px 10px;
  overflow: hidden;
  border: 2px solid var(--pr-plum);
  border-radius: 14px;
  background: var(--pr-pink-soft);
  color: var(--pr-plum);
  box-shadow: 3px 3px 0 var(--pr-plum);
  transition:
    transform 150ms ease,
    box-shadow 150ms ease,
    border-color 150ms ease;
}

.pr-frame[data-path='headline'] {
  background: var(--pr-magenta);
}

.pr-frame[data-path='subline'] {
  background: #ffe3f0;
}

.pr-frame[data-path='copies'] {
  background: #d8ff9f;
}

.pr-frame[data-path='size'] {
  background: #fff1b8;
}

.pr-frame[data-path='paper'] {
  background: #efe2ff;
}

.pr-frame[data-path='ink'] {
  background: #d6f1ff;
}

.pr-frame[data-invalid='true'] {
  border-color: #b5165c;
  box-shadow: 3px 3px 0 rgba(181, 22, 92, 0.45);
}

.pr-frame-head {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}

.pr-frame-tag {
  flex-shrink: 0;
  padding: 2px 5px;
  border-radius: 999px;
  background: var(--pr-plum);
  color: var(--pr-cream);
  font-family: var(--pr-mono);
  font-size: 6.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 1.2;
  white-space: nowrap;
}

.pr-label {
  flex: 1;
  min-width: 0;
  color: var(--pr-plum);
  font-family: var(--pr-display);
  font-size: 10.5px;
  font-weight: 900;
  letter-spacing: 0.005em;
  line-height: 1.2;
  text-transform: uppercase;
}

.pr-desc {
  margin: 0;
  color: var(--pr-plum);
  font-size: 9px;
  line-height: 1.32;
}

.pr-control {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  flex: 1;
  min-width: 0;
}

.pr-input {
  display: block;
  width: 100%;
  min-width: 0;
  border: 0;
  border-bottom: 1.5px solid rgba(26, 13, 34, 0.78);
  border-radius: 0;
  outline: none;
  background: transparent;
  color: var(--pr-plum);
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.25;
  padding: 4px 1px 5px;
  appearance: none;
  transition:
    background 140ms ease,
    border-color 140ms ease,
    box-shadow 140ms ease;
}

.pr-input::placeholder {
  color: rgba(26, 13, 34, 0.36);
  font-weight: 600;
}

.pr-input:focus {
  border-bottom-color: var(--pr-plum);
  background: rgba(255, 255, 255, 0.5);
  box-shadow: 0 2px 0 var(--pr-plum);
}

.pr-frame[data-path='headline'] .pr-input {
  font-family: var(--pr-display);
  font-size: 15px;
  letter-spacing: -0.02em;
}

.pr-input-number {
  font-family: var(--pr-mono);
  font-size: 18px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  padding-right: 4px;
}

.pr-input-number::-webkit-outer-spin-button,
.pr-input-number::-webkit-inner-spin-button {
  appearance: none;
  margin: 0;
}

.pr-number-wrap {
  display: flex;
  align-items: baseline;
  gap: 5px;
  min-width: 0;
}

.pr-number-unit {
  flex-shrink: 0;
  color: var(--pr-plum);
  font-family: var(--pr-mono);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.pr-select-wrap {
  position: relative;
  min-width: 0;
}

.pr-select {
  padding-right: 18px;
  cursor: pointer;
}

.pr-select-caret {
  position: absolute;
  top: 50%;
  right: 2px;
  transform: translateY(-58%);
  color: var(--pr-plum);
  font-size: 12px;
  line-height: 1;
  pointer-events: none;
}

.pr-swatches {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 5px;
  min-width: 0;
  outline: none;
}

.pr-swatch {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  padding: 4px 6px;
  border: 1.5px solid rgba(26, 13, 34, 0.42);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.42);
  cursor: pointer;
  transition:
    background 140ms ease,
    border-color 140ms ease,
    box-shadow 140ms ease,
    transform 140ms ease;
}

.pr-swatch:hover {
  border-color: var(--pr-plum);
  background: rgba(255, 255, 255, 0.68);
}

.pr-swatch:focus-within {
  outline: 2px solid var(--pr-magenta);
  outline-offset: 2px;
}

.pr-swatch.is-picked {
  border-color: var(--pr-plum);
  background: var(--pr-cream);
  box-shadow: 2px 2px 0 var(--pr-plum);
  transform: translate(-1px, -1px);
}

.pr-swatch-input {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  opacity: 0;
  pointer-events: none;
}

.pr-swatch-chip {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border: 1.5px solid var(--pr-plum);
  border-radius: 50%;
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.26);
}

.pr-swatch-copy {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.pr-swatch-copy strong {
  color: var(--pr-plum);
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  font-weight: 800;
  line-height: 1.15;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pr-swatch-copy small {
  color: rgba(26, 13, 34, 0.6);
  font-family: var(--pr-mono);
  font-size: 6.8px;
  font-weight: 700;
  letter-spacing: 0.03em;
  line-height: 1.2;
  text-transform: uppercase;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pr-swatch-check {
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  width: 15px;
  height: 15px;
  margin-left: auto;
  border-radius: 50%;
  background: var(--pr-plum);
  color: var(--pr-cream);
  font-size: 8px;
  line-height: 1;
  opacity: 0;
  transform: scale(0.5);
  transition:
    opacity 140ms ease,
    transform 140ms ease;
}

.pr-swatch.is-picked .pr-swatch-check {
  opacity: 1;
  transform: scale(1);
}

.pr-error {
  margin-top: 1px;
}

.pr-error:empty {
  display: none;
}

.pr-misprint {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  margin: 2px 0 0;
  padding: 4px 6px;
  border: 2px dashed #a91252;
  background: var(--pr-cream);
  color: #8b0c44;
  font-family: var(--pr-mono);
  font-size: 8px;
  font-weight: 700;
  line-height: 1.25;
  transform: rotate(-1.2deg);
}

.pr-misprint-stamp {
  flex-shrink: 0;
  padding: 1px 4px;
  border: 1.5px solid currentColor;
  background: var(--pr-cream);
  font-size: 9px;
  letter-spacing: 0.08em;
  transform: rotate(-2.4deg);
  white-space: nowrap;
}

.pr-misprint-text {
  min-width: 0;
  overflow-wrap: anywhere;
}

.pr-form-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 9px;
}

.pr-estimate {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 6px 11px;
  border: 2px solid var(--pr-plum);
  border-radius: 10px;
  background: var(--pr-magenta);
  box-shadow: 3px 3px 0 var(--pr-plum);
  color: var(--pr-plum);
}

.pr-estimate span {
  font-family: var(--pr-mono);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

.pr-estimate strong {
  font-family: var(--pr-display);
  font-size: 17px;
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1;
  white-space: nowrap;
}

.pr-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.pr-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 39px;
  padding: 0 16px;
  border: 2px solid var(--pr-plum);
  border-radius: 999px;
  background: var(--pr-plum);
  color: var(--pr-cream);
  box-shadow: 3px 3px 0 var(--pr-magenta);
  font-family: var(--pr-mono);
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    transform 140ms ease,
    box-shadow 140ms ease,
    background 140ms ease;
}

.pr-submit svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pr-submit:hover {
  background: #331a41;
  transform: translate(-1px, -1px);
  box-shadow: 4px 4px 0 var(--pr-magenta);
}

.pr-submit:disabled {
  opacity: 0.55;
  cursor: default;
  transform: none;
}

.pr-clear {
  min-height: 39px;
  padding: 0 12px;
  border: 1.5px dashed rgba(26, 13, 34, 0.58);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.4);
  color: var(--pr-plum);
  font-family: var(--pr-mono);
  font-size: 7.5px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    background 140ms ease,
    border-color 140ms ease;
}

.pr-clear:hover {
  border-color: var(--pr-plum);
  background: var(--pr-cream);
}

.pr-fineprint {
  margin: 0;
  color: rgba(26, 13, 34, 0.54);
  font-family: var(--pr-mono);
  font-size: 7.5px;
  line-height: 1.4;
  letter-spacing: 0.02em;
}

.pr-docket {
  position: relative;
  flex: 1;
  min-width: 0;
  padding: 19px 19px 17px;
  overflow: hidden;
  border: 2px solid var(--pr-plum);
  border-radius: 16px;
  background: #fff9f2;
  box-shadow: 6px 6px 0 var(--pr-magenta);
  animation: pr-rise 220ms ease both;
}

.pr-docket:focus-visible {
  outline: 3px solid var(--example-focus, var(--pr-plum));
  outline-offset: 8px;
}

.pr-docket::after {
  content: 'RISO';
  position: absolute;
  right: -4px;
  bottom: 18px;
  color: rgba(255, 47, 152, 0.15);
  font-family: var(--pr-display);
  font-size: 78px;
  font-weight: 900;
  letter-spacing: -0.08em;
  line-height: 0.7;
  pointer-events: none;
}

.pr-docket-head {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 8px;
  border-bottom: 2px solid var(--pr-plum);
  font-family: var(--pr-mono);
  font-size: 7.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.pr-docket-code {
  color: #c21663;
}

.pr-docket-kicker {
  margin: 14px 0 4px;
  color: rgba(26, 13, 34, 0.56);
  font-family: var(--pr-mono);
  font-size: 7.5px;
  font-weight: 700;
  letter-spacing: 0.11em;
  text-transform: uppercase;
}

.pr-docket-title {
  margin: 0 0 5px;
  color: var(--pr-plum);
  font-family: var(--pr-display);
  font-size: 34px;
  font-weight: 900;
  letter-spacing: -0.055em;
  line-height: 0.88;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}

.pr-docket-sub {
  margin: 0 0 14px;
  color: rgba(26, 13, 34, 0.74);
  font-family: var(--pr-mono);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1.4;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}

.pr-docket-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  border: 1.5px solid var(--pr-plum);
  background: var(--pr-plum);
}

.pr-docket-grid div {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding: 7px 8px;
  background: #fff9f2;
}

.pr-docket-grid span {
  color: rgba(26, 13, 34, 0.54);
  font-family: var(--pr-mono);
  font-size: 6.5px;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.pr-docket-grid strong {
  color: var(--pr-plum);
  font-family: var(--pr-mono);
  font-size: 10px;
  font-weight: 700;
  line-height: 1.2;
  overflow-wrap: anywhere;
}

.pr-docket-pass {
  position: relative;
  z-index: 1;
  display: inline-block;
  margin: 14px 0 16px;
  padding: 4px 9px;
  border: 2px double #c21663;
  color: #c21663;
  font-family: var(--pr-mono);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.1em;
  transform: rotate(-3deg);
}

.pr-again {
  position: relative;
  z-index: 1;
  min-height: 38px;
  padding: 0 15px;
  border: 2px solid var(--pr-plum);
  border-radius: 999px;
  background: var(--pr-plum);
  color: var(--pr-cream);
  box-shadow: 3px 3px 0 var(--pr-magenta);
  font-family: var(--pr-mono);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    transform 140ms ease,
    box-shadow 140ms ease,
    background 140ms ease;
}

.pr-again:hover {
  background: #331a41;
  transform: translate(-1px, -1px);
  box-shadow: 4px 4px 0 var(--pr-magenta);
}

.pr-order-foot {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 9px;
  border-top: 1.5px solid rgba(26, 13, 34, 0.2);
  color: rgba(26, 13, 34, 0.5);
  font-family: var(--pr-mono);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

@keyframes pr-rise {
  from {
    opacity: 0;
    transform: translateY(7px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pr-blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
}

@media (max-width: 920px) {
  .pr-stage {
    grid-template-columns: minmax(0, 1fr);
  }

  .pr-preview {
    min-height: 490px;
  }

  .pr-poster {
    width: min(100%, 280px);
  }
}

@media (max-width: 640px) {
  .pr-form [data-tie-grid] {
    grid-template-columns: minmax(0, 1fr);
  }

  .pr-form [data-tie-span] {
    grid-column: span 1;
  }
}

@media (max-width: 520px) {
  .pr-stage {
    border-radius: 15px;
  }

  .pr-preview,
  .pr-order {
    padding-left: 16px;
    padding-right: 16px;
  }

  .pr-preview {
    min-height: 440px;
    padding-top: 18px;
    padding-bottom: 16px;
  }

  .pr-poster {
    width: min(100%, 236px);
  }

  .pr-title {
    font-size: 45px;
  }

  .pr-order-head {
    flex-wrap: wrap;
    gap: 8px;
  }

  .pr-docket {
    padding: 16px 14px 14px;
  }

  .pr-docket-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pr-docket-title {
    font-size: 28px;
  }

  .pr-form-foot {
    flex-direction: column;
    align-items: stretch;
  }

  .pr-estimate {
    justify-content: space-between;
  }

  .pr-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .pr-submit,
  .pr-clear {
    width: 100%;
  }
}

@media (max-width: 380px) {
  .pr-preview,
  .pr-order {
    padding-left: 13px;
    padding-right: 13px;
  }

  .pr-preview {
    min-height: 405px;
  }

  .pr-poster {
    width: min(100%, 210px);
  }

  .pr-preview-head,
  .pr-preview-foot span,
  .pr-preview-foot strong {
    font-size: 6.5px;
  }

  .pr-preview-foot div {
    padding: 6px 6px 7px;
  }

  .pr-title {
    font-size: 39px;
  }

  .pr-edition-chip {
    font-size: 9px;
  }

  .pr-frame {
    padding: 8px 8px 9px;
  }

  .pr-label {
    font-size: 9.5px;
  }

  .pr-docket {
    padding: 14px 11px 13px;
  }

  .pr-docket::after {
    font-size: 56px;
  }

  .pr-order-foot {
    font-size: 6.2px;
    gap: 6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pr-stage *,
  .pr-stage *::before,
  .pr-stage *::after {
    transition: none;
    animation: none;
  }
}
.pr-swatch:has(input:focus-visible) {
  outline: 3px solid var(--pr-plum);
  outline-offset: 3px;
}
.pr-poster-headline,
.pr-poster-sub {
  overflow-wrap: anywhere;
  text-wrap: balance;
}
.pr-docket-title {
  overflow-wrap: anywhere;
}
`;export{e as default};