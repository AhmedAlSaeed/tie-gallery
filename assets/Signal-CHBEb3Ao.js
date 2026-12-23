var e=`.signal-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  border-radius: 8px;
  border: 2px solid #244d38;
  background:
    radial-gradient(circle at 78% 8%, rgba(77, 255, 176, 0.13), transparent 34%),
    linear-gradient(180deg, #07150d, #040b08);
  color: #c9ffdd;
  font-family: 'OCR A Std', 'Courier New', ui-monospace, monospace;
  box-shadow:
    0 18px 50px rgba(0, 12, 6, 0.5),
    inset 0 0 0 1px #0e2419;
}

.signal-stage,
.signal-stage * {
  box-sizing: border-box;
}

.signal-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 20px;
}

.signal-kicker {
  display: block;
  font-size: 10px;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: #4dffb0;
}

.signal-head h2 {
  margin: 6px 0 0;
  font-family: 'Arial Narrow', 'Helvetica Neue', sans-serif;
  font-size: clamp(23px, 2.6vw, 34px);
  line-height: 1;
  font-weight: 700;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  color: #e1ffed;
}

.signal-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border: 1px solid #8a5a20;
  background: #20160a;
  font-size: 10px;
  letter-spacing: 0.14em;
  color: #ffd166;
}

.signal-status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ffd166;
  box-shadow: 0 0 9px #ffb347;
}

.signal-status-locked {
  border-color: #2f8b60;
  background: #0b2418;
  color: #4dffb0;
}

.signal-status-locked .signal-status-dot {
  background: #4dffb0;
  box-shadow: 0 0 10px #4dffb0;
  animation: signal-pulse 1.8s ease-in-out infinite;
}

.signal-screen {
  position: relative;
  overflow: hidden;
  border-radius: 4px;
  border: 1px solid #2a7150;
  background: #020905;
  box-shadow:
    0 0 34px rgba(77, 255, 176, 0.11),
    inset 0 0 26px rgba(0, 0, 0, 0.8);
}

.signal-screen-meta {
  position: absolute;
  top: 10px;
  left: 14px;
  right: 14px;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  font-size: 9px;
  letter-spacing: 0.16em;
  color: #7ed8aa;
  pointer-events: none;
}

.signal-wave {
  display: block;
  width: 100%;
  height: clamp(170px, 23vw, 224px);
}

.signal-scan {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(
    180deg,
    rgba(2, 10, 5, 0.2) 0px,
    rgba(2, 10, 5, 0.2) 2px,
    transparent 2px,
    transparent 4px
  );
}

.signal-scan::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 46px;
  top: -46px;
  background: linear-gradient(180deg, transparent, rgba(77, 255, 176, 0.12), transparent);
  animation: signal-sweep 5.5s linear infinite;
}

.signal-body {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 18px;
  flex: 1 1 auto;
  min-height: 0;
}

.signal-form {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.signal-field {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.signal-field label,
.signal-fieldset legend {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 0;
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #7ed8aa;
}

.signal-count {
  color: #ffd166;
}

.signal-field input[type='text'],
.signal-field textarea,
.signal-field select {
  width: 100%;
  padding: 9px 11px;
  border-radius: 3px;
  border: 1px solid #205d3d;
  background: #04130b;
  color: #d8ffe7;
  font: inherit;
  font-size: 13px;
  line-height: 1.45;
  color-scheme: dark;
}

.signal-field textarea {
  resize: vertical;
  min-height: 78px;
}

.signal-field input::placeholder,
.signal-field textarea::placeholder {
  color: #487861;
}

.signal-field input:focus,
.signal-field textarea:focus,
.signal-field select:focus {
  outline: none;
  border-color: #4dffb0;
  box-shadow: 0 0 0 3px rgba(77, 255, 176, 0.14);
}

.signal-field [aria-invalid='true'] {
  border-color: #ff7a7a;
}

.signal-field input[type='range'] {
  width: 100%;
  min-height: 32px;
  margin: 0;
  accent-color: #4dffb0;
}

.signal-error {
  min-height: 14px;
  margin: 0;
  font-size: 10px;
  line-height: 1.35;
  color: #ff9b8f;
}

.signal-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.signal-fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.signal-fieldset legend {
  margin-bottom: 6px;
}

.signal-modes {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.signal-mode {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 9px;
  border: 1px solid #205d3d;
  background: #04130b;
  cursor: pointer;
  transition:
    border-color 160ms ease,
    background 160ms ease;
}

.signal-mode input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.signal-mode:focus-within {
  outline: 2px solid #4dffb0;
  outline-offset: 2px;
}

.signal-mode strong {
  font-size: 12px;
  letter-spacing: 0.08em;
  color: #d8ffe7;
}

.signal-mode small {
  font-size: 9px;
  color: #659c7f;
}

.signal-mode-active {
  border-color: #4dffb0;
  background: #0b2a1a;
  box-shadow: inset 0 0 14px rgba(77, 255, 176, 0.12);
}

.signal-mode-active strong {
  color: #4dffb0;
}

.signal-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
}

.signal-submit {
  appearance: none;
  flex: 1 1 auto;
  min-height: 44px;
  padding: 11px 16px;
  border: 1px solid #4dffb0;
  border-radius: 3px;
  background: #4dffb0;
  color: #032012;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 0 22px rgba(77, 255, 176, 0.24);
  transition:
    background 160ms ease,
    transform 160ms ease;
}

.signal-submit:hover {
  background: #8effca;
  transform: translateY(-1px);
}

.signal-submit:focus-visible,
.signal-clear:focus-visible,
.signal-again:focus-visible {
  outline: 2px solid #ffd166;
  outline-offset: 2px;
}

.signal-clear {
  appearance: none;
  min-height: 44px;
  padding: 11px 13px;
  border: 1px solid #7a4f1a;
  border-radius: 3px;
  background: transparent;
  color: #ffd166;
  font: inherit;
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
}

.signal-clear:hover {
  background: rgba(255, 209, 102, 0.1);
}

.signal-telemetry {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  border: 1px solid #1d5238;
  border-radius: 4px;
  background:
    repeating-linear-gradient(0deg, rgba(77, 255, 176, 0.035) 0 1px, transparent 1px 14px),
    rgba(4, 17, 10, 0.85);
}

.signal-telemetry-label {
  font-size: 9px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #4dffb0;
}

.signal-meter {
  display: flex;
  align-items: flex-end;
  gap: 5px;
  height: 92px;
  padding: 8px;
  border: 1px solid #1c4a34;
  background: #020905;
}

.signal-meter-bar {
  flex: 1 1 0;
  min-width: 2px;
  background: linear-gradient(180deg, #ffd166 0%, #4dffb0 55%, #1e7d54 100%);
  box-shadow: 0 0 6px rgba(77, 255, 176, 0.3);
  transition: height 220ms ease;
}

.signal-stats {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.signal-stats div {
  min-width: 0;
}

.signal-stats dt {
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #659c7f;
}

.signal-stats dd {
  margin: 3px 0 0;
  font-size: 12px;
  line-height: 1.4;
  color: #d8ffe7;
  word-break: break-word;
}

.signal-stats dd.signal-echo-live {
  min-height: 32px;
  color: #ffd166;
  letter-spacing: 0.06em;
  word-break: break-all;
}

.signal-note {
  margin: 0;
  font-size: 11px;
  line-height: 1.5;
  color: #76aa8f;
}

.signal-receipt {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.signal-receipt:focus-visible {
  outline: 2px solid var(--example-focus, #ffd166);
  outline-offset: 10px;
}

.signal-receipt h3 {
  margin: 0;
  font-family: 'Arial Narrow', 'Helvetica Neue', sans-serif;
  font-size: 26px;
  line-height: 1.05;
  text-transform: uppercase;
  color: #e1ffed;
}

.signal-receipt-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  border: 1px solid #2f8b60;
  border-radius: 4px;
  background: rgba(6, 24, 15, 0.9);
  box-shadow: inset 0 0 20px rgba(77, 255, 176, 0.06);
}

.signal-receipt-code {
  padding: 8px 10px;
  border: 1px dashed #4dffb0;
  font-size: 14px;
  letter-spacing: 0.16em;
  color: #4dffb0;
  text-align: center;
  word-break: break-word;
}

.signal-receipt-echo p {
  margin: 6px 0 0;
  font-size: 15px;
  line-height: 1.5;
  letter-spacing: 0.08em;
  color: #ffd166;
  word-break: break-word;
}

.signal-again {
  width: 100%;
  flex: none;
}

@keyframes signal-pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
}

@keyframes signal-sweep {
  to {
    top: 100%;
  }
}

@media (max-width: 820px) {
  .signal-body {
    grid-template-columns: minmax(0, 1fr);
  }

  .signal-stage {
    padding: 20px;
  }

  .signal-meter {
    height: 68px;
  }

  .signal-telemetry {
    order: 2;
  }
}

@media (max-width: 560px) {
  .signal-stage {
    padding: 16px 12px;
    gap: 14px;
  }

  .signal-head h2 {
    font-size: 24px;
  }

  .signal-row,
  .signal-stats {
    grid-template-columns: minmax(0, 1fr);
  }

  .signal-modes {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .signal-screen-meta {
    font-size: 8px;
  }

  .signal-wave {
    height: 168px;
  }

  .signal-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .signal-receipt h3 {
    font-size: 22px;
  }
}

@media (max-width: 360px) {
  .signal-modes {
    grid-template-columns: minmax(0, 1fr);
  }

  .signal-meter {
    gap: 3px;
    height: 56px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .signal-status-locked .signal-status-dot,
  .signal-scan::after {
    animation: none;
  }
}
`;export{e as default};