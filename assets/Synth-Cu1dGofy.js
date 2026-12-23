var e=`.synth-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  overflow: hidden;
  border-radius: 12px;
  border: 1px solid #3b3f2d;
  background: #121310;
  color: #eef1dd;
  font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif;
  box-shadow: 0 22px 54px rgba(8, 10, 5, 0.45);
}

.synth-stage,
.synth-stage * {
  box-sizing: border-box;
}

.synth-panel {
  min-width: 0;
  padding: 28px 26px 26px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: linear-gradient(180deg, rgba(232, 255, 56, 0.04), transparent 30%), #171814;
  border-right: 1px solid #2b2e23;
}

.synth-head {
  margin-bottom: 16px;
}

.synth-kicker {
  display: block;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #e8ff38;
}

.synth-head h2,
.synth-saved h3 {
  margin: 8px 0 7px;
  font-family: 'Arial Narrow', 'Helvetica Neue', sans-serif;
  font-size: clamp(27px, 2.9vw, 38px);
  line-height: 0.98;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.015em;
  color: #f2f4e7;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.synth-head p {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: #9ea48a;
}

.synth-form {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.synth-field {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.synth-field label,
.synth-fieldset legend {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
  padding: 0;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #a7ad94;
}

.synth-field output {
  color: #e8ff38;
  font-size: 10px;
  letter-spacing: 0.04em;
}

.synth-field input[type='text'] {
  width: 100%;
  padding: 9px 11px;
  border: 1px solid #3b3f2d;
  border-radius: 4px;
  background: #0d0f0b;
  color: #f2f4e7;
  font: inherit;
  font-size: 14px;
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease;
}

.synth-field input::placeholder {
  color: #5d6350;
}

.synth-field input:focus {
  outline: none;
  border-color: #e8ff38;
  box-shadow: 0 0 0 3px rgba(232, 255, 56, 0.14);
}

.synth-field input[aria-invalid='true'] {
  border-color: #ff7a54;
}

.synth-error {
  min-height: 13px;
  margin: 0;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  line-height: 1.35;
  color: #ff9a7a;
}

.synth-fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.synth-fieldset legend {
  margin-bottom: 6px;
}

.synth-shapes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}

.synth-shape {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 9px;
  border: 1px solid #3b3f2d;
  border-radius: 4px;
  background: #0d0f0b;
  color: #c9cfb6;
  cursor: pointer;
  transition:
    border-color 160ms ease,
    background 160ms ease,
    color 160ms ease,
    transform 160ms ease;
}

.synth-shape input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.synth-shape:focus-within {
  outline: 2px solid #e8ff38;
  outline-offset: 2px;
}

.synth-shape:hover {
  border-color: #6a7350;
}

.synth-shape-icon {
  width: 34px;
  height: 16px;
  flex: 0 0 auto;
  color: currentColor;
}

.synth-shape-copy {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.synth-shape-copy strong {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.synth-shape-copy small {
  font-family: ui-monospace, monospace;
  font-size: 8px;
  letter-spacing: 0.06em;
  color: #858b73;
}

.synth-shape-active {
  border-color: #e8ff38;
  background: #e8ff38;
  color: #11130d;
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(232, 255, 56, 0.16);
}

.synth-shape-active small {
  color: #43492d;
}

.synth-sliders {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 14px;
  align-items: start;
}

.synth-sliders input[type='range'] {
  width: 100%;
  min-height: 28px;
  margin: 0;
  accent-color: #e8ff38;
  cursor: pointer;
}

.synth-toggle-wrap {
  display: flex;
  align-items: flex-end;
  min-height: 54px;
  padding-bottom: 15px;
}

.synth-toggle {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
}

.synth-toggle input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  pointer-events: none;
}

.synth-toggle-track {
  width: 42px;
  height: 23px;
  flex: 0 0 auto;
  padding: 3px;
  border-radius: 999px;
  border: 1px solid #4a4f38;
  background: #0c0e0a;
  display: flex;
  align-items: center;
  transition:
    background 160ms ease,
    border-color 160ms ease;
}

.synth-toggle-thumb {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: #7e8568;
  transition:
    transform 160ms ease,
    background 160ms ease;
}

.synth-toggle input:checked + .synth-toggle-track {
  background: #e8ff38;
  border-color: #e8ff38;
}

.synth-toggle input:checked + .synth-toggle-track .synth-toggle-thumb {
  transform: translateX(19px);
  background: #141610;
}

.synth-toggle input:focus-visible + .synth-toggle-track {
  outline: 2px solid #e8ff38;
  outline-offset: 2px;
}

.synth-toggle-copy {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.synth-toggle-copy strong {
  font-family: ui-monospace, monospace;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #d6dcc1;
}

.synth-toggle-copy small {
  font-family: ui-monospace, monospace;
  font-size: 8px;
  color: #7f866e;
}

.synth-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 2px;
}

.synth-submit {
  appearance: none;
  flex: 1 1 auto;
  min-height: 44px;
  padding: 11px 18px;
  border: 1px solid #e8ff38;
  border-radius: 4px;
  background: #e8ff38;
  color: #10120c;
  font: inherit;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(232, 255, 56, 0.2);
  transition:
    background 160ms ease,
    transform 160ms ease,
    box-shadow 160ms ease;
}

.synth-submit:hover {
  background: #f5ff8a;
  transform: translateY(-1px);
  box-shadow: 0 9px 22px rgba(232, 255, 56, 0.28);
}

.synth-submit:focus-visible,
.synth-clear:focus-visible,
.synth-again:focus-visible {
  outline: 2px solid #36e0ff;
  outline-offset: 2px;
}

.synth-clear {
  appearance: none;
  min-height: 44px;
  padding: 11px 13px;
  border: 1px solid #3b3f2d;
  border-radius: 4px;
  background: transparent;
  color: #9ea48a;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    border-color 160ms ease,
    color 160ms ease;
}

.synth-clear:hover {
  border-color: #e8ff38;
  color: #e8ff38;
}

.synth-saved {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.synth-saved:focus-visible {
  outline: 2px solid var(--example-focus, #36e0ff);
  outline-offset: 10px;
  border-radius: 5px;
}

.synth-saved-card {
  display: flex;
  flex-direction: column;
  gap: 11px;
  padding: 14px;
  border: 1px solid #3b3f2d;
  border-radius: 5px;
  background: linear-gradient(150deg, rgba(232, 255, 56, 0.07), transparent 40%), #0d0f0b;
}

.synth-saved-code {
  padding: 8px 10px;
  border: 1px dashed #e8ff38;
  border-radius: 2px;
  font-family: ui-monospace, monospace;
  font-size: 13px;
  letter-spacing: 0.12em;
  color: #e8ff38;
  text-align: center;
  word-break: break-word;
}

.synth-saved-list {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.synth-saved-list dt {
  font-family: ui-monospace, monospace;
  font-size: 8px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #858b73;
}

.synth-saved-list dd {
  margin: 3px 0 0;
  font-size: 12px;
  font-weight: 600;
  color: #f0f3df;
}

.synth-saved-bars {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.synth-saved-bars span {
  display: block;
  height: 5px;
  min-width: 4%;
  border-radius: 999px;
  background: #e8ff38;
}

.synth-saved-bars span:nth-child(2) {
  background: #ff5c28;
}

.synth-saved-bars span:nth-child(3) {
  background: #36e0ff;
}

.synth-saved-note {
  margin: 0;
  font-size: 11px;
  line-height: 1.5;
  color: #9ea48a;
}

.synth-again {
  width: 100%;
  flex: none;
}

.synth-art {
  min-width: 0;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  border-left: 0;
  background:
    radial-gradient(circle at 70% 18%, rgba(54, 224, 255, 0.08), transparent 38%),
    repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.022) 0 1px, transparent 1px 18px), #0b0c08;
}

.synth-art-head {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.synth-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 2px;
  background: #ff5c28;
  color: #10120c;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.14em;
}

.synth-badge::before {
  content: '';
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #10120c;
  animation: synth-led 1.8s ease-in-out infinite;
}

.synth-art-label {
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: 0.16em;
  color: #8f967c;
  text-transform: uppercase;
}

.synth-art-value {
  margin-left: auto;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: 0.08em;
  color: #e8ff38;
  white-space: nowrap;
}

.synth-rack {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 14px;
  box-shadow:
    0 0 0 1px #262a1d,
    0 18px 40px rgba(0, 0, 0, 0.45);
}

.synth-svg-label,
.synth-svg-value,
.synth-svg-muted,
.synth-module-title,
.synth-module-meta {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-weight: 700;
}

.synth-svg-label {
  fill: #aeb593;
  font-size: 9px;
  letter-spacing: 1.6px;
}

.synth-svg-value {
  fill: #e8ff38;
  font-size: 9px;
  letter-spacing: 1.2px;
}

.synth-svg-muted {
  fill: #757c61;
  font-size: 8px;
  letter-spacing: 1px;
  font-weight: 400;
}

.synth-module-title {
  fill: #eef1dd;
  font-size: 9px;
  letter-spacing: 1.4px;
}

.synth-module-meta {
  fill: #898f73;
  font-size: 7.5px;
  letter-spacing: 1px;
  font-weight: 500;
}

.synth-cables path {
  transition: d 200ms ease;
}

.synth-art-foot {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-top: auto;
  padding-top: 11px;
  border-top: 1px solid #2b2e23;
}

.synth-foot-key {
  display: block;
  font-family: ui-monospace, monospace;
  font-size: 8px;
  letter-spacing: 0.14em;
  color: #7e8568;
}

.synth-art-foot strong {
  display: block;
  margin-top: 3px;
  font-family: ui-monospace, monospace;
  font-size: 11px;
  color: #e8ff38;
  white-space: nowrap;
}

@keyframes synth-led {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.25;
  }
}

@media (max-width: 900px) {
  .synth-stage {
    grid-template-columns: minmax(0, 1fr);
  }

  .synth-panel {
    border-right: 0;
    border-bottom: 1px solid #2b2e23;
    padding: 24px 22px;
  }

  .synth-art {
    padding: 18px;
  }

  .synth-rack {
    max-width: 620px;
    margin: 0 auto;
  }
}

@media (max-width: 560px) {
  .synth-stage {
    border-radius: 8px;
  }

  .synth-panel {
    padding: 20px 14px;
  }

  .synth-art {
    padding: 14px 12px;
    gap: 10px;
  }

  .synth-sliders {
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
  }

  .synth-toggle-wrap {
    min-height: 44px;
    padding-bottom: 8px;
  }

  .synth-art-foot {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .synth-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .synth-saved-list {
    grid-template-columns: minmax(0, 1fr);
  }

  .synth-head h2,
  .synth-saved h3 {
    font-size: 28px;
  }
}

@media (max-width: 380px) {
  .synth-shapes {
    grid-template-columns: minmax(0, 1fr);
  }

  .synth-art-value {
    margin-left: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .synth-badge::before {
    animation: none;
  }

  .synth-cables path,
  .synth-submit,
  .synth-shape {
    transition: none;
  }
}
`;export{e as default};