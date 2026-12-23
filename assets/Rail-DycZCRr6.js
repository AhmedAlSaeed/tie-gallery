var e=`.rail-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
  overflow: hidden;
  border-radius: 16px;
  border: 1px solid #b9934f;
  background: #0c2328;
  color: #233832;
  font-family: 'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', Georgia, serif;
  box-shadow: 0 24px 60px rgba(8, 25, 25, 0.34);
}

.rail-stage,
.rail-stage *,
.rail-stage *::before,
.rail-stage *::after {
  box-sizing: border-box;
}

.rail-art {
  position: relative;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 13px;
  padding: 24px 26px 22px;
  overflow: hidden;
  isolation: isolate;
  background-color: #103138;
  background-image:
    radial-gradient(circle at 86% 5%, rgba(222, 178, 86, 0.22), transparent 36%),
    radial-gradient(rgba(246, 232, 196, 0.12) 0.6px, transparent 0.8px),
    linear-gradient(158deg, #143b40 0%, #0d2930 58%, #081c21 100%);
  background-size:
    auto,
    5px 5px,
    auto;
  color: #f4e6c8;
}

.rail-art::before {
  content: '';
  position: absolute;
  inset: 11px;
  border: 1px solid rgba(212, 177, 98, 0.28);
  pointer-events: none;
  z-index: 0;
}

.rail-art::after {
  content: '京都鉄道旅客切符';
  position: absolute;
  top: 78px;
  right: 17px;
  z-index: 0;
  writing-mode: vertical-rl;
  font-family: 'Hiragino Mincho ProN', 'Yu Mincho', 'Songti SC', serif;
  font-size: 12px;
  letter-spacing: 0.34em;
  color: rgba(243, 223, 180, 0.24);
  pointer-events: none;
}

.rail-art-head,
.rail-art-title,
.rail-map,
.rail-slip {
  position: relative;
  z-index: 1;
}

.rail-art-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 11px;
  border-bottom: 1px solid rgba(212, 177, 98, 0.52);
}

.rail-brand {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.rail-brand-jp {
  font-family: 'Hiragino Mincho ProN', 'Yu Mincho', 'Songti SC', serif;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.34em;
  color: #f1d38a;
}

.rail-brand-en,
.rail-serial {
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.17em;
  line-height: 1.4;
  text-transform: uppercase;
  color: #c9bfa2;
}

.rail-serial {
  flex-shrink: 0;
  padding-top: 3px;
  text-align: right;
  color: #d9b365;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
}

.rail-art-title {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.rail-art-kicker {
  margin: 0 0 7px;
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.19em;
  text-transform: uppercase;
  color: #d2a860;
}

.rail-heading {
  display: flex;
  align-items: baseline;
  gap: 0.16em;
  margin: 0;
  font-size: clamp(46px, 6.1vw, 72px);
  font-weight: 700;
  line-height: 0.82;
  letter-spacing: -0.055em;
  text-transform: uppercase;
  color: #f8edd4;
  text-shadow: 0 4px 0 rgba(5, 18, 20, 0.38);
}

.rail-heading em {
  font-style: italic;
  font-weight: 600;
  letter-spacing: -0.035em;
  color: #e5b75f;
}

.rail-seal {
  flex-shrink: 0;
  width: 46px;
  height: 58px;
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  border: 2px solid #dd6849;
  border-radius: 4px;
  background: rgba(169, 57, 39, 0.22);
  color: #f19b7a;
  font-family: 'Hiragino Mincho ProN', 'Yu Mincho', 'Songti SC', serif;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.05;
  transform: rotate(2.5deg);
  box-shadow:
    inset 0 0 0 1px rgba(241, 155, 122, 0.32),
    0 6px 14px rgba(6, 19, 20, 0.26);
}

.rail-map {
  background: #eadab8;
  border: 1px solid #c5a160;
  border-radius: 6px;
  padding: 8px 10px 7px;
  color: #2b3a32;
  box-shadow:
    0 14px 28px rgba(4, 15, 17, 0.32),
    inset 0 0 0 1px rgba(255, 249, 231, 0.46);
}

.rail-map-cap {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 5px;
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #5c4930;
}

.rail-map-cap span:last-child {
  color: #9a3d28;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 8px;
  letter-spacing: 0.06em;
}

.rail-map-svg {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 3px;
}

.rail-map-label {
  fill: #243a33;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.rail-map-compass,
.rail-map-stamp {
  font-family: 'Hiragino Mincho ProN', 'Yu Mincho', 'Songti SC', serif;
  font-weight: 700;
}

.rail-map-compass {
  fill: #3c473b;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 9px;
}

.rail-map-stamp {
  fill: #f7e8ca;
  font-size: 14px;
}

.rail-route-dash {
  animation: rail-route-dash 2.8s linear infinite;
}

.rail-train {
  transition: transform 0.85s cubic-bezier(0.22, 0.86, 0.3, 1);
  filter: drop-shadow(0 2px 2px rgba(27, 37, 33, 0.25));
}

.rail-steam {
  animation: rail-steam 2.4s ease-out infinite;
}

.rail-slip {
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: 14px;
  margin-top: auto;
  padding: 12px 14px;
  border: 1px solid #b9934f;
  border-radius: 6px;
  background-color: #f3e5c5;
  background-image: radial-gradient(rgba(73, 55, 27, 0.1) 0.6px, transparent 0.8px);
  background-size: 5px 5px;
  color: #21332f;
  box-shadow: 0 12px 26px rgba(4, 14, 15, 0.28);
}

.rail-slip-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-right: 14px;
  border-right: 1px dashed #9f7c44;
}

.rail-slip-label {
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: #9a3d28;
}

.rail-slip-main strong {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.015em;
  color: #1d302e;
}

.rail-slip-main strong svg {
  width: 32px;
  height: 10px;
  flex-shrink: 0;
}

.rail-slip-main strong svg path {
  fill: none;
  stroke: #a63a28;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.rail-slip-meta {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 9px;
  line-height: 1.45;
  color: #625137;
}

.rail-slip-fare {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  gap: 2px;
  text-align: right;
}

.rail-slip-fare span,
.rail-slip-fare small {
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 9px;
  letter-spacing: 0.08em;
  color: #776345;
}

.rail-slip-fare span {
  font-weight: 700;
  text-transform: uppercase;
}

.rail-slip-fare strong {
  font-size: 23px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.03em;
  color: #a63a28;
}

.rail-slip-fare small {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 8px;
  line-height: 1.35;
  white-space: nowrap;
}

.rail-panel {
  position: relative;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 13px;
  padding: 23px 28px 16px;
  border-left: 1px dashed #c7ad7c;
  background-color: #f6ecd7;
  background-image: radial-gradient(rgba(79, 58, 30, 0.08) 0.6px, transparent 0.8px);
  background-size: 5px 5px;
  color: #253b35;
}

.rail-panel::before {
  content: '';
  position: absolute;
  left: 5px;
  top: 0;
  bottom: 0;
  width: 7px;
  background-image: radial-gradient(circle, #c7ad7c 1.5px, transparent 1.7px);
  background-size: 7px 14px;
  background-position: center;
  opacity: 0.62;
  pointer-events: none;
}

.rail-panel-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(120, 91, 48, 0.32);
}

.rail-panel-kicker {
  display: block;
  margin-bottom: 3px;
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.19em;
  text-transform: uppercase;
  color: #9a3d28;
}

.rail-panel-title {
  margin: 0;
  font-size: clamp(28px, 3.3vw, 36px);
  font-weight: 700;
  line-height: 0.96;
  letter-spacing: -0.04em;
  color: #1c302e;
}

.rail-panel-ref {
  flex-shrink: 0;
  margin-top: 4px;
  padding: 4px 7px;
  border: 1px solid #a63a28;
  border-radius: 2px;
  color: #9a3d28;
  font-family: 'Hiragino Mincho ProN', 'Yu Mincho', 'Songti SC', serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  transform: rotate(-2deg);
}

.rail-stations {
  position: relative;
  padding: 2px 0 1px;
}

.rail-stations-track {
  position: absolute;
  left: 16.666%;
  right: 16.666%;
  top: 15px;
  height: 2px;
  background: repeating-linear-gradient(90deg, #b99b64 0 5px, transparent 5px 9px);
  opacity: 0.86;
}

.rail-stations-train {
  position: absolute;
  top: -5px;
  width: 17px;
  height: 11px;
  border-radius: 4px 5px 2px 2px;
  background: #a63a28;
  box-shadow: 0 2px 0 rgba(83, 31, 20, 0.2);
  transform: translateX(-50%);
  transition: left 0.55s cubic-bezier(0.22, 0.86, 0.3, 1);
}

.rail-stations-train::before {
  content: '';
  position: absolute;
  left: 4px;
  top: -3px;
  width: 5px;
  height: 4px;
  border-radius: 1px 1px 0 0;
  background: #7f2b1d;
}

.rail-stations-train::after {
  content: '';
  position: absolute;
  left: 9px;
  top: 3px;
  width: 4px;
  height: 3px;
  border-radius: 1px;
  background: #f4dcaa;
}

.rail-stations-list {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin: 0;
  padding: 0;
  list-style: none;
}

.rail-station {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  padding-top: 25px;
  text-align: center;
  color: #8e7b59;
}

.rail-station-dot {
  position: absolute;
  top: 10px;
  left: 50%;
  width: 12px;
  height: 12px;
  margin-left: -6px;
  border: 2px solid #aa8c54;
  border-radius: 50%;
  background: #f6ecd7;
  transition:
    background-color 0.3s,
    border-color 0.3s,
    box-shadow 0.3s;
}

.rail-station.is-done .rail-station-dot {
  border-color: #b08342;
  background: #c9a258;
}

.rail-station.is-current .rail-station-dot {
  border-color: #a63a28;
  background: #a63a28;
  box-shadow: 0 0 0 3px rgba(166, 58, 40, 0.15);
}

.rail-station-no {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 8px;
  letter-spacing: 0.08em;
}

.rail-station-name {
  font-size: 14px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.01em;
}

.rail-station.is-current .rail-station-name {
  color: #9a3d28;
}

.rail-station-role {
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.rail-form {
  display: flex;
  flex-direction: column;
  gap: 11px;
  min-width: 0;
}

.rail-stop {
  display: grid;
  gap: 11px;
}

.rail-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.rail-field-head {
  display: flex;
  align-items: center;
  gap: 7px;
}

.rail-field-mark {
  flex-shrink: 0;
  width: 6px;
  height: 6px;
  border-radius: 1px;
  background: #a63a28;
  transform: rotate(45deg);
}

.rail-label {
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.17em;
  line-height: 1.2;
  text-transform: uppercase;
  color: #4c3d28;
  cursor: default;
}

.rail-hint {
  margin: -1px 0 0 13px;
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 10px;
  line-height: 1.35;
  letter-spacing: 0.015em;
  color: #857458;
}

.rail-control {
  min-width: 0;
}

.rail-input,
.rail-select {
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border: 1px solid #c1aa80;
  border-radius: 3px;
  background: rgba(255, 251, 240, 0.72);
  color: #1f3531;
  font-family: 'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', Georgia, serif;
  font-size: 15px;
  line-height: 1.3;
  outline: none;
  box-shadow: inset 0 1px 2px rgba(79, 54, 24, 0.08);
  transition:
    border-color 0.18s,
    box-shadow 0.18s,
    background-color 0.18s;
}

.rail-input::placeholder {
  color: #9a8a6e;
  font-style: italic;
}

.rail-input:hover,
.rail-select:hover {
  border-color: #a88a55;
}

.rail-input:focus,
.rail-select:focus {
  border-color: #a63a28;
  background: #fffaf0;
  box-shadow: 0 0 0 3px rgba(166, 58, 40, 0.14);
}

.rail-input[aria-invalid='true'],
.rail-select[aria-invalid='true'] {
  border-color: #a63a28;
  background: #fdf2e8;
}

.rail-select-wrap {
  position: relative;
}

.rail-select {
  appearance: none;
  padding-right: 34px;
  cursor: pointer;
}

.rail-select-arrow {
  position: absolute;
  top: 50%;
  right: 12px;
  transform: translateY(-52%);
  color: #9a3c29;
  font-size: 11px;
  line-height: 1;
  pointer-events: none;
}

.rail-select option {
  background: #fff8e9;
  color: #1f3531;
}

.rail-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
  outline: none;
}

.rail-options:has(> :nth-child(3):last-child) {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.rail-option {
  position: relative;
  min-width: 0;
  min-height: 43px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 9px;
  border: 1px solid #c7b187;
  border-radius: 4px;
  background: rgba(255, 251, 240, 0.5);
  color: #493a25;
  font-family: 'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', Georgia, serif;
  font-size: 12px;
  line-height: 1.2;
  cursor: pointer;
  transition:
    border-color 0.18s,
    background-color 0.18s,
    box-shadow 0.18s,
    transform 0.18s;
}

.rail-option input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.rail-option:hover {
  border-color: #b18d51;
  background: rgba(255, 248, 231, 0.9);
}

.rail-option.is-on {
  border-color: #a63a28;
  background: #fbe8d2;
  box-shadow: 0 2px 0 rgba(135, 45, 27, 0.14);
}

.rail-option:has(input:focus-visible) {
  outline: 2px solid #a63a28;
  outline-offset: 1px;
}

.rail-option.is-disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.rail-option-mark {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border: 1px solid #b89760;
  border-radius: 50%;
  background: #f7eedb;
  color: #7d653f;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 8px;
  font-weight: 700;
  line-height: 1;
  transition:
    background-color 0.18s,
    color 0.18s,
    border-color 0.18s;
}

.rail-option.is-on .rail-option-mark {
  border-color: #a63a28;
  background: #a63a28;
  color: #f9edd7;
}

.rail-option-label {
  min-width: 0;
  overflow-wrap: anywhere;
}

.rail-fault {
  min-height: 0;
}

.rail-fault:empty {
  display: none;
}

.rail-punch {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  max-width: 100%;
  margin-top: 1px;
  padding: 5px 11px 5px 21px;
  border-radius: 2px;
  background: #a63a28;
  color: #f9eedb;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1.35;
  box-shadow: 0 2px 0 rgba(96, 29, 18, 0.2);
  transform: rotate(-0.6deg);
  transform-origin: left center;
}

.rail-punch::after {
  content: '';
  position: absolute;
  inset: 3px 4px 3px 16px;
  border: 1px dashed rgba(249, 238, 219, 0.42);
  border-radius: 1px;
  pointer-events: none;
}

.rail-punch-hole {
  position: absolute;
  left: 6px;
  top: 50%;
  width: 7px;
  height: 7px;
  border: 1px solid #7a2919;
  border-radius: 50%;
  background: #f6ecd7;
  box-shadow: inset 0 1px 1px rgba(62, 35, 17, 0.38);
  transform: translateY(-50%);
}

.rail-punch-text {
  position: relative;
  z-index: 1;
  min-width: 0;
}

.rail-actions {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  margin-top: 3px;
}

.rail-actions-blank {
  display: block;
  width: 1px;
}

.rail-back,
.rail-next,
.rail-issue,
.rail-again {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 38px;
  border-radius: 3px;
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  line-height: 1;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    transform 0.16s,
    box-shadow 0.16s,
    background-color 0.16s,
    border-color 0.16s;
}

.rail-back {
  justify-self: start;
  padding: 0 12px;
  border: 1px solid #b99a66;
  background: transparent;
  color: #5c482a;
}

.rail-back svg,
.rail-next svg {
  width: 13px;
  height: 13px;
}

.rail-back svg path,
.rail-next svg path {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.rail-back:hover {
  border-color: #8f6d3a;
  background: rgba(255, 249, 235, 0.76);
}

.rail-actions-count {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 9px;
  letter-spacing: 0.12em;
  color: #8e7a54;
  white-space: nowrap;
}

.rail-actions-count span {
  color: #a63a28;
  font-weight: 700;
}

.rail-next,
.rail-issue,
.rail-again {
  justify-self: end;
  padding: 0 15px;
  border: 1px solid #7e2c1c;
  background: #a63a28;
  color: #f9eedb;
  box-shadow: 0 3px 0 #782718;
  text-transform: uppercase;
}

.rail-next:hover,
.rail-issue:hover,
.rail-again:hover {
  transform: translateY(-1px);
  background: #b2432f;
  box-shadow: 0 4px 0 #782718;
}

.rail-next:active,
.rail-issue:active,
.rail-again:active {
  transform: translateY(1px);
  box-shadow: 0 2px 0 #782718;
}

.rail-issue:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.rail-fineprint {
  margin: 0;
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 9px;
  letter-spacing: 0.04em;
  line-height: 1.4;
  text-align: center;
  color: #8d7b5c;
}

.rail-receipt {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 11px;
  padding: 15px 16px 16px;
  border: 1px solid #c5a160;
  border-radius: 5px;
  background-color: rgba(255, 251, 241, 0.76);
  background-image: radial-gradient(rgba(84, 61, 31, 0.08) 0.6px, transparent 0.8px);
  background-size: 5px 5px;
  color: #223630;
  box-shadow: 0 10px 22px rgba(68, 52, 24, 0.12);
  overflow: hidden;
  animation: rail-receipt-in 0.42s ease both;
}

.rail-receipt:focus-visible {
  outline: 2px solid var(--example-focus, #a63a28);
  outline-offset: 3px;
}

.rail-receipt::before {
  content: '';
  position: absolute;
  top: -7px;
  bottom: -7px;
  left: -8px;
  width: 7px;
  background-image: radial-gradient(circle, #f6ecd7 3px, transparent 3.2px);
  background-size: 7px 14px;
  pointer-events: none;
}

.rail-receipt-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid #bca270;
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #57462c;
}

.rail-receipt-top span:last-child {
  padding: 2px 6px;
  border: 1px solid #a63a28;
  border-radius: 2px;
  color: #9a3d28;
  font-family: 'Hiragino Mincho ProN', 'Yu Mincho', 'Songti SC', serif;
  font-size: 10px;
  letter-spacing: 0.1em;
  transform: rotate(-1.8deg);
}

.rail-receipt-route {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 2px 0 4px;
}

.rail-receipt-route > div {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.rail-receipt-route > div > span {
  font-family: 'Hiragino Mincho ProN', 'Yu Mincho', 'Songti SC', serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #9a3d28;
}

.rail-receipt-route > div strong {
  font-size: clamp(22px, 2.8vw, 28px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.035em;
  color: #1d302e;
}

.rail-receipt-dest {
  align-items: flex-end;
  text-align: right;
}

.rail-receipt-route svg {
  flex-shrink: 0;
  width: 84px;
  height: 18px;
}

.rail-receipt-route svg path {
  fill: none;
  stroke: #a63a28;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.rail-receipt-route svg circle {
  fill: #f6ecd7;
  stroke: #a63a28;
  stroke-width: 1.5;
}

.rail-receipt-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px 14px;
  margin: 0;
  padding: 9px 0;
  border-top: 1px dashed #b99b64;
  border-bottom: 1px dashed #b99b64;
}

.rail-receipt-grid > div {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.rail-receipt-grid dt {
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #8a7652;
}

.rail-receipt-grid dd {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.25;
  overflow-wrap: anywhere;
  color: #233630;
}

.rail-receipt-code {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 10px;
  border: 1px solid #c3a974;
  border-radius: 3px;
  background: rgba(255, 250, 237, 0.65);
}

.rail-receipt-code > div:first-child {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.rail-receipt-code span {
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #8a7652;
}

.rail-receipt-code strong {
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #1f3631;
}

.rail-barcode {
  flex-shrink: 0;
  width: 88px;
  height: 24px;
  background: repeating-linear-gradient(
    90deg,
    #2a3b34 0 2px,
    transparent 2px 4px,
    #2a3b34 4px 5px,
    transparent 5px 8px,
    #2a3b34 8px 11px,
    transparent 11px 13px
  );
  opacity: 0.8;
}

.rail-receipt-mail {
  margin: 0;
  font-family: ui-monospace, 'SFMono-Regular', monospace;
  font-size: 9px;
  line-height: 1.45;
  color: #6e5d42;
  overflow-wrap: anywhere;
}

.rail-again {
  align-self: flex-end;
}

.rail-panel-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid rgba(120, 91, 48, 0.24);
  font-family: 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #9b8866;
}

@keyframes rail-route-dash {
  to {
    stroke-dashoffset: -20;
  }
}

@keyframes rail-steam {
  0% {
    opacity: 0.7;
    transform: translate(0, 0);
  }
  100% {
    opacity: 0;
    transform: translate(-9px, -9px);
  }
}

@keyframes rail-receipt-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 920px) {
  .rail-stage {
    grid-template-columns: minmax(0, 1fr);
  }

  .rail-panel {
    border-left: 0;
    border-top: 1px dashed #c7ad7c;
  }

  .rail-panel::before {
    display: none;
  }
}

@media (max-width: 560px) {
  .rail-art {
    padding: 18px 16px 16px;
    gap: 11px;
  }

  .rail-art::before {
    inset: 7px;
  }

  .rail-art::after {
    display: none;
  }

  .rail-art-head {
    gap: 8px;
  }

  .rail-brand-jp {
    font-size: 15px;
  }

  .rail-brand-en,
  .rail-serial {
    font-size: 8px;
    letter-spacing: 0.1em;
  }

  .rail-heading {
    font-size: 44px;
  }

  .rail-seal {
    width: 38px;
    height: 48px;
    font-size: 14px;
  }

  .rail-map {
    padding: 7px 7px 6px;
  }

  .rail-map-cap {
    gap: 4px 10px;
    font-size: 8px;
  }

  .rail-map-label {
    font-size: 16px;
  }

  .rail-slip {
    flex-direction: column;
    gap: 9px;
    padding: 10px 12px;
  }

  .rail-slip-main {
    padding-right: 0;
    padding-bottom: 8px;
    border-right: 0;
    border-bottom: 1px dashed #9f7c44;
  }

  .rail-slip-main strong {
    font-size: 18px;
  }

  .rail-slip-fare {
    align-items: flex-start;
    text-align: left;
  }

  .rail-slip-fare small {
    white-space: normal;
  }

  .rail-panel {
    padding: 18px 16px 14px;
    gap: 11px;
  }

  .rail-panel-title {
    font-size: 27px;
  }

  .rail-options,
  .rail-options:has(> :nth-child(3):last-child) {
    grid-template-columns: minmax(0, 1fr);
  }

  .rail-option {
    min-height: 40px;
  }

  .rail-station-name {
    font-size: 11px;
  }

  .rail-station-role {
    font-size: 7px;
    letter-spacing: 0.08em;
  }

  .rail-stations-track {
    top: 15px;
  }

  .rail-actions {
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 8px;
  }

  .rail-actions-blank {
    display: none;
  }

  .rail-back,
  .rail-next,
  .rail-issue {
    padding: 0 10px;
    font-size: 10px;
    letter-spacing: 0.08em;
  }

  .rail-receipt-grid {
    gap: 7px 10px;
  }

  .rail-barcode {
    width: 58px;
  }

  .rail-receipt-route svg {
    width: 56px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rail-route-dash,
  .rail-steam,
  .rail-receipt {
    animation: none;
  }

  .rail-train,
  .rail-stations-train,
  .rail-option,
  .rail-back,
  .rail-next,
  .rail-issue,
  .rail-again {
    transition: none;
  }
}
.rail-stations-list [aria-current='step'] .rail-station-name {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.rail-actions-count {
  font-variant-numeric: tabular-nums;
}
@media (max-width: 480px) {
  .rail-next,
  .rail-back,
  .rail-issue {
    min-height: 44px;
  }
}
`;export{e as default};