var e=`.terrain-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
  overflow: hidden;
  border-radius: 16px;
  border: 1px solid #2e5942;
  background: #163226;
  color: #203a2d;
  font-family: 'Optima', 'Gill Sans', 'Trebuchet MS', sans-serif;
  box-shadow: 0 20px 50px rgba(15, 38, 27, 0.32);
}

.terrain-stage,
.terrain-stage * {
  box-sizing: border-box;
}

.terrain-art {
  min-width: 0;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background:
    radial-gradient(circle at 14% 12%, rgba(191, 90, 54, 0.16), transparent 34%),
    linear-gradient(160deg, #1b3a2c, #143024 68%);
}

.terrain-art-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.terrain-kicker {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #e59a72;
}

.terrain-coords {
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: 0.08em;
  color: #b6c3ae;
  white-space: nowrap;
}

.terrain-route-caption {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.terrain-route-caption strong {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #f5ebd4;
}

.terrain-route-caption span {
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: 0.06em;
  color: #b6c3ae;
}

.terrain-map {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 8px;
  border: 1.5px solid #a98f63;
  box-shadow:
    0 14px 32px rgba(7, 19, 13, 0.32),
    inset 0 0 0 1px rgba(255, 250, 235, 0.25);
}

.terrain-map-label {
  fill: #4d3f2a;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 6.6px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.terrain-map-sub {
  fill: #5c4a30;
  font-family: ui-monospace, monospace;
  font-size: 7px;
  letter-spacing: 0.04em;
}

.terrain-trail {
  animation: terrain-trail-move 2.8s linear infinite;
}

.terrain-marker-pulse {
  transform-box: fill-box;
  transform-origin: center;
  animation: terrain-pulse 2.4s ease-out infinite;
}

.terrain-art-foot {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid rgba(240, 230, 205, 0.22);
}

.terrain-foot-key {
  display: block;
  font-family: ui-monospace, monospace;
  font-size: 8px;
  letter-spacing: 0.14em;
  color: #bfa98a;
}

.terrain-art-foot strong {
  display: block;
  margin-top: 3px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: #f7efdd;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.terrain-panel {
  min-width: 0;
  padding: 28px 26px 26px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-left: 2px solid #953e21;
  background:
    repeating-linear-gradient(0deg, rgba(30, 60, 44, 0.045) 0 1px, transparent 1px 5px), #e9ecd9;
}

.terrain-panel-kicker {
  display: block;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #a54a29;
}

.terrain-head {
  margin-bottom: 15px;
}

.terrain-head h2,
.terrain-permit h2 {
  margin: 8px 0 8px;
  font-size: clamp(26px, 2.8vw, 36px);
  line-height: 1;
  font-weight: 700;
  letter-spacing: 0.005em;
  text-transform: uppercase;
  color: #1f3a2d;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.terrain-head p {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: #536552;
}

.terrain-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.terrain-form [data-tie-grid] {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
  gap: 10px;
}

.terrain-form [data-tie-grid]:has(.terrain-party) {
  grid-template-columns: minmax(0, 1fr) 82px;
}

.terrain-form [data-slot='field-control'] {
  display: flex;
  flex-direction: column;
}

.terrain-form > [data-tie-live] {
  position: absolute;
}

.terrain-field {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.terrain-field label,
.terrain-fieldset legend {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
  padding: 0;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #4f6556;
}

.terrain-field output {
  color: #a54a29;
  font-size: 10px;
  letter-spacing: 0.02em;
}

.terrain-field input[type='text'],
.terrain-field input[role='spinbutton'],
.terrain-field select {
  width: 100%;
  min-height: 36px;
  padding: 8px 9px;
  border: 1px solid #9fae95;
  border-radius: 4px;
  background: #f7f4e4;
  color: #223a2e;
  font: inherit;
  font-size: 13px;
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease;
}

.terrain-field input::placeholder {
  color: #8a9884;
}

.terrain-field input:focus,
.terrain-field select:focus {
  outline: none;
  border-color: #953e21;
  box-shadow: 0 0 0 3px rgba(191, 90, 54, 0.14);
}

.terrain-field [aria-invalid='true'] {
  border-color: #b3261e;
}

.terrain-field input[type='range'] {
  width: 100%;
  min-height: 28px;
  margin: 0;
  accent-color: #953e21;
  cursor: pointer;
}

.terrain-error {
  min-height: 13px;
  margin: 0;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  line-height: 1.35;
  color: #a33a22;
}

.terrain-fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.terrain-fieldset legend {
  margin-bottom: 6px;
}

.terrain-difficulties {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.terrain-difficulty {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 7px 9px;
  border: 1px solid #9fae95;
  border-radius: 4px;
  background: #f4f0df;
  cursor: pointer;
  transition:
    background 160ms ease,
    border-color 160ms ease,
    color 160ms ease;
}

.terrain-difficulty input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.terrain-difficulty:focus-within {
  outline: 2px solid #953e21;
  outline-offset: 2px;
}

.terrain-difficulty strong {
  font-size: 12px;
  font-weight: 700;
  color: #284232;
}

.terrain-difficulty small {
  font-family: ui-monospace, monospace;
  font-size: 8px;
  letter-spacing: 0.02em;
  color: #506049;
}

.terrain-difficulty-active {
  border-color: #953e21;
  background: #953e21;
  box-shadow: 0 4px 12px rgba(191, 90, 54, 0.22);
}

.terrain-difficulty-active strong {
  color: #fff7e6;
}

.terrain-difficulty-active small {
  color: #fff7e6;
}

.terrain-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 2px;
}

.terrain-submit {
  appearance: none;
  flex: 1 1 auto;
  min-height: 44px;
  padding: 11px 16px;
  border: 1px solid #8a3d24;
  border-radius: 4px;
  background: #953e21;
  color: #fff7e6;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(191, 90, 54, 0.24);
  transition:
    background 160ms ease,
    transform 160ms ease,
    box-shadow 160ms ease;
}

.terrain-submit:hover {
  background: #a94b2a;
  transform: translateY(-1px);
  box-shadow: 0 9px 20px rgba(191, 90, 54, 0.3);
}

.terrain-submit:focus-visible,
.terrain-clear:focus-visible,
.terrain-again:focus-visible {
  outline: 2px solid #1f3a2d;
  outline-offset: 2px;
}

.terrain-clear {
  appearance: none;
  min-height: 44px;
  padding: 10px 12px;
  border: 1px solid #9fae95;
  border-radius: 4px;
  background: transparent;
  color: #4f6556;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

.terrain-clear:hover {
  border-color: #953e21;
  color: #a54a29;
}

.terrain-permit {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.terrain-permit:focus-visible {
  outline: 2px solid var(--example-focus, #1f3a2d);
  outline-offset: 10px;
  border-radius: 6px;
}

.terrain-permit-card {
  position: relative;
  padding: 16px;
  border: 1.5px solid #315b43;
  border-radius: 6px;
  background: #f8f2e0;
  box-shadow: 0 8px 20px rgba(30, 60, 44, 0.1);
}

.terrain-permit-stamp {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 3px 7px;
  border: 2px solid #4c7a4b;
  border-radius: 2px;
  color: #4c7a4b;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.14em;
  transform: rotate(-5deg);
  opacity: 0.85;
}

.terrain-permit-top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 92px;
  gap: 10px;
  padding-right: 74px;
}

.terrain-permit-key {
  display: block;
  font-family: ui-monospace, monospace;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #6d7b66;
}

.terrain-permit-top strong {
  display: block;
  margin-top: 3px;
  font-size: 13px;
  font-weight: 700;
  color: #223a2e;
  overflow-wrap: anywhere;
}

.terrain-permit-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px 12px;
  margin: 13px 0;
  padding: 11px 0;
  border-top: 1px dashed #b8a378;
  border-bottom: 1px dashed #b8a378;
}

.terrain-permit-grid dt {
  font-family: ui-monospace, monospace;
  font-size: 8px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #6d7b66;
}

.terrain-permit-grid dd {
  margin: 2px 0 0;
  font-size: 12px;
  font-weight: 700;
  color: #223a2e;
}

.terrain-permit-gear {
  margin-bottom: 11px;
}

.terrain-gear-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 6px;
}

.terrain-gear-chip {
  padding: 3px 8px;
  border: 1px solid #bfa87c;
  border-radius: 999px;
  background: #efe4c8;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  color: #4b3e2b;
}

.terrain-permit-code {
  padding-top: 10px;
  border-top: 1px dashed #b8a378;
  font-family: ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: 0.12em;
  color: #315b43;
  text-align: center;
  word-break: break-word;
}

.terrain-permit-note {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: #536552;
}

.terrain-again {
  width: 100%;
  flex: none;
}

@keyframes terrain-trail-move {
  to {
    stroke-dashoffset: -24;
  }
}

@keyframes terrain-pulse {
  0% {
    transform: scale(0.65);
    opacity: 0.55;
  }
  70% {
    transform: scale(1.25);
    opacity: 0;
  }
  100% {
    transform: scale(1.25);
    opacity: 0;
  }
}

@media (max-width: 880px) {
  .terrain-stage {
    grid-template-columns: minmax(0, 1fr);
  }

  .terrain-art {
    padding: 18px;
  }

  .terrain-map {
    max-width: 640px;
    margin: 0 auto;
  }

  .terrain-panel {
    border-left: 0;
    border-top: 2px solid #953e21;
    padding: 24px 22px;
  }
}

@media (max-width: 560px) {
  .terrain-stage {
    border-radius: 12px;
  }

  .terrain-art {
    padding: 14px 12px;
    gap: 10px;
  }

  .terrain-art-foot {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .terrain-panel {
    padding: 20px 14px;
  }

  .terrain-row,
  .terrain-row-lead {
    grid-template-columns: minmax(0, 1fr);
  }

  .terrain-actions {
    flex-direction: column;
    align-items: stretch;
    gap: 7px;
  }

  .terrain-head h2,
  .terrain-permit h2 {
    font-size: 27px;
  }

  .terrain-permit-top {
    grid-template-columns: minmax(0, 1fr);
    padding-right: 0;
  }

  .terrain-permit-card {
    padding-top: 36px;
  }
}

@media (max-width: 360px) {
  .terrain-difficulties {
    grid-template-columns: minmax(0, 1fr);
  }

  .terrain-route-caption {
    flex-direction: column;
    gap: 3px;
  }

  .terrain-art-foot strong {
    font-size: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .terrain-trail,
  .terrain-marker-pulse {
    animation: none;
  }
}
`;export{e as default};