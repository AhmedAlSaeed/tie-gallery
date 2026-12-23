var e=`.palette-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.06fr) minmax(0, 0.94fr);
  overflow: hidden;
  border: 1.5px solid #1b1712;
  border-radius: 6px;
  background: #f2e7d2;
  color: #1b1712;
  font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif;
  box-shadow: 9px 9px 0 rgba(27, 23, 18, 0.18);
}

.palette-stage,
.palette-stage * {
  box-sizing: border-box;
}

.palette-art {
  min-width: 0;
  padding: 26px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background:
    radial-gradient(circle at 82% 12%, rgba(255, 255, 255, 0.55), transparent 34%),
    repeating-linear-gradient(0deg, rgba(27, 23, 18, 0.035) 0 1px, transparent 1px 5px), #f2e7d2;
}

.palette-art-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 8px;
  border-bottom: 1.5px solid #1b1712;
}

.palette-kicker {
  display: block;
  font-family: 'Avenir Next', 'Helvetica Neue', sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: #1b1712;
}

.palette-folio {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 13px;
  font-style: italic;
  color: #6a5c49;
  white-space: nowrap;
}

.palette-art-title {
  margin: 0;
  font-family: 'Didot', 'Bodoni 72', 'Playfair Display', Georgia, serif;
  font-size: clamp(30px, 4vw, 50px);
  line-height: 0.94;
  font-style: italic;
  letter-spacing: -0.02em;
  color: #1b1712;
  overflow-wrap: anywhere;
}

.palette-composition {
  display: block;
  width: 100%;
  height: auto;
  flex: 0 1 auto;
}

.palette-swatches {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(92px, 1fr));
  gap: 6px;
  margin-top: auto;
}

.palette-swatch {
  min-width: 0;
  min-height: 108px;
  padding: 9px 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 4px;
  border: 1.5px solid #1b1712;
  border-radius: 2px;
  transition: transform 180ms ease;
}

.palette-swatch:hover {
  transform: translateY(-3px);
}

.palette-swatch-index {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 8px;
  letter-spacing: 0.16em;
}

.palette-swatch strong {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 15px;
  font-style: italic;
  font-weight: 600;
  line-height: 1;
}

.palette-swatch code {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 10px;
  letter-spacing: 0.02em;
}

.palette-swatch small {
  font-family: ui-monospace, monospace;
  font-size: 8px;
}

.palette-panel {
  min-width: 0;
  padding: 30px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-left: 1.5px solid #1b1712;
  background: #f7efdd;
}

.palette-head {
  margin-bottom: 16px;
}

.palette-head h2,
.palette-locked h2 {
  margin: 8px 0 8px;
  font-family: 'Didot', 'Bodoni 72', 'Playfair Display', Georgia, serif;
  font-size: clamp(30px, 3.3vw, 44px);
  line-height: 0.95;
  font-weight: 500;
  letter-spacing: -0.025em;
  color: #1b1712;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.palette-head p {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: #5b5042;
}

.palette-form {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.palette-form [data-tie-grid] {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  align-items: start;
  gap: 14px;
}

.palette-form > [data-tie-live] {
  position: absolute;
}

.palette-seed-field {
  position: relative;
  padding-right: 68px;
}

.palette-seed-field .palette-picker {
  position: absolute;
  top: 0;
  right: 0;
  width: 54px;
}

.palette-check [data-slot='field-control'],
.palette-check [data-slot='field-label'] {
  display: contents;
}

.palette-check [data-slot='field-error']:empty {
  display: none;
}

.palette-field {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.palette-field label,
.palette-fieldset legend,
.palette-picker-caption {
  padding: 0;
  font-family: 'Avenir Next', 'Helvetica Neue', sans-serif;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #6a5c49;
}

.palette-field input[type='text'],
.palette-field select {
  width: 100%;
  padding: 8px 2px;
  border: 0;
  border-bottom: 1.5px solid #1b1712;
  border-radius: 0;
  background: transparent;
  color: #1b1712;
  font: inherit;
  font-size: 18px;
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease;
}

.palette-field input[type='text']::placeholder {
  color: #a69883;
  font-style: italic;
}

.palette-field input[type='text']:focus,
.palette-field select:focus {
  outline: none;
  border-bottom-color: #c24d2c;
  box-shadow: 0 2px 0 #c24d2c;
}

.palette-field .palette-seed-row input[type='text'],
.palette-seed-row input[type='text'] {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 15px;
  letter-spacing: 0.03em;
}

.palette-field input[aria-invalid='true'] {
  border-bottom-color: #b3261e;
}

.palette-error {
  min-height: 14px;
  margin: 0;
  font-size: 10px;
  line-height: 1.35;
  color: #a3271d;
}

.palette-seed-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 54px;
  align-items: start;
  gap: 14px;
}

.palette-picker {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding-top: 2px;
}

.palette-picker input[type='color'] {
  width: 46px;
  height: 46px;
  padding: 0;
  border: 1.5px solid #1b1712;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  overflow: hidden;
  appearance: none;
}

.palette-picker input[type='color']::-webkit-color-swatch-wrapper {
  padding: 0;
}

.palette-picker input[type='color']::-webkit-color-swatch {
  border: 0;
  border-radius: 50%;
}

.palette-picker input[type='color']::-moz-color-swatch {
  border: 0;
  border-radius: 50%;
}

.palette-picker input[type='color']:focus-visible {
  outline: 2px solid #c24d2c;
  outline-offset: 3px;
}

.palette-fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.palette-fieldset legend {
  margin-bottom: 6px;
}

.palette-harmonies {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
}

.palette-harmony {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 9px 11px;
  border: 1.5px solid #1b1712;
  border-radius: 2px;
  background: transparent;
  cursor: pointer;
  transition:
    background 160ms ease,
    color 160ms ease,
    transform 160ms ease;
}

.palette-harmony input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.palette-harmony:focus-within {
  outline: 2px solid #c24d2c;
  outline-offset: 2px;
}

.palette-harmony strong {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 14px;
  font-weight: 600;
}

.palette-harmony small {
  font-size: 9px;
  letter-spacing: 0.04em;
  color: #6a5c49;
}

.palette-harmony-active {
  background: #1b1712;
  color: #f7efdd;
  transform: translate(-1px, -1px);
  box-shadow: 2px 2px 0 #c24d2c;
}

.palette-harmony-active small {
  color: #cdbfa7;
}

.palette-mood-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  align-items: start;
  gap: 14px;
}

.palette-field select {
  font-size: 16px;
  cursor: pointer;
}

.palette-check {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  padding-top: 15px;
  font-size: 12px;
  line-height: 1.35;
  color: #3d3428;
  cursor: pointer;
}

.palette-check input {
  width: 17px;
  height: 17px;
  flex: 0 0 auto;
  margin: 0;
  accent-color: #1b1712;
  cursor: pointer;
}

.palette-actions {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 2px;
}

.palette-submit {
  appearance: none;
  flex: 1 1 auto;
  min-height: 46px;
  padding: 11px 18px;
  border: 1.5px solid #1b1712;
  border-radius: 2px;
  background: #1b1712;
  color: #f7efdd;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 3px 3px 0 #c24d2c;
  transition:
    transform 160ms ease,
    box-shadow 160ms ease,
    background 160ms ease;
}

.palette-submit:hover {
  background: #c24d2c;
  transform: translate(-1px, -1px);
  box-shadow: 4px 4px 0 #1b1712;
}

.palette-submit:focus-visible,
.palette-clear:focus-visible,
.palette-again:focus-visible {
  outline: 2px solid #c24d2c;
  outline-offset: 3px;
}

.palette-clear {
  appearance: none;
  padding: 8px 2px;
  border: 0;
  border-bottom: 1px solid transparent;
  background: transparent;
  color: #6a5c49;
  font: inherit;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

.palette-clear:hover {
  color: #1b1712;
  border-bottom-color: #1b1712;
}

.palette-locked {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.palette-locked:focus-visible {
  outline: 2px solid var(--example-focus, #c24d2c);
  outline-offset: 10px;
}

.palette-locked-code {
  margin: 0;
  padding: 10px 12px;
  border: 1.5px dashed #1b1712;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 13px;
  letter-spacing: 0.1em;
  color: #1b1712;
  word-break: break-word;
}

.palette-locked-meta {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  padding: 12px 0;
  border-top: 1.5px solid #1b1712;
  border-bottom: 1.5px solid #1b1712;
}

.palette-locked-meta span {
  display: block;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #6a5c49;
}

.palette-locked-meta strong {
  display: block;
  margin-top: 4px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 14px;
  font-style: italic;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.palette-locked-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.palette-locked-row {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 9px;
  font-size: 11px;
}

.palette-locked-chip {
  width: 28px;
  height: 28px;
  border: 1.5px solid #1b1712;
  border-radius: 50%;
}

.palette-locked-name {
  font-family: Georgia, 'Times New Roman', serif;
  font-style: italic;
  font-size: 13px;
  overflow-wrap: anywhere;
}

.palette-locked-row code {
  font-family: ui-monospace, monospace;
  font-size: 10px;
}

.palette-locked-row small {
  font-family: ui-monospace, monospace;
  font-size: 9px;
  color: #6a5c49;
  white-space: nowrap;
}

.palette-locked-note {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: #5b5042;
}

.palette-again {
  width: 100%;
  flex: none;
}

@media (max-width: 880px) {
  .palette-stage {
    grid-template-columns: minmax(0, 1fr);
  }

  .palette-panel {
    border-left: 0;
    border-top: 1.5px solid #1b1712;
    padding: 26px 24px;
  }

  .palette-art {
    padding: 22px 22px 24px;
  }

  .palette-composition {
    max-width: 560px;
  }
}

@media (max-width: 560px) {
  .palette-stage {
    box-shadow: 5px 5px 0 rgba(27, 23, 18, 0.16);
  }

  .palette-art {
    padding: 18px 14px 18px;
  }

  .palette-panel {
    padding: 22px 16px;
  }

  .palette-art-title {
    font-size: 32px;
  }

  .palette-swatches {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .palette-swatch {
    min-height: 92px;
  }

  .palette-mood-row {
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
  }

  .palette-check {
    padding-top: 6px;
    min-height: 38px;
  }

  .palette-actions {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  .palette-locked-row {
    grid-template-columns: 26px minmax(0, 1fr) auto;
  }

  .palette-locked-row small {
    grid-column: 2 / -1;
    justify-self: start;
  }
}

@media (max-width: 360px) {
  .palette-harmonies {
    grid-template-columns: minmax(0, 1fr);
  }

  .palette-swatches {
    grid-template-columns: minmax(0, 1fr);
  }

  .palette-locked-meta {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .palette-swatch,
  .palette-submit,
  .palette-harmony {
    transition: none;
  }
}
`;export{e as default};