var e=`.reef-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.03fr) 92px minmax(0, 0.97fr);
  overflow: hidden;
  border-radius: 20px;
  border: 1px solid #1d7080;
  background: #041b2a;
  color: #e6f8f3;
  font-family: 'Optima', 'Avenir Next', 'Gill Sans', 'Trebuchet MS', sans-serif;
  box-shadow: 0 28px 70px rgba(2, 18, 30, 0.46);
}

.reef-stage,
.reef-stage *,
.reef-stage *::before,
.reef-stage *::after {
  box-sizing: border-box;
}

.reef-art {
  position: relative;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 22px 24px 17px;
  overflow: hidden;
  isolation: isolate;
  background-color: #073242;
  background-image:
    radial-gradient(circle at 81% 4%, rgba(97, 227, 217, 0.2), transparent 34%),
    radial-gradient(rgba(146, 236, 226, 0.1) 0.6px, transparent 0.8px),
    linear-gradient(158deg, #0c4b5c 0%, #062d3d 52%, #031724 100%);
  background-size:
    auto,
    6px 6px,
    auto;
}

.reef-art::before {
  content: '';
  position: absolute;
  inset: 10px;
  border: 1px solid rgba(123, 227, 218, 0.16);
  border-radius: 13px;
  pointer-events: none;
  z-index: 0;
}

.reef-art-head,
.reef-art-title,
.reef-readout,
.reef-scene,
.reef-art-foot {
  position: relative;
  z-index: 1;
}

.reef-art-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(118, 222, 213, 0.28);
}

.reef-brand {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
}

.reef-brand-mark {
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  color: #89ebe1;
}

.reef-brand-mark svg {
  display: block;
  width: 100%;
  height: 100%;
}

.reef-brand > div {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.reef-brand-kicker,
.reef-art-serial {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.14em;
  line-height: 1.4;
  text-transform: uppercase;
  color: #7fb8b8;
}

.reef-brand-name {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  line-height: 1.2;
  text-transform: uppercase;
  color: #d5f7ef;
}

.reef-art-serial {
  flex-shrink: 0;
  padding: 3px 7px;
  border: 1px solid rgba(116, 226, 216, 0.38);
  border-radius: 999px;
  color: #9de7df;
  text-align: right;
  white-space: nowrap;
}

.reef-art-title {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
}

.reef-art-kicker {
  margin: 0 0 6px;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #f0b18b;
}

.reef-heading {
  display: flex;
  align-items: baseline;
  gap: 0.15em;
  margin: 0;
  font-size: clamp(46px, 6vw, 72px);
  font-weight: 700;
  line-height: 0.8;
  letter-spacing: -0.055em;
  text-transform: uppercase;
  color: #eefdf9;
  text-shadow:
    0 0 26px rgba(108, 227, 216, 0.3),
    0 4px 0 rgba(2, 18, 30, 0.35);
}

.reef-heading em {
  font-style: normal;
  font-weight: 300;
  letter-spacing: -0.03em;
  color: #77e2d8;
}

.reef-art-sub {
  max-width: 310px;
  margin: 9px 0 0;
  font-size: 12px;
  line-height: 1.48;
  color: #99c6c4;
}

.reef-depth-badge {
  flex-shrink: 0;
  min-width: 72px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  margin-top: 6px;
  padding: 7px 9px 8px;
  border: 1px solid rgba(112, 227, 218, 0.5);
  border-radius: 12px;
  background: rgba(3, 27, 41, 0.58);
  box-shadow:
    inset 0 0 16px rgba(106, 226, 216, 0.1),
    0 8px 18px rgba(0, 12, 20, 0.24);
}

.reef-depth-badge span {
  font-family: 'Hiragino Mincho ProN', 'Yu Mincho', 'Songti SC', serif;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: #eeb38d;
}

.reef-depth-badge strong {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: #bdfbf4;
}

.reef-readout {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr) minmax(0, 0.8fr);
  gap: 1px;
  overflow: hidden;
  border: 1px solid rgba(117, 225, 215, 0.22);
  border-radius: 10px;
  background: rgba(117, 225, 215, 0.22);
}

.reef-readout > div {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 7px 9px 8px;
  background: rgba(4, 32, 47, 0.74);
}

.reef-readout span {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #6da7a8;
}

.reef-readout strong {
  font-size: 11px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: 0.015em;
  color: #dcfaf4;
  overflow-wrap: anywhere;
}

.reef-scene {
  flex: 1;
  min-height: 190px;
  border: 1px solid rgba(118, 222, 213, 0.3);
  border-radius: 14px;
  overflow: hidden;
  background: #062837;
  box-shadow:
    0 18px 36px rgba(0, 10, 18, 0.38),
    inset 0 0 0 1px rgba(146, 242, 232, 0.07);
}

.reef-svg {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 200px;
}

.reef-depth-marks text {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.reef-rays {
  transform-origin: top center;
  animation: reef-rays-sway 10s ease-in-out infinite alternate;
}

.reef-manta {
  transform-box: fill-box;
  transform-origin: center;
  animation: reef-manta-drift 7s ease-in-out infinite alternate;
}

.reef-fish-school {
  animation: reef-fish-drift 6s ease-in-out infinite alternate;
}

.reef-kelp {
  transform-box: fill-box;
  transform-origin: 50% 100%;
  animation: reef-kelp-sway 5.2s ease-in-out infinite alternate;
}

.reef-bubbles {
  animation: reef-bubbles-rise 7.2s linear infinite;
}

.reef-bubbles-a {
  animation-delay: 0s;
  animation-duration: 7.4s;
}

.reef-bubbles-b {
  animation-delay: 1.2s;
  animation-duration: 6.6s;
}

.reef-bubbles-c {
  animation-delay: 2.3s;
  animation-duration: 8.1s;
}

.reef-bubbles-d {
  animation-delay: 0.7s;
  animation-duration: 5.9s;
}

.reef-diver {
  transition: transform 0.85s cubic-bezier(0.22, 0.86, 0.3, 1);
  filter: drop-shadow(0 5px 7px rgba(0, 13, 22, 0.35));
}

.reef-diver-float {
  animation: reef-diver-bob 3.8s ease-in-out infinite alternate;
}

.reef-art-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(117, 225, 215, 0.22);
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.12em;
  line-height: 1.4;
  text-transform: uppercase;
  color: #669f9f;
}

.reef-gauge {
  position: relative;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 13px 4px 11px;
  border-left: 1px solid rgba(104, 224, 215, 0.16);
  border-right: 1px solid rgba(104, 224, 215, 0.16);
  background-color: #041b28;
  background-image:
    radial-gradient(rgba(126, 236, 226, 0.12) 0.6px, transparent 0.8px),
    linear-gradient(180deg, #052534 0%, #041a27 56%, #03121d 100%);
  background-size:
    6px 6px,
    auto;
  color: #d5f7f0;
}

.reef-gauge-title {
  display: block;
  text-align: center;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.24em;
  color: #6cb3b1;
}

.reef-gauge-scale {
  position: relative;
  flex: 1;
  min-height: 230px;
}

.reef-gauge-ruler {
  position: absolute;
  top: 0;
  right: 18px;
  bottom: 0;
  width: 2px;
  background: rgba(116, 213, 207, 0.22);
}

.reef-gauge-tick {
  position: absolute;
  right: 2px;
  width: 7px;
  height: 1px;
  background: rgba(186, 251, 243, 0.48);
  transform: translateY(-50%);
}

.reef-gauge-progress {
  position: absolute;
  top: 0;
  right: 18px;
  width: 2px;
  background: linear-gradient(180deg, #eeb18b, #79e5da);
  box-shadow: 0 0 10px rgba(103, 229, 218, 0.3);
  transition: height 0.7s cubic-bezier(0.22, 0.86, 0.3, 1);
}

.reef-gauge-marker {
  position: absolute;
  left: calc(100% - 19px);
  width: 30px;
  height: 20px;
  transform: translate(-50%, -50%);
  transition: top 0.7s cubic-bezier(0.22, 0.86, 0.3, 1);
  filter: drop-shadow(0 0 7px rgba(104, 229, 218, 0.46));
}

.reef-gauge-marker svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.reef-gauge-stops {
  margin: 0;
  padding: 0;
  list-style: none;
}

.reef-gauge-stop {
  position: absolute;
  left: 2px;
  right: 36px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0;
  text-align: right;
  color: #5e999a;
  transform: translateY(-50%);
  transition: color 0.35s;
}

.reef-gauge-stop::after {
  content: '';
  position: absolute;
  top: 50%;
  right: -17px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #407b7d;
  transform: translateY(-50%);
  transition:
    background-color 0.35s,
    box-shadow 0.35s;
}

.reef-gauge-stop-name {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 1.15;
  text-transform: uppercase;
  white-space: nowrap;
}

.reef-gauge-stop-depth {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 8px;
  line-height: 1.25;
  letter-spacing: 0.02em;
  opacity: 0.82;
}

.reef-gauge-stop.is-done {
  color: #70b7b4;
}

.reef-gauge-stop.is-done::after {
  background: #65c6bd;
}

.reef-gauge-stop.is-current {
  color: #c1fff7;
  text-shadow: 0 0 10px rgba(110, 236, 224, 0.4);
}

.reef-gauge-stop.is-current::after {
  background: #affbf2;
  box-shadow: 0 0 8px rgba(129, 240, 229, 0.7);
}

.reef-gauge-readout {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  padding-top: 8px;
  border-top: 1px solid rgba(115, 224, 216, 0.18);
}

.reef-gauge-readout span {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #659fa0;
}

.reef-gauge-readout strong {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 15px;
  font-weight: 700;
  line-height: 1.2;
  color: #9df5ea;
}

.reef-panel {
  position: relative;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 22px 26px 14px;
  background-color: #062636;
  background-image:
    radial-gradient(circle at 94% 4%, rgba(96, 224, 214, 0.12), transparent 38%),
    radial-gradient(rgba(144, 236, 226, 0.06) 0.6px, transparent 0.8px);
  background-size:
    auto,
    6px 6px;
  color: #e2f8f2;
}

.reef-panel-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(112, 224, 215, 0.22);
}

.reef-panel-kicker {
  display: block;
  margin-bottom: 3px;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.19em;
  text-transform: uppercase;
  color: #eeb18b;
}

.reef-panel-title {
  margin: 0;
  font-size: clamp(27px, 3.2vw, 34px);
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.035em;
  color: #edfdf8;
}

.reef-panel-tag {
  flex-shrink: 0;
  margin-top: 3px;
  padding: 4px 8px;
  border: 1px solid rgba(117, 226, 217, 0.48);
  border-radius: 999px;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #9ce8e0;
}

.reef-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.reef-station {
  display: grid;
  gap: 10px;
}

.reef-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
  padding: 9px 10px 10px;
  border: 1px solid rgba(111, 224, 215, 0.16);
  border-radius: 10px;
  background: rgba(5, 37, 51, 0.42);
  transition:
    border-color 0.2s,
    background-color 0.2s,
    box-shadow 0.2s;
}

.reef-field:focus-within {
  border-color: rgba(112, 229, 219, 0.52);
  background: rgba(7, 45, 60, 0.64);
  box-shadow: 0 0 18px rgba(76, 196, 190, 0.08);
}

.reef-field[data-invalid='true'] {
  border-color: rgba(240, 154, 127, 0.64);
  background: rgba(66, 38, 39, 0.34);
}

.reef-field-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.reef-label {
  font-family: 'Optima', 'Avenir Next', 'Gill Sans', sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.17em;
  line-height: 1.25;
  text-transform: uppercase;
  color: #c6f1e9;
  cursor: default;
}

.reef-field-tag {
  flex-shrink: 0;
  padding: 1px 5px 2px;
  border: 1px solid rgba(119, 221, 212, 0.22);
  border-radius: 3px;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #67a5a5;
}

.reef-hint {
  margin: -1px 0 0;
  font-size: 10px;
  line-height: 1.4;
  color: #84b2b1;
}

.reef-control {
  min-width: 0;
}

.reef-input,
.reef-select,
.reef-textarea {
  width: 100%;
  border: 1px solid rgba(122, 223, 215, 0.3);
  border-radius: 8px;
  background: rgba(3, 24, 36, 0.64);
  color: #effdf9;
  font-family: 'Optima', 'Avenir Next', 'Gill Sans', sans-serif;
  font-size: 14px;
  line-height: 1.35;
  outline: none;
  box-shadow: inset 0 1px 0 rgba(185, 255, 246, 0.06);
  transition:
    border-color 0.18s,
    box-shadow 0.18s,
    background-color 0.18s;
}

.reef-input,
.reef-select {
  height: 38px;
  padding: 0 11px;
}

.reef-textarea {
  min-height: 56px;
  padding: 8px 11px;
  resize: vertical;
}

.reef-input::placeholder,
.reef-textarea::placeholder {
  color: #6f9a9c;
}

.reef-input:hover,
.reef-select:hover,
.reef-textarea:hover {
  border-color: rgba(138, 235, 226, 0.48);
}

.reef-input:focus,
.reef-select:focus,
.reef-textarea:focus {
  border-color: #79e4da;
  background: rgba(4, 31, 44, 0.88);
  box-shadow:
    0 0 0 3px rgba(108, 227, 216, 0.13),
    0 0 18px rgba(76, 196, 190, 0.11);
}

.reef-input[aria-invalid='true'],
.reef-select[aria-invalid='true'],
.reef-textarea[aria-invalid='true'] {
  border-color: #f09a7f;
  background: rgba(82, 38, 35, 0.5);
}

.reef-select-wrap {
  position: relative;
}

.reef-select {
  appearance: none;
  padding-right: 34px;
  cursor: pointer;
}

.reef-select option {
  background: #062b3b;
  color: #e7fbf6;
}

.reef-select-arrow {
  position: absolute;
  top: 50%;
  right: 11px;
  width: 13px;
  height: 8px;
  transform: translateY(-50%);
  pointer-events: none;
}

.reef-select-arrow svg {
  display: block;
  width: 100%;
  height: 100%;
}

.reef-select-arrow path {
  fill: none;
  stroke: #7fe1d8;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.reef-options {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 7px;
  outline: none;
}

.reef-option {
  position: relative;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border: 1px solid rgba(121, 223, 214, 0.25);
  border-radius: 10px;
  background: rgba(4, 29, 42, 0.48);
  color: #d9f6ef;
  cursor: pointer;
  transition:
    border-color 0.18s,
    background-color 0.18s,
    box-shadow 0.18s;
}

.reef-option input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.reef-option:hover {
  border-color: rgba(139, 236, 227, 0.48);
  background: rgba(8, 47, 61, 0.66);
}

.reef-option.is-on {
  border-color: #79e3da;
  background: rgba(24, 102, 105, 0.32);
  box-shadow: 0 0 18px rgba(86, 218, 208, 0.1);
}

.reef-option:has(input:focus-visible) {
  outline: 2px solid #8fece3;
  outline-offset: 2px;
}

.reef-option.is-disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.reef-option-ring {
  position: relative;
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  border: 1.5px solid rgba(139, 224, 216, 0.55);
  border-radius: 50%;
  transition: border-color 0.18s;
}

.reef-option-ring::after {
  content: '';
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  background: #8cece3;
  opacity: 0;
  transform: scale(0.4);
  transition:
    opacity 0.18s,
    transform 0.18s;
}

.reef-option.is-on .reef-option-ring {
  border-color: #9df4eb;
}

.reef-option.is-on .reef-option-ring::after {
  opacity: 1;
  transform: scale(1);
  box-shadow: 0 0 8px rgba(127, 239, 229, 0.65);
}

.reef-option-copy {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.reef-option-label {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.25;
  color: #e2faf4;
  overflow-wrap: anywhere;
}

.reef-option-index {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: #73a5a6;
}

.reef-option.is-on .reef-option-index {
  color: #9ce6e0;
}

.reef-fault {
  min-height: 0;
}

.reef-fault:empty {
  display: none;
}

.reef-bubble {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  margin-top: 2px;
  padding: 6px 15px 6px 17px;
  border: 1px solid rgba(138, 241, 232, 0.75);
  border-radius: 999px;
  background: radial-gradient(
    circle at 26% 28%,
    rgba(195, 255, 247, 0.34),
    rgba(52, 160, 164, 0.2) 46%,
    rgba(11, 50, 64, 0.58)
  );
  color: #c5fff8;
  font-family: 'Optima', 'Avenir Next', 'Gill Sans', sans-serif;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: 0.015em;
  box-shadow:
    inset 0 0 12px rgba(134, 239, 230, 0.18),
    0 4px 14px rgba(0, 15, 24, 0.24);
  animation: reef-bubble-wobble 4s ease-in-out infinite;
}

.reef-bubble-shine {
  position: absolute;
  left: 11px;
  top: 4px;
  width: 16px;
  height: 6px;
  border-radius: 50%;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.52), transparent);
  pointer-events: none;
}

.reef-bubble-text {
  position: relative;
  z-index: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}

.reef-bubble-trail {
  position: absolute;
  right: -7px;
  top: -6px;
  pointer-events: none;
}

.reef-bubble-trail i {
  position: absolute;
  display: block;
  border: 1px solid rgba(165, 247, 238, 0.65);
  border-radius: 50%;
  background: rgba(155, 245, 236, 0.24);
}

.reef-bubble-trail i:first-child {
  top: 0;
  right: 0;
  width: 9px;
  height: 9px;
}

.reef-bubble-trail i:last-child {
  top: -7px;
  right: 9px;
  width: 5px;
  height: 5px;
}

.reef-actions {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  margin-top: 2px;
}

.reef-actions-blank {
  display: block;
  width: 1px;
}

.reef-back,
.reef-next,
.reef-submit,
.reef-again {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 38px;
  padding: 0 14px;
  border-radius: 999px;
  font-family: 'Optima', 'Avenir Next', 'Gill Sans', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  line-height: 1;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    transform 0.16s,
    box-shadow 0.16s,
    background-color 0.16s,
    border-color 0.16s;
}

.reef-back {
  justify-self: start;
  border: 1px solid rgba(129, 227, 218, 0.4);
  background: rgba(5, 35, 48, 0.48);
  color: #b7efe8;
}

.reef-back svg {
  width: 14px;
  height: 11px;
}

.reef-back svg path {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.reef-back:hover {
  border-color: rgba(152, 241, 232, 0.7);
  background: rgba(8, 48, 63, 0.78);
}

.reef-actions-count {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #78b1b2;
  white-space: nowrap;
}

.reef-actions-count em {
  font-style: normal;
  color: #eeb18b;
}

.reef-next {
  justify-self: end;
  border: 1px solid rgba(127, 228, 219, 0.56);
  background: rgba(113, 224, 215, 0.14);
  color: #c9fff8;
  box-shadow: 0 0 16px rgba(78, 198, 190, 0.1);
}

.reef-next:hover {
  transform: translateY(-1px);
  background: rgba(113, 224, 215, 0.23);
  border-color: #8dece3;
}

.reef-next-arrow {
  font-size: 13px;
  line-height: 1;
  color: #8cece3;
}

.reef-submit,
.reef-again {
  justify-self: end;
  border: 1px solid #f5b38e;
  background: #e9986d;
  color: #042432;
  box-shadow:
    0 4px 0 rgba(126, 72, 48, 0.65),
    0 0 22px rgba(241, 166, 129, 0.2);
}

.reef-submit:hover,
.reef-again:hover {
  transform: translateY(-1px);
  background: #f2a77e;
  box-shadow:
    0 5px 0 rgba(126, 72, 48, 0.65),
    0 0 26px rgba(241, 166, 129, 0.28);
}

.reef-submit:active,
.reef-again:active {
  transform: translateY(1px);
  box-shadow: 0 3px 0 rgba(126, 72, 48, 0.65);
}

.reef-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.reef-fineprint {
  margin: 0;
  font-size: 9px;
  line-height: 1.4;
  letter-spacing: 0.04em;
  text-align: center;
  color: #629294;
}

.reef-receipt {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px 15px 16px;
  border: 1px solid rgba(119, 226, 217, 0.42);
  border-radius: 14px;
  background:
    radial-gradient(circle at 88% 4%, rgba(107, 229, 219, 0.18), transparent 34%),
    linear-gradient(165deg, rgba(9, 52, 68, 0.94), rgba(3, 25, 38, 0.94));
  color: #e7fbf6;
  box-shadow:
    0 16px 34px rgba(0, 12, 22, 0.38),
    inset 0 0 0 1px rgba(152, 243, 233, 0.06);
  overflow: hidden;
  animation: reef-receipt-in 0.42s ease both;
}

.reef-receipt:focus-visible {
  outline: 2px solid var(--example-focus, #8fece3);
  outline-offset: 3px;
}

.reef-receipt::before {
  content: '';
  position: absolute;
  top: -22px;
  right: -22px;
  width: 94px;
  height: 94px;
  border: 1px solid rgba(125, 230, 221, 0.2);
  border-radius: 50%;
  pointer-events: none;
}

.reef-receipt-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(121, 225, 216, 0.24);
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #98c9c7;
}

.reef-receipt-badge {
  padding: 3px 8px;
  border: 1px solid #f1a77e;
  border-radius: 999px;
  color: #f6bd9c;
  font-size: 8px;
  letter-spacing: 0.13em;
}

.reef-receipt-kicker {
  margin: 0;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #eeb18b;
}

.reef-receipt-site {
  margin: -4px 0 0;
  font-size: clamp(24px, 3vw, 30px);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
  color: #effdf9;
}

.reef-receipt-meta {
  margin: -4px 0 0;
  font-size: 11px;
  line-height: 1.4;
  color: #9ac7c5;
}

.reef-receipt-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 12px;
  margin: 0;
  padding: 9px 0;
  border-top: 1px dashed rgba(119, 226, 217, 0.34);
  border-bottom: 1px dashed rgba(119, 226, 217, 0.34);
}

.reef-receipt-grid > div {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.reef-receipt-grid dt {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #6fa3a4;
}

.reef-receipt-grid dd {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.25;
  color: #defaf4;
  overflow-wrap: anywhere;
}

.reef-receipt-note {
  margin: 0;
  padding: 7px 10px 8px;
  border-left: 2px solid #7fe4db;
  border-radius: 0 8px 8px 0;
  background: rgba(6, 38, 52, 0.62);
  font-size: 12px;
  font-style: italic;
  line-height: 1.45;
  color: #b9ece6;
  overflow-wrap: anywhere;
}

.reef-receipt-code {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 10px;
  border: 1px solid rgba(119, 225, 216, 0.3);
  border-radius: 9px;
  background: rgba(4, 28, 41, 0.62);
}

.reef-receipt-code > div {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.reef-receipt-code span:first-child {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #6fa3a4;
}

.reef-receipt-code strong {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.02em;
  color: #b9fbf3;
}

.reef-receipt-foam {
  position: relative;
  flex-shrink: 0;
  width: 48px;
  height: 28px;
  display: block;
}

.reef-receipt-foam i {
  position: absolute;
  display: block;
  border: 1px solid rgba(160, 245, 237, 0.6);
  border-radius: 50%;
  background: rgba(117, 230, 221, 0.16);
}

.reef-receipt-foam i:nth-child(1) {
  left: 2px;
  bottom: 2px;
  width: 16px;
  height: 16px;
}

.reef-receipt-foam i:nth-child(2) {
  left: 22px;
  top: 3px;
  width: 11px;
  height: 11px;
}

.reef-receipt-foam i:nth-child(3) {
  left: 33px;
  bottom: 4px;
  width: 7px;
  height: 7px;
}

.reef-receipt-mail {
  margin: 0;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 9px;
  line-height: 1.45;
  color: #82b3b1;
  overflow-wrap: anywhere;
}

.reef-again {
  align-self: flex-end;
}

.reef-panel-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 9px;
  border-top: 1px solid rgba(112, 224, 215, 0.18);
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #5d9696;
}

@keyframes reef-rays-sway {
  0% {
    opacity: 0.66;
    transform: skewX(-2deg) scaleY(1);
  }
  100% {
    opacity: 1;
    transform: skewX(2.2deg) scaleY(1.04);
  }
}

@keyframes reef-manta-drift {
  0% {
    transform: translate(0, 0) rotate(-3deg);
  }
  100% {
    transform: translate(-14px, 7px) rotate(2deg);
  }
}

@keyframes reef-fish-drift {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(11px);
  }
}

@keyframes reef-kelp-sway {
  0% {
    transform: skewX(-2.4deg);
  }
  100% {
    transform: skewX(3deg);
  }
}

@keyframes reef-bubbles-rise {
  0% {
    opacity: 0;
    transform: translateY(18px);
  }
  12% {
    opacity: 0.65;
  }
  72% {
    opacity: 0.38;
  }
  100% {
    opacity: 0;
    transform: translateY(-188px);
  }
}

@keyframes reef-diver-bob {
  0% {
    transform: translate(0, 0) rotate(-1.5deg);
  }
  100% {
    transform: translate(-3px, -5px) rotate(1.5deg);
  }
}

@keyframes reef-bubble-wobble {
  0%,
  100% {
    transform: translateY(0) rotate(-0.4deg);
  }
  50% {
    transform: translateY(-2px) rotate(0.4deg);
  }
}

@keyframes reef-receipt-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 900px) {
  .reef-stage {
    grid-template-columns: 72px minmax(0, 1fr);
  }

  .reef-art {
    grid-column: 1 / -1;
  }

  .reef-gauge {
    grid-column: 1;
    grid-row: 2;
  }

  .reef-panel {
    grid-column: 2;
    grid-row: 2;
  }

  .reef-gauge-stop {
    right: 30px;
  }

  .reef-gauge-stop::after {
    right: -11px;
  }

  .reef-gauge-ruler,
  .reef-gauge-progress {
    right: 14px;
  }

  .reef-gauge-marker {
    left: calc(100% - 15px);
    width: 26px;
  }

  .reef-gauge-tick {
    right: 2px;
    width: 5px;
  }
}

@media (max-width: 560px) {
  .reef-stage {
    grid-template-columns: 54px minmax(0, 1fr);
    border-radius: 14px;
  }

  .reef-art {
    padding: 16px 14px 14px;
    gap: 10px;
  }

  .reef-art::before {
    inset: 6px;
  }

  .reef-heading {
    font-size: 44px;
  }

  .reef-art-sub {
    font-size: 11px;
  }

  .reef-depth-badge {
    min-width: 58px;
    padding: 6px 6px 7px;
  }

  .reef-depth-badge strong {
    font-size: 15px;
  }

  .reef-brand-name {
    font-size: 10px;
    letter-spacing: 0.1em;
  }

  .reef-brand-kicker,
  .reef-art-serial {
    font-size: 7px;
    letter-spacing: 0.08em;
  }

  .reef-readout {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  }

  .reef-readout > div:last-child {
    display: none;
  }

  .reef-scene {
    min-height: 160px;
  }

  .reef-svg {
    min-height: 168px;
  }

  .reef-art-foot {
    font-size: 7px;
    letter-spacing: 0.07em;
  }

  .reef-gauge {
    padding: 10px 2px 9px;
    gap: 4px;
  }

  .reef-gauge-title {
    font-size: 7px;
    letter-spacing: 0.12em;
  }

  .reef-gauge-scale {
    min-height: 240px;
  }

  .reef-gauge-ruler,
  .reef-gauge-progress {
    right: 10px;
    width: 1.5px;
  }

  .reef-gauge-tick {
    right: 1px;
    width: 4px;
  }

  .reef-gauge-marker {
    left: calc(100% - 10px);
    width: 21px;
    height: 15px;
  }

  .reef-gauge-stop {
    left: 1px;
    right: 22px;
  }

  .reef-gauge-stop::after {
    right: -8px;
    width: 4px;
    height: 4px;
  }

  .reef-gauge-stop-name {
    font-size: 7px;
    letter-spacing: 0.03em;
  }

  .reef-gauge-stop-depth {
    font-size: 7px;
  }

  .reef-gauge-readout strong {
    font-size: 12px;
  }

  .reef-gauge-readout span {
    font-size: 6px;
  }

  .reef-panel {
    padding: 16px 12px 13px;
    gap: 10px;
  }

  .reef-panel-title {
    font-size: 25px;
  }

  .reef-field {
    padding: 8px 9px 9px;
  }

  .reef-label {
    font-size: 9px;
    letter-spacing: 0.13em;
  }

  .reef-input,
  .reef-select {
    height: 37px;
    font-size: 13px;
  }

  .reef-actions {
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 6px;
  }

  .reef-actions-blank {
    display: none;
  }

  .reef-back,
  .reef-next,
  .reef-submit,
  .reef-again {
    min-height: 36px;
    padding: 0 9px;
    font-size: 9px;
    letter-spacing: 0.05em;
  }

  .reef-receipt {
    padding: 12px 11px 13px;
  }

  .reef-receipt-site {
    font-size: 23px;
  }

  .reef-receipt-grid {
    gap: 7px 9px;
  }

  .reef-panel-foot {
    font-size: 6px;
    letter-spacing: 0.08em;
  }
}

@media (max-width: 380px) {
  .reef-receipt-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .reef-receipt-route svg {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .reef-rays,
  .reef-manta,
  .reef-fish-school,
  .reef-kelp,
  .reef-bubbles,
  .reef-diver-float,
  .reef-bubble,
  .reef-receipt {
    animation: none;
  }

  .reef-diver,
  .reef-gauge-marker,
  .reef-gauge-progress,
  .reef-option,
  .reef-back,
  .reef-next,
  .reef-submit,
  .reef-again {
    transition: none;
  }
}
.reef-gauge-stop[aria-current='step'] .reef-gauge-stop-name {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.reef-actions-count,
.reef-gauge-stop-depth {
  font-variant-numeric: tabular-nums;
}
@media (max-width: 480px) {
  .reef-next,
  .reef-back,
  .reef-submit {
    min-height: 44px;
  }
}
`;export{e as default};