var e=`.dsp-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  grid-template-rows: auto minmax(0, 1fr);
  overflow: hidden;
  border-radius: 12px;
  border: 1px solid #23513f;
  background: #07110e;
  color: #d6f2e2;
  font-family: 'IBM Plex Mono', 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
  box-shadow:
    0 24px 62px rgba(3, 12, 9, 0.52),
    inset 0 0 0 1px rgba(126, 255, 198, 0.06);
  box-sizing: border-box;
}

.dsp-stage *,
.dsp-stage *::before,
.dsp-stage *::after {
  box-sizing: border-box;
}

.dsp-topbar {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px 18px;
  min-width: 0;
  padding: 13px 20px 12px;
  border-bottom: 1px solid #1d4434;
  background: linear-gradient(180deg, #12281f 0%, #0a1813 100%);
  box-shadow: 0 1px 0 rgba(126, 255, 198, 0.08);
}

.dsp-brand {
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 0;
}

.dsp-brand-mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  flex: none;
  border: 1px solid #2d6b51;
  border-radius: 50%;
  background: #081511;
  color: #84f7c5;
  box-shadow: inset 0 0 12px rgba(111, 242, 189, 0.12);
}

.dsp-brand-mark svg {
  width: 26px;
  height: 26px;
}

.dsp-kicker {
  display: block;
  color: #7fb59c;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.dsp-topbar h2 {
  margin: 4px 0 0;
  color: #e4fbef;
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: clamp(21px, 2.4vw, 29px);
  font-weight: 700;
  letter-spacing: 0.045em;
  line-height: 0.92;
  text-transform: uppercase;
}

.dsp-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border: 1px solid #8a5522;
  border-radius: 3px;
  background: #211507;
  color: #ffc470;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.dsp-status-lamp {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ffb04d;
  box-shadow: 0 0 9px #ffb04d;
}

.dsp-status-ok {
  border-color: #2e805e;
  background: #091f17;
  color: #8fffc7;
}

.dsp-status-ok .dsp-status-lamp {
  background: #6ff2bd;
  box-shadow: 0 0 9px #6ff2bd;
}

.dsp-left {
  display: flex;
  flex-direction: column;
  gap: 13px;
  min-width: 0;
  padding: 16px 18px 18px;
  border-right: 1px solid #1a3c2e;
  background:
    radial-gradient(circle at 44% 28%, rgba(49, 139, 101, 0.13), transparent 48%), #07120f;
}

.dsp-radar-panel {
  overflow: hidden;
  border: 1px solid #1f4938;
  border-radius: 5px;
  background: #050d0a;
  box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.55);
}

.dsp-radar-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
  padding: 9px 12px 8px;
  border-bottom: 1px solid #1a3f30;
  background: #0a1914;
}

.dsp-panel-label {
  display: block;
  color: #6fa88e;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.dsp-radar-head strong {
  display: block;
  margin-top: 3px;
  color: #a8ffd5;
  font-size: 15px;
  letter-spacing: 0.08em;
}

.dsp-radar-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  color: #ffce86;
  font-size: 10px;
  letter-spacing: 0.1em;
  text-align: right;
}

.dsp-scope {
  position: relative;
  overflow: hidden;
  background: #040c09;
}

.dsp-scope::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    repeating-linear-gradient(180deg, rgba(154, 255, 213, 0.055) 0 1px, transparent 1px 4px),
    radial-gradient(circle at 50% 50%, transparent 48%, rgba(0, 0, 0, 0.42) 100%);
}

.dsp-radar {
  display: block;
  width: 100%;
  height: clamp(230px, 29vw, 304px);
}

.dsp-sweep {
  transform-box: view-box;
  transform-origin: 240px 200px;
  animation: dsp-sweep 7.5s linear infinite;
}

.dsp-blip-label {
  fill: #9fffd0;
  font-family: 'IBM Plex Mono', 'SFMono-Regular', Consolas, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.dsp-blip-label-alt {
  fill: #ffd28e;
  text-anchor: end;
}

.dsp-radar-range {
  fill: #6aa88c;
  font-family: 'IBM Plex Mono', 'SFMono-Regular', Consolas, monospace;
  font-size: 10px;
  letter-spacing: 0.16em;
}

.dsp-readout {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid #1a3f30;
  background: #091812;
}

.dsp-readout div {
  min-width: 0;
  padding: 8px 10px 9px;
  border-right: 1px solid #163629;
}

.dsp-readout div:last-child {
  border-right: 0;
}

.dsp-readout span,
.dsp-readout strong {
  display: block;
}

.dsp-readout span {
  color: #699e84;
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.dsp-readout strong {
  margin-top: 4px;
  color: #ffd08b;
  font-size: 11px;
  letter-spacing: 0.04em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsp-checklist {
  border: 1px solid #1f4938;
  border-radius: 5px;
  background: #081511;
  min-width: 0;
}

.dsp-checklist-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 12px;
  border-bottom: 1px solid #163b2c;
  background: #0b1b15;
}

.dsp-checklist-head h3 {
  margin: 0;
  color: #9fe3bf;
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.dsp-check-count {
  border: 1px solid #2b5e49;
  border-radius: 999px;
  padding: 2px 8px;
  color: #82d8b0;
  font-size: 10px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.dsp-check-count.has-fault {
  border-color: #a04a31;
  background: #2a120b;
  color: #ff9f7c;
}

.dsp-clear {
  margin: 0;
  padding: 12px;
  color: #6f9d86;
  font-size: 10px;
  line-height: 1.45;
}

.dsp-check-list {
  list-style: none;
  margin: 0;
  padding: 5px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
}

.dsp-check-item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  width: 100%;
  border: 1px solid #2a4639;
  border-radius: 3px;
  padding: 7px 8px;
  background: #102018;
  color: #d6eadd;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.16s ease,
    background 0.16s ease,
    transform 0.16s ease;
}

.dsp-check-item:hover,
.dsp-check-item:focus-visible {
  border-color: #d98e4d;
  background: #1d1a11;
  transform: translateX(2px);
  outline: none;
}

.dsp-check-led {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ff7d5c;
  box-shadow: 0 0 7px rgba(255, 125, 92, 0.8);
}

.dsp-check-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.dsp-check-label {
  color: #ffc277;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.dsp-check-msg {
  color: #efd9c0;
  font-size: 10px;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.dsp-check-go {
  color: #8bbba3;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  white-space: nowrap;
}

.dsp-right {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 17px 20px 16px;
  background: linear-gradient(155deg, rgba(29, 62, 48, 0.24), transparent 45%), #0a1612;
}

.dsp-right-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 11px;
  border-bottom: 1px solid #1b4031;
}

.dsp-right-head h3 {
  margin: 5px 0 0;
  color: #e7fbef;
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: clamp(22px, 2.5vw, 30px);
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 0.95;
  text-transform: uppercase;
}

.dsp-channel {
  border: 1px solid #2c5f49;
  border-radius: 3px;
  padding: 4px 7px;
  color: #78c5a0;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.dsp-intro {
  margin: 12px 0 13px;
  color: #93b7a4;
  font-size: 10.5px;
  line-height: 1.5;
}

.dsp-intro strong {
  color: #ffca7c;
  font-weight: 700;
}

.dsp-form {
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin: 0;
}

.dsp-form [data-tie-grid] {
  display: grid;
  gap: 0;
}

.dsp-form [data-tie-field] {
  margin-bottom: 10px;
}

.dsp-frame {
  position: relative;
  display: grid;
  gap: 4px;
  min-width: 0;
  padding: 9px 10px 9px 12px;
  border: 1px solid #274a3a;
  border-radius: 3px;
  background: linear-gradient(180deg, rgba(16, 33, 26, 0.9), rgba(10, 22, 17, 0.92));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
  transition:
    border-color 0.18s ease,
    background 0.18s ease,
    box-shadow 0.18s ease;
}

.dsp-frame::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 2px;
  background: #2e6c51;
  opacity: 0.7;
}

.dsp-frame[data-filled='true']::before {
  background: #66d7a5;
  opacity: 1;
}

.dsp-frame[data-invalid='true'] {
  border-color: #8f452f;
  background: linear-gradient(180deg, rgba(42, 24, 16, 0.92), rgba(24, 15, 11, 0.95));
  box-shadow: inset 0 0 0 1px rgba(255, 128, 92, 0.1);
}

.dsp-frame[data-invalid='true']::before {
  background: #ff7d5c;
  opacity: 1;
}

.dsp-frame:focus-within {
  animation: dsp-ping 0.65s ease;
}

.dsp-frame-head {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.dsp-frame-port {
  width: 5px;
  height: 5px;
  flex: none;
  border-radius: 50%;
  background: #396c56;
}

.dsp-frame[data-filled='true'] .dsp-frame-port {
  background: #6ff2bd;
  box-shadow: 0 0 6px rgba(111, 242, 189, 0.6);
}

.dsp-frame[data-invalid='true'] .dsp-frame-port {
  background: #ff7d5c;
  box-shadow: 0 0 7px rgba(255, 125, 92, 0.8);
}

.dsp-label {
  color: #a9d9bf;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  cursor: pointer;
}

.dsp-frame-code {
  margin-left: auto;
  color: #5f8d76;
  font-size: 10px;
  letter-spacing: 0.1em;
}

.dsp-desc {
  margin: 0;
  color: #709481;
  font-size: 10px;
  line-height: 1.35;
}

.dsp-control {
  min-width: 0;
}

.dsp-input-shell {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  border: 1px solid #244638;
  border-radius: 2px;
  padding: 0 9px;
  background: #050f0c;
  transition:
    border-color 0.16s ease,
    box-shadow 0.16s ease;
}

.dsp-input-shell:focus-within {
  border-color: #6fd0a4;
  box-shadow: 0 0 0 3px rgba(111, 208, 164, 0.12);
}

.dsp-frame[data-invalid='true'] .dsp-input-shell {
  border-color: #b75a3d;
}

.dsp-input-prompt {
  color: #68b993;
  font-size: 13px;
  line-height: 1;
}

.dsp-input {
  width: 100%;
  min-width: 0;
  border: 0;
  padding: 8px 0;
  background: transparent;
  color: #f2f6d9;
  font-family: inherit;
  font-size: 13px;
  letter-spacing: 0.035em;
  outline: none;
}

.dsp-input::placeholder,
.dsp-textarea::placeholder {
  color: #527665;
}

.dsp-select-wrap {
  position: relative;
  min-width: 0;
}

.dsp-select {
  display: block;
  width: 100%;
  min-width: 0;
  appearance: none;
  border: 1px solid #244638;
  border-radius: 2px;
  padding: 8px 28px 8px 9px;
  background: #050f0c;
  color: #f2f6d9;
  font-family: inherit;
  font-size: 13px;
  letter-spacing: 0.035em;
  outline: none;
  cursor: pointer;
  transition:
    border-color 0.16s ease,
    box-shadow 0.16s ease;
}

.dsp-select:focus-visible {
  border-color: #6fd0a4;
  box-shadow: 0 0 0 3px rgba(111, 208, 164, 0.12);
}

.dsp-frame[data-invalid='true'] .dsp-select {
  border-color: #b75a3d;
}

.dsp-select-caret {
  position: absolute;
  top: 50%;
  right: 10px;
  color: #77bb99;
  font-size: 11px;
  transform: translateY(-55%);
  pointer-events: none;
}

.dsp-textarea {
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 56px;
  resize: vertical;
  border: 1px solid #244638;
  border-radius: 2px;
  padding: 8px 9px;
  background: #050f0c;
  color: #f2f6d9;
  font-family: inherit;
  font-size: 12px;
  line-height: 1.4;
  outline: none;
  transition:
    border-color 0.16s ease,
    box-shadow 0.16s ease;
}

.dsp-textarea:focus-visible {
  border-color: #6fd0a4;
  box-shadow: 0 0 0 3px rgba(111, 208, 164, 0.12);
}

.dsp-frame[data-invalid='true'] .dsp-textarea {
  border-color: #b75a3d;
}

.dsp-fault {
  margin-top: 1px;
}

.dsp-fault-line {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  color: #ffab8d;
  font-size: 10px;
  line-height: 1.35;
}

.dsp-fault-lamp {
  width: 5px;
  height: 5px;
  flex: none;
  border-radius: 50%;
  background: #ff7d5c;
  box-shadow: 0 0 6px rgba(255, 125, 92, 0.8);
  align-self: center;
}

.dsp-fault-tag {
  color: #ffcc77;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  white-space: nowrap;
}

.dsp-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 3px;
}

.dsp-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex: 1 1 170px;
  border: 1px solid #ffca7c;
  border-radius: 3px;
  padding: 10px 13px;
  background: linear-gradient(180deg, #ffd38d, #e9a451);
  color: #1d1206;
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 7px 18px rgba(233, 164, 81, 0.18);
  transition:
    filter 0.16s ease,
    transform 0.16s ease;
}

.dsp-submit:hover:not(:disabled) {
  filter: brightness(1.06);
  transform: translateY(-1px);
}

.dsp-submit:disabled {
  filter: saturate(0.6);
  opacity: 0.66;
  cursor: wait;
}

.dsp-submit-led {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #6a3d12;
  box-shadow: 0 0 0 2px rgba(106, 61, 18, 0.25);
}

.dsp-secondary {
  border: 1px solid #2d5e49;
  border-radius: 3px;
  padding: 9px 11px;
  background: #0d2119;
  color: #93d6b4;
  font-family: inherit;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    border-color 0.16s ease,
    background 0.16s ease,
    color 0.16s ease;
}

.dsp-secondary:hover {
  border-color: #69c79b;
  background: #122c20;
  color: #d8fff0;
}

.dsp-fineprint {
  margin: 11px 0 0;
  color: #638776;
  font-size: 10px;
  line-height: 1.4;
}

.dsp-clearance {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  margin-top: 13px;
  padding: 15px 16px 14px;
  border: 1px solid #8c6a36;
  border-radius: 4px;
  background:
    radial-gradient(circle at 88% 12%, rgba(255, 202, 124, 0.16), transparent 30%),
    linear-gradient(150deg, #161a10, #0c1510);
  box-shadow: inset 0 0 0 1px rgba(255, 202, 124, 0.08);
}

.dsp-clearance:focus-visible {
  outline: 2px solid var(--example-focus, #6fd0a4);
  outline-offset: 3px;
}

.dsp-clearance-stamp {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  padding-bottom: 9px;
  border-bottom: 1px dashed #655334;
  color: #ffca7c;
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.dsp-clearance-stamp strong {
  border: 1px solid #e3ae62;
  padding: 3px 6px;
  color: #ffe0aa;
  font-family: 'IBM Plex Mono', 'SFMono-Regular', Consolas, monospace;
  font-size: 10px;
  letter-spacing: 0.08em;
}

.dsp-clearance-kicker {
  margin: 13px 0 3px;
  color: #76a18b;
  font-size: 10px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.dsp-clearance-call {
  margin: 0;
  color: #f3fbdc;
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: clamp(29px, 3.5vw, 42px);
  font-weight: 700;
  letter-spacing: 0.05em;
  line-height: 0.95;
  text-transform: uppercase;
}

.dsp-clearance-route {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 15px;
  padding: 11px 0;
  border-top: 1px solid #2b3d2f;
  border-bottom: 1px solid #2b3d2f;
}

.dsp-clearance-route div {
  flex: 1;
  min-width: 0;
}

.dsp-clearance-route span,
.dsp-clearance-route strong {
  display: block;
}

.dsp-clearance-route span {
  color: #719781;
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.dsp-clearance-route strong {
  margin-top: 2px;
  color: #ffda9d;
  font-size: 22px;
  letter-spacing: 0.1em;
}

.dsp-route-arrow {
  flex: none !important;
  color: #e5a656 !important;
  font-size: 18px;
  letter-spacing: 0 !important;
}

.dsp-clearance-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  padding: 11px 0 0;
}

.dsp-clearance-grid span,
.dsp-clearance-grid strong {
  display: block;
}

.dsp-clearance-grid span {
  color: #719781;
  font-size: 10px;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.dsp-clearance-grid strong {
  margin-top: 3px;
  color: #e7f5d8;
  font-size: 14px;
  letter-spacing: 0.06em;
}

.dsp-clearance-remarks {
  margin: 13px 0 15px;
  color: #b4c9af;
  font-size: 10.5px;
  line-height: 1.45;
}

.dsp-reset {
  align-self: flex-start;
  margin-top: auto;
}

.dsp-right-foot {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 14px;
  color: #5b806e;
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

@keyframes dsp-sweep {
  to {
    transform: rotate(360deg);
  }
}

@keyframes dsp-ping {
  0% {
    box-shadow: 0 0 0 0 rgba(255, 202, 124, 0.42);
  }
  100% {
    box-shadow: 0 0 0 8px rgba(255, 202, 124, 0);
  }
}

@media (max-width: 860px) {
  .dsp-stage {
    grid-template-columns: minmax(0, 1fr);
  }

  .dsp-left {
    border-right: 0;
    border-bottom: 1px solid #1a3c2e;
    padding: 14px 16px 16px;
  }

  .dsp-right {
    padding: 16px 16px 15px;
  }

  .dsp-radar {
    height: clamp(220px, 50vw, 310px);
  }
}

@media (max-width: 520px) {
  .dsp-stage {
    border-radius: 9px;
  }

  .dsp-topbar {
    padding: 12px 13px;
  }

  .dsp-brand-mark {
    width: 29px;
    height: 29px;
  }

  .dsp-brand-mark svg {
    width: 22px;
    height: 22px;
  }

  .dsp-left,
  .dsp-right {
    padding: 12px 12px 14px;
  }

  .dsp-radar-head {
    padding: 8px 9px;
  }

  .dsp-radar-meta {
    align-items: flex-start;
    text-align: left;
  }

  .dsp-readout {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dsp-readout div:nth-child(2) {
    border-right: 0;
  }

  .dsp-readout div:nth-child(1),
  .dsp-readout div:nth-child(2) {
    border-bottom: 1px solid #163629;
  }

  .dsp-check-go {
    display: none;
  }

  .dsp-check-item {
    grid-template-columns: auto minmax(0, 1fr);
  }

  .dsp-clearance-route strong {
    font-size: 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsp-sweep,
  .dsp-frame:focus-within {
    animation: none;
  }

  .dsp-check-item,
  .dsp-frame,
  .dsp-submit,
  .dsp-secondary {
    transition: none;
  }
}
.dsp-check-count {
  font-variant-numeric: tabular-nums;
}
.dsp-check-item:focus-visible .dsp-check-label {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.dsp-check-copy {
  min-width: 0;
  overflow-wrap: anywhere;
}
@media (max-width: 520px) {
  .dsp-check-item {
    min-height: 44px;
  }
}
`;export{e as default};