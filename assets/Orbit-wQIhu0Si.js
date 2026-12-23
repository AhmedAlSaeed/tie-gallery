var e=`.orbit-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
  gap: 0;
  overflow: hidden;
  border-radius: 28px;
  border: 1px solid #26325f;
  background:
    radial-gradient(circle at 12% 16%, rgba(99, 102, 241, 0.22), transparent 42%),
    radial-gradient(circle at 82% 78%, rgba(236, 72, 153, 0.12), transparent 46%), #060818;
  color: #edf3ff;
  font-family: 'Space Grotesk', 'Avenir Next', 'Trebuchet MS', sans-serif;
  box-shadow: 0 24px 60px rgba(4, 6, 26, 0.45);
}

.orbit-stage,
.orbit-stage * {
  box-sizing: border-box;
}

.orbit-art {
  min-width: 0;
  padding: 26px 0 26px 26px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.orbit-art-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-right: 16px;
}

.orbit-kicker {
  font-family: 'IBM Plex Mono', 'SFMono-Regular', ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #88a6ff;
}

.orbit-live-dot {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: 'IBM Plex Mono', 'SFMono-Regular', ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: 0.16em;
  color: #7df9ff;
}

.orbit-live-dot::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #7df9ff;
  box-shadow: 0 0 10px #7df9ff;
  animation: orbit-blink 2.4s ease-in-out infinite;
}

.orbit-map {
  display: block;
  width: 100%;
  height: auto;
  min-height: 0;
  border-radius: 26px;
  box-shadow: inset 0 0 0 1px rgba(125, 249, 255, 0.08);
}

.orbit-map-label {
  fill: #dfe9ff;
  font-family: 'Space Grotesk', 'Avenir Next', sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.orbit-hub-label {
  fill: #9fdcff;
  font-size: 9px;
  letter-spacing: 0.22em;
}

.orbit-map-sub {
  fill: #8fa5d8;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 7px;
  letter-spacing: 0.14em;
}

.orbit-node {
  cursor: pointer;
  outline: none;
}

.orbit-node circle {
  transition:
    opacity 180ms ease,
    r 180ms ease;
}

.orbit-node:hover circle:nth-child(2),
.orbit-node:focus-visible circle:nth-child(2) {
  opacity: 0.4;
}

.orbit-node:focus-visible circle:nth-child(4) {
  stroke: #ffffff;
  stroke-width: 2;
  opacity: 1;
}

.orbit-node-active .orbit-map-label {
  fill: #ffffff;
  font-weight: 700;
}

.orbit-node-active circle:nth-child(4) {
  stroke-width: 1.8;
  opacity: 0.95;
}

.orbit-selected-orbit {
  animation: orbit-dash 12s linear infinite;
}

.orbit-route-layer path:nth-child(2) {
  animation: orbit-route-flow 3.2s linear infinite;
}

.orbit-stars circle {
  animation: orbit-twinkle 4.5s ease-in-out infinite alternate;
}

.orbit-stars circle:nth-child(3n) {
  animation-duration: 6.4s;
}

.orbit-ship {
  animation: orbit-ship-pulse 2.8s ease-in-out infinite;
}

.orbit-readout-key,
.orbit-art-key {
  font-family: 'IBM Plex Mono', 'SFMono-Regular', ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #8297d4;
  display: block;
}

.orbit-readout-value {
  fill: #7df9ff;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 12px;
  letter-spacing: 0.08em;
}

.orbit-art-foot {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-right: 18px;
  padding: 13px 16px;
  border-radius: 16px;
  border: 1px solid rgba(94, 123, 255, 0.28);
  background: rgba(10, 14, 40, 0.72);
}

.orbit-art-foot strong {
  display: block;
  margin-top: 3px;
  font-size: 14px;
  font-weight: 600;
  color: #f2f7ff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.orbit-panel {
  min-width: 0;
  padding: 30px 30px 28px 28px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: linear-gradient(180deg, rgba(13, 18, 48, 0.4), rgba(6, 8, 24, 0.72));
  border-left: 1px solid rgba(94, 123, 255, 0.22);
}

.orbit-head {
  margin-bottom: 18px;
}

.orbit-head h2,
.orbit-ticket h2 {
  margin: 8px 0 8px;
  font-size: clamp(24px, 2.4vw, 32px);
  line-height: 1.08;
  letter-spacing: -0.025em;
  font-weight: 700;
  color: #f5f9ff;
  text-wrap: balance;
}

.orbit-head p,
.orbit-ticket-note {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: #9fb0dc;
}

.orbit-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.orbit-fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.orbit-fieldset legend {
  padding: 0;
  margin-bottom: 7px;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #88a6ff;
}

.orbit-dest-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(132px, 1fr));
  gap: 6px;
}

.orbit-dest {
  appearance: none;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 42px;
  padding: 7px 9px;
  border-radius: 11px;
  border: 1px solid rgba(94, 123, 255, 0.32);
  background: rgba(8, 12, 36, 0.7);
  color: #dce8ff;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    border-color 160ms ease,
    background 160ms ease,
    transform 160ms ease;
}

.orbit-dest:hover {
  border-color: rgba(125, 249, 255, 0.65);
  background: rgba(18, 26, 70, 0.9);
}

.orbit-dest:focus-visible,
.orbit-cabin:focus-within,
.orbit-submit:focus-visible,
.orbit-clear:focus-visible,
.orbit-again:focus-visible {
  outline: 2px solid #7df9ff;
  outline-offset: 2px;
}

.orbit-dest-active {
  border-color: #7df9ff;
  background: rgba(27, 42, 104, 0.92);
  box-shadow: 0 0 0 1px rgba(125, 249, 255, 0.35);
}

.orbit-dest-dot {
  width: 8px;
  height: 8px;
  flex: 0 0 auto;
  border-radius: 50%;
  box-shadow: 0 0 8px currentColor;
}

.orbit-dest-copy {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1 1 auto;
}

.orbit-dest-copy strong {
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.orbit-dest-copy small {
  font-size: 9px;
  color: #8b9bc9;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.orbit-dest-days {
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 9px;
  color: #8fa5d8;
}

.orbit-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.orbit-field {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.orbit-field label {
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #9db0df;
}

.orbit-field input[type='text'],
.orbit-field input[type='email'],
.orbit-field input[type='date'] {
  width: 100%;
  min-height: 38px;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid rgba(94, 123, 255, 0.36);
  background: rgba(6, 10, 30, 0.85);
  color: #f2f7ff;
  font: inherit;
  font-size: 13px;
  color-scheme: dark;
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease;
}

.orbit-field input::placeholder {
  color: #5d6d9b;
}

.orbit-field input:focus {
  outline: none;
  border-color: #7df9ff;
  box-shadow: 0 0 0 3px rgba(125, 249, 255, 0.16);
}

.orbit-field input[aria-invalid='true'] {
  border-color: #ff7a9c;
}

.orbit-field input[type='range'] {
  width: 100%;
  min-height: 38px;
  margin: 0;
  accent-color: #7df9ff;
}

.orbit-error {
  min-height: 14px;
  margin: 0;
  font-size: 10px;
  line-height: 1.35;
  color: #ff9db5;
}

.orbit-cabins {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.orbit-cabin {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 9px;
  border-radius: 10px;
  border: 1px solid rgba(94, 123, 255, 0.28);
  background: rgba(8, 12, 36, 0.62);
  cursor: pointer;
  transition:
    border-color 160ms ease,
    background 160ms ease;
}

.orbit-cabin input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.orbit-cabin-active {
  border-color: #7df9ff;
  background: rgba(24, 39, 98, 0.9);
}

.orbit-cabin-name {
  font-size: 12px;
  font-weight: 600;
  color: #edf4ff;
}

.orbit-cabin-note {
  font-size: 9px;
  color: #8b9bc9;
}

.orbit-total {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 13px;
  border-radius: 11px;
  background: linear-gradient(90deg, rgba(125, 249, 255, 0.1), rgba(167, 139, 250, 0.1));
  border: 1px solid rgba(125, 249, 255, 0.22);
  font-size: 11px;
  color: #a9bade;
}

.orbit-total strong {
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 16px;
  color: #7df9ff;
  white-space: nowrap;
}

.orbit-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 2px;
}

.orbit-submit {
  appearance: none;
  flex: 1 1 auto;
  min-height: 44px;
  padding: 11px 18px;
  border: 0;
  border-radius: 12px;
  background: linear-gradient(100deg, #55dfff, #8b8cff 52%, #ff7ad9);
  color: #06081b;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.01em;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(96, 121, 255, 0.32);
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}

.orbit-submit:hover {
  transform: translateY(-1px);
  box-shadow: 0 14px 28px rgba(96, 121, 255, 0.42);
}

.orbit-clear {
  appearance: none;
  min-height: 44px;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid rgba(125, 249, 255, 0.35);
  background: transparent;
  color: #b8c9ef;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}

.orbit-clear:hover {
  background: rgba(125, 249, 255, 0.1);
}

.orbit-ticket {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.orbit-ticket:focus-visible {
  outline: 2px solid var(--example-focus, #7df9ff);
  outline-offset: 10px;
  border-radius: 10px;
}

.orbit-ticket-card {
  padding: 16px;
  border-radius: 16px;
  border: 1px solid rgba(125, 249, 255, 0.32);
  background:
    linear-gradient(135deg, rgba(125, 249, 255, 0.1), rgba(139, 140, 255, 0.08)),
    rgba(7, 11, 34, 0.88);
  box-shadow: 0 0 34px rgba(125, 249, 255, 0.08) inset;
}

.orbit-ticket-top {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.orbit-ticket-top strong {
  display: block;
  margin-top: 3px;
  font-size: 14px;
  color: #f4f8ff;
}

.orbit-ticket-route {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 16px 0;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 13px;
  letter-spacing: 0.12em;
  color: #7df9ff;
}

.orbit-ticket-line {
  flex: 1 1 auto;
  height: 1px;
  background: repeating-linear-gradient(90deg, #7df9ff 0 6px, transparent 6px 11px);
}

.orbit-ticket-ship {
  color: #ffffff;
  font-size: 10px;
}

.orbit-ticket-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  padding-top: 14px;
  border-top: 1px dashed rgba(125, 249, 255, 0.28);
}

.orbit-ticket-grid strong {
  display: block;
  margin-top: 3px;
  font-size: 12px;
  color: #e7f0ff;
  word-break: break-word;
}

.orbit-again {
  width: 100%;
  flex: none;
}

@keyframes orbit-blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
}

@keyframes orbit-dash {
  to {
    stroke-dashoffset: -64;
  }
}

@keyframes orbit-route-flow {
  to {
    stroke-dashoffset: -32;
  }
}

@keyframes orbit-twinkle {
  from {
    opacity: 0.35;
  }
  to {
    opacity: 0.9;
  }
}

@keyframes orbit-ship-pulse {
  0%,
  100% {
    opacity: 0.85;
  }
  50% {
    opacity: 0.5;
  }
}

@media (max-width: 860px) {
  .orbit-stage {
    grid-template-columns: minmax(0, 1fr);
  }

  .orbit-art {
    padding: 20px 20px 0;
  }

  .orbit-art-head {
    padding-right: 0;
  }

  .orbit-panel {
    border-left: 0;
    border-top: 1px solid rgba(94, 123, 255, 0.22);
    padding: 24px 20px 22px;
  }

  .orbit-map {
    max-height: 420px;
  }
}

@media (max-width: 560px) {
  .orbit-stage {
    border-radius: 20px;
  }

  .orbit-art {
    padding: 16px 14px 0;
    gap: 12px;
  }

  .orbit-panel {
    padding: 20px 16px 18px;
  }

  .orbit-row,
  .orbit-ticket-top,
  .orbit-ticket-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .orbit-dest-grid,
  .orbit-cabins {
    grid-template-columns: minmax(0, 1fr);
  }

  .orbit-art-foot {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-right: 0;
    padding: 10px 11px;
  }

  .orbit-art-foot strong {
    font-size: 12px;
  }

  .orbit-map {
    max-height: 340px;
  }
}

@media (max-width: 360px) {
  .orbit-art-foot {
    grid-template-columns: minmax(0, 1fr);
  }

  .orbit-actions {
    flex-direction: column;
    align-items: stretch;
  }
}

@media (prefers-reduced-motion: reduce) {
  .orbit-live-dot::before,
  .orbit-selected-orbit,
  .orbit-route-layer path:nth-child(2),
  .orbit-stars circle,
  .orbit-ship {
    animation: none;
  }
}
`;export{e as default};