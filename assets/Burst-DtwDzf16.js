var e=`@property --wall {
  syntax: '<color>';
  inherits: true;
  initial-value: #19c2b1;
}
@property --ray {
  syntax: '<color>';
  inherits: true;
  initial-value: #2fd6c3;
}
@property --tile {
  syntax: '<color>';
  inherits: true;
  initial-value: #ff8fb8;
}
.zap {
  --example-focus: #fff;
  --example-halo: #15224f;
  container: zap / inline-size;
  border-radius: 22px;
  overflow: hidden;
  background: #19c2b1;
  color: #dffbff;
  font-family: 'JetBrains Mono', 'JetBrainsMono NF', ui-monospace, Menlo, Consolas, monospace;
}
.zap *,
.zap *::before,
.zap *::after {
  box-sizing: border-box;
}
.zap-stage {
  --u: calc(100cqw / 970);
  --wall: #19c2b1;
  --ray: #2fd6c3;
  --tile: #ff8fb8;
  --spring: linear(0, 0.36 9%, 1.02 24%, 1.17 32%, 1.12 41%, 0.98 56%, 0.965 63%, 1);
  position: relative;
  height: calc(690 * var(--u));
  overflow: hidden;
  isolation: isolate;
  transition:
    --wall 0.5s,
    --ray 0.5s,
    --tile 0.5s;
}
.zap-stage[data-heat='1'] {
  --wall: #58c98a;
  --ray: #7fdc92;
}
.zap-stage[data-heat='2'] {
  --wall: #ffb52e;
  --ray: #ffc957;
  --tile: #ff6b57;
}
.zap-stage[data-heat='3'] {
  --wall: #ff7038;
  --ray: #ff8a4a;
  --tile: #ffd21f;
}
.zap-stage[data-heat='4'] {
  --wall: #ff2e74;
  --ray: #ff5b8f;
  --tile: #ffd21f;
}
.zap-room,
.zap-body,
.zap-sparks {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.zap-sparks {
  z-index: 9;
  pointer-events: none;
}
.zap-coil-glow {
  opacity: 0.25;
}
.zap-stage[data-phase='play'] .zap-coil-glow {
  opacity: 0.9;
}
.zap-cabinet {
  position: absolute;
  inset: 0;
}
.zap-marquee {
  fill: #fff3c4;
}
.zap-stage[data-phase='play'] .zap-marquee {
  fill: #fffbe6;
}
.zap-marquee-text {
  text-anchor: middle;
  fill: #15224f;
  font-family: 'Noto Sans', 'Avenir Next Condensed', Impact, 'Arial Narrow', sans-serif;
  font-style: italic;
  font-size: 47px;
  font-weight: 900;
  letter-spacing: -0.5px;
}
.zap-fuse {
  --at: var(--left);
}
.zap-rope {
  stroke-dasharray: 1 1.1;
  stroke-dashoffset: calc(1 - var(--left));
}
.zap-twist {
  stroke-dasharray: 0.006 0.012;
  stroke-dashoffset: 0;
  opacity: calc(var(--left) - 0.02);
  display: none;
}
.zap-ember {
  offset-path: path(
    'M214 111C262 101 304 121 352 111S440 101 488 111S580 121 628 111S716 101 756 111'
  );
  offset-distance: calc(var(--left) * 100%);
  offset-rotate: 0deg;
}
.zap-ember path {
  animation: zap-fizz 0.18s steps(2) infinite;
  transform-origin: 0 0;
}
.zap-stage:not([data-phase='play']) .zap-ember {
  display: none;
}
@keyframes zap-fizz {
  to {
    transform: rotate(45deg) scale(1.35);
  }
}

.zap-screen {
  position: absolute;
  left: calc(206 * var(--u));
  top: calc(130 * var(--u));
  width: calc(558 * var(--u));
  height: calc(322 * var(--u));
  padding: calc(20 * var(--u)) calc(28 * var(--u));
  border-radius: calc(22 * var(--u)) / calc(28 * var(--u));
  background: radial-gradient(90% 90% at 50% 45%, #0f4a78, #0a2350 60%, #071238);
  overflow: hidden;
  font-size: calc(17 * var(--u));
}
.zap-glass {
  position: absolute;
  z-index: 5;
  left: calc(206 * var(--u));
  top: calc(130 * var(--u));
  width: calc(558 * var(--u));
  height: calc(322 * var(--u));
  border-radius: calc(22 * var(--u)) / calc(28 * var(--u));
  pointer-events: none;
  background:
    linear-gradient(
      118deg,
      #ffffff26 0 17%,
      transparent 17.5% 23%,
      #ffffff14 23.5% 28%,
      transparent 28.5%
    ),
    repeating-linear-gradient(#0000 0 2px, #020a2440 2px 4px);
  box-shadow: inset 0 0 calc(50 * var(--u)) #020820cc;
}
.zap-pixels {
  display: block;
  height: 100%;
  max-width: 100%;
  overflow: visible;
  filter: drop-shadow(0 0 calc(7 * var(--u)) currentColor);
}
.zap-top {
  display: flex;
  justify-content: space-between;
  margin: 0;
  font-weight: 700;
  color: #7fe9ff;
}
.zap-attract {
  display: grid;
  justify-items: center;
}
.zap-attract .zap-top {
  width: 100%;
}
.zap-headline {
  height: calc(56 * var(--u));
  margin-top: calc(24 * var(--u));
  color: #ffe14a;
}
.zap-sub {
  margin: calc(16 * var(--u)) 0 0;
  font-size: calc(16 * var(--u));
  color: #dffbff;
}
.zap-question {
  display: grid;
  place-items: center;
  height: calc(178 * var(--u));
  padding: 0 calc(8 * var(--u));
  color: #ffe14a;
}
.zap-question svg {
  height: calc(98 * var(--u));
  animation: zap-in 0.34s var(--spring);
}
@keyframes zap-in {
  from {
    transform: scale(0.72) translateY(14%);
    opacity: 0;
  }
}
.zap-verdict {
  text-align: center;
  font-size: calc(20 * var(--u));
  font-weight: 700;
  color: #a7d8ec;
}
.zap-verdict [data-hit='true'] {
  color: #7dff8a;
}
.zap-verdict [data-hit='false'] {
  color: #ff9d9d;
}
.zap-combo {
  position: absolute;
  right: calc(24 * var(--u));
  bottom: calc(18 * var(--u));
  height: calc(34 * var(--u));
  color: #ff7ab0;
  rotate: -8deg;
}
.zap-review {
  display: grid;
  gap: calc(17 * var(--u));
}
.zap-rank {
  display: flex;
  align-items: center;
  gap: calc(28 * var(--u));
  height: calc(70 * var(--u));
  color: #ffe14a;
}
.zap-rank .zap-sprite {
  height: 100%;
  flex: none;
  color: var(--tone);
}
.zap-rank .zap-pixels {
  height: auto;
  max-height: calc(46 * var(--u));
  min-width: 0;
  flex: 1;
}
.zap-review dl {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin: 0;
}
.zap-review dt {
  color: #7fe9ff;
}
.zap-review dd {
  margin: 0;
  font-weight: 700;
  font-size: calc(30 * var(--u));
  color: #fff;
}
.zap-missed {
  margin: 0;
}
.zap-missed span {
  margin-right: 1.2ch;
  color: #ff9d9d;
}

.zap-form fieldset {
  border: 0;
  margin: 0;
  padding: 0;
  min-width: 0;
}
.zap-legend {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.zap-field-player {
  position: absolute;
  z-index: 6;
  left: calc(236 * var(--u));
  top: calc(308 * var(--u));
  width: calc(498 * var(--u));
}
.zap-stage:not([data-phase='ready']) .zap-field-player {
  display: none;
}
.zap-stage[data-phase='review'] .zap-field-player {
  display: block;
  top: calc(392 * var(--u));
}
.zap-stage[data-phase='review'] .zap-fighter {
  grid-auto-flow: column;
  justify-content: center;
  align-items: center;
  height: calc(46 * var(--u));
}
.zap-stage[data-phase='review'] .zap-fighter .zap-sprite {
  width: calc(28 * var(--u));
}
.zap-fighters {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: calc(12 * var(--u));
}
.zap-fighter {
  position: relative;
  display: grid;
  justify-items: center;
  gap: calc(5 * var(--u));
  padding: calc(12 * var(--u)) 0 calc(8 * var(--u));
  color: var(--tone);
  font-size: calc(15 * var(--u));
  font-weight: 700;
  border: calc(3 * var(--u)) solid #2d6f9b;
  border-radius: calc(8 * var(--u));
  cursor: pointer;
}
.zap-fighter input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.zap-sprite {
  display: block;
  width: calc(62 * var(--u));
  transition: transform 0.4s var(--spring);
}
.zap-fighter:has(:checked) {
  border-color: var(--tone);
  background: color-mix(in srgb, var(--tone) 22%, transparent);
}
.zap-fighter:has(:checked) .zap-sprite,
.zap-fighter:hover .zap-sprite {
  transform: translateY(calc(-3 * var(--u))) scale(1.1);
}
.zap-fighter:has(:focus-visible),
.zap button:focus-visible .zap-cap,
.zap-start:focus-visible {
  outline: calc(4 * var(--u)) solid #fff;
  outline-offset: calc(3 * var(--u));
}
.zap button.zap-button:focus-visible {
  outline: 0 !important;
  box-shadow: none !important;
}
.zap .zap-start:focus-visible {
  outline: calc(4 * var(--u)) solid #fff;
}

.zap-gauge {
  position: absolute;
  z-index: 6;
  left: calc(142 * var(--u));
  top: calc(506 * var(--u));
  width: calc(100 * var(--u));
}
.zap-gauge-text {
  text-anchor: middle;
  font:
    700 17px 'JetBrains Mono',
    ui-monospace,
    monospace;
  fill: #fff;
}
.zap-needle {
  transform-origin: 60px 66px;
  transition: transform 0.7s var(--spring);
}
.zap-buttons {
  position: absolute;
  z-index: 6;
  left: calc(252 * var(--u));
  top: calc(492 * var(--u));
  width: calc(478 * var(--u));
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: calc(10 * var(--u));
}
.zap-button {
  --cap: #ff3d4f;
  --rim: #a3112c;
  position: relative;
  display: grid;
  justify-items: center;
  gap: calc(7 * var(--u));
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  color: #fff;
}
.zap-button-2 {
  --cap: #ffc414;
  --rim: #b06d00;
}
.zap-button-3 {
  --cap: #17c98b;
  --rim: #077052;
}
.zap-button-4 {
  --cap: #ff7ab0;
  --rim: #b02e6d;
}
.zap-cap {
  display: grid;
  place-items: center;
  width: calc(110 * var(--u));
  height: calc(88 * var(--u));
  border-radius: 50%;
  color: #15224f;
  background: radial-gradient(70% 60% at 38% 24%, #ffffffb0, transparent 60%), var(--cap);
  box-shadow:
    0 calc(12 * var(--u)) 0 var(--rim),
    0 calc(16 * var(--u)) 0 calc(6 * var(--u)) #15224f,
    0 0 calc(30 * var(--u)) color-mix(in srgb, var(--cap) 80%, transparent);
  transition:
    transform 0.08s,
    box-shadow 0.08s;
}
.zap-cap .zap-pixels {
  height: calc(34 * var(--u));
  filter: none;
}
.zap-buttons[data-lit='false'] .zap-button {
  cursor: default;
}
.zap-buttons[data-lit='false'] .zap-cap {
  box-shadow:
    0 calc(12 * var(--u)) 0 var(--rim),
    0 calc(16 * var(--u)) 0 calc(6 * var(--u)) #15224f;
}
.zap-button:not(:disabled):hover .zap-cap {
  filter: brightness(1.08);
}
.zap-button:not(:disabled):active .zap-cap {
  transform: translateY(calc(9 * var(--u)));
  box-shadow:
    0 calc(3 * var(--u)) 0 var(--rim),
    0 calc(7 * var(--u)) 0 calc(6 * var(--u)) #15224f,
    0 0 calc(46 * var(--u)) var(--cap);
}
.zap-button kbd {
  margin-top: calc(18 * var(--u));
  font-size: calc(14 * var(--u));
  font-weight: 700;
  line-height: 1;
  font-family: inherit;
  color: #fff;
}
.zap-start {
  position: absolute;
  z-index: 6;
  left: calc(744 * var(--u));
  top: calc(500 * var(--u));
  width: calc(88 * var(--u));
  height: calc(88 * var(--u));
  border: calc(6 * var(--u)) solid #15224f;
  border-radius: 50%;
  background: radial-gradient(70% 60% at 38% 26%, #fff, #ffe9ad 60%, #ffcf4a);
  color: #15224f;
  font-family: 'Noto Sans', 'Avenir Next', sans-serif;
  font-weight: 900;
  font-size: calc(19 * var(--u));
  cursor: pointer;
  box-shadow: 0 0 0 calc(5 * var(--u)) #ff5a3c;
}
.zap-stage:not([data-phase='play']) .zap-start {
  animation: zap-call 1.8s ease-in-out infinite;
}
@keyframes zap-call {
  50% {
    box-shadow:
      0 0 0 calc(5 * var(--u)) #ffe14a,
      0 0 calc(34 * var(--u)) calc(10 * var(--u)) #ffe14aaa;
  }
}
.zap-start:disabled {
  background: #7ff0c5;
  cursor: default;
}

@container zap (max-width: 640px) {
  .zap-stage {
    --u: calc(100cqw / 640);
    height: calc(1010 * var(--u));
  }
  .zap-room {
    width: calc(970 * var(--u));
    height: calc(1010 * var(--u));
    left: calc(-165 * var(--u));
  }
  .zap-cabinet,
  .zap-sparks {
    left: calc(-165 * var(--u));
    right: auto;
    width: calc(970 * var(--u));
    height: calc(690 * var(--u));
    top: calc(20 * var(--u));
  }
  .zap-cabinet {
    height: calc(960 * var(--u));
  }
  .zap-body {
    height: calc(690 * var(--u));
  }
  .zap-cabinet::before {
    content: '';
    position: absolute;
    z-index: 1;
    left: calc(102 * var(--u));
    top: calc(640 * var(--u));
    width: calc(766 * var(--u));
    height: calc(360 * var(--u));
    background: linear-gradient(#4059e0, #2b3fae);
    border-top: calc(8 * var(--u)) solid #15224f;
  }
  .zap-screen {
    font-size: calc(21 * var(--u));
  }
  .zap-sub {
    font-size: calc(19 * var(--u));
    text-align: center;
  }
  .zap-attract .zap-headline {
    margin-top: calc(14 * var(--u));
  }
  .zap-fighter {
    font-size: calc(20 * var(--u));
  }
  .zap-buttons {
    left: calc(190 * var(--u));
    top: calc(666 * var(--u));
    width: calc(590 * var(--u));
    grid-template-columns: repeat(2, 1fr);
    gap: calc(8 * var(--u)) calc(20 * var(--u));
  }
  .zap-cap {
    width: calc(250 * var(--u));
    height: calc(104 * var(--u));
    border-radius: calc(60 * var(--u));
  }
  .zap-cap .zap-pixels {
    height: calc(48 * var(--u));
  }
  .zap-button kbd {
    font-size: calc(20 * var(--u));
  }
  .zap-gauge {
    left: calc(230 * var(--u));
    top: calc(492 * var(--u));
    width: calc(150 * var(--u));
  }
  .zap-start {
    left: calc(560 * var(--u));
    top: calc(492 * var(--u));
    width: calc(124 * var(--u));
    height: calc(124 * var(--u));
    font-size: calc(27 * var(--u));
  }
}
@media (prefers-reduced-motion: reduce) {
  .zap *,
  .zap *::before,
  .zap *::after,
  .zap-stage {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};