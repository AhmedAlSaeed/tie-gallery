var e=`@property --wall-near {
  syntax: '<color>';
  inherits: true;
  initial-value: #1a0a12;
}
@property --wall-far {
  syntax: '<color>';
  inherits: true;
  initial-value: #3b1522;
}
@property --floor-far {
  syntax: '<color>';
  inherits: true;
  initial-value: #24101a;
}
@property --lamps {
  syntax: '<number>';
  inherits: true;
  initial-value: 0.5;
}

.velvet {
  --example-focus: #8fe3ff;
  --example-halo: #16070c;
  container: velvet / inline-size;
  color: #ffeccb;
  font-family: 'Avenir Next', Avenir, 'Century Gothic', Futura, 'Trebuchet MS', sans-serif;
  border-radius: calc(var(--round, 22) * 1px);
  overflow: hidden;
  background: #0b0509;
  box-shadow: 0 30px 60px -30px #1b0610cc;
}
.velvet *,
.velvet *::before,
.velvet *::after {
  box-sizing: border-box;
}
.velvet-defs {
  position: absolute;
  width: 0;
  height: 0;
}
.velvet-stage {
  --u: calc(100cqw / 970);
  --set: var(--u);
  --screen-rim: #9fdcff;
  --ceiling: #14080e;
  --gold: #ffcf78;
  --spring: linear(0, 0.36 9%, 1.02 24%, 1.17 32%, 1.12 41%, 0.98 56%, 0.965 63%, 1);
  position: relative;
  height: calc(690 * var(--u));
  overflow: hidden;
  isolation: isolate;
  transition:
    --wall-near 0.9s,
    --wall-far 0.9s,
    --floor-far 0.9s,
    --lamps 0.9s;
}
.velvet-stage[data-mood='dusk'] {
  --wall-near: #54202a;
  --wall-far: #8b3f36;
  --floor-far: #4d2226;
  --lamps: 1;
  --screen-rim: #ffd2a1;
}
.velvet-stage[data-mood='night'] {
  --wall-near: #250f1c;
  --wall-far: #4a1c2e;
  --floor-far: #2c1322;
  --lamps: 0.62;
}
.velvet-stage[data-mood='late'] {
  --wall-near: #0d0a1e;
  --wall-far: #211a45;
  --floor-far: #151130;
  --lamps: 0.16;
  --screen-rim: #b9b2ff;
}

.velvet-set {
  position: absolute;
  inset: 0 auto auto 0;
  width: calc(970 * var(--set));
  height: calc(690 * var(--set));
}
.velvet-room {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.velvet-sconce-glow {
  opacity: var(--lamps);
}
.velvet-bulb {
  fill: #fff0c4;
  opacity: calc(0.35 + var(--lamps) * 0.65);
}
.velvet-screen {
  position: absolute;
  left: calc(228 * var(--set));
  top: calc(38 * var(--set));
  width: calc(514 * var(--set));
  height: calc(218 * var(--set));
  background: #050913;
  box-shadow:
    0 0 calc(70 * var(--set)) calc(4 * var(--set)) #5fb4ef59,
    0 0 calc(18 * var(--set)) #a9e2ff59;
}
.velvet-screen canvas {
  display: block;
  width: 100%;
  height: 100%;
}
.velvet-drape {
  position: absolute;
  top: calc(20 * var(--set));
  left: calc(172 * var(--set));
  width: calc(74 * var(--set));
  height: calc(252 * var(--set));
  transform-origin: 0 0;
  filter: drop-shadow(calc(5 * var(--set)) 0 calc(6 * var(--set)) #0009);
}
.velvet-drape-right {
  left: auto;
  right: calc(172 * var(--set));
  transform-origin: 100% 0;
}
.velvet-valance {
  position: absolute;
  left: calc(172 * var(--set));
  top: calc(18 * var(--set));
  width: calc(626 * var(--set));
  height: calc(40 * var(--set));
  filter: drop-shadow(0 calc(4 * var(--set)) calc(5 * var(--set)) #000a);
}
.velvet-halo {
  position: absolute;
  left: calc(190 * var(--set));
  top: calc(248 * var(--set));
  width: calc(590 * var(--set));
  height: calc(70 * var(--set));
  background: radial-gradient(closest-side, #8fd2ff4d, transparent);
}
.velvet-reopen .velvet-drape {
  animation: velvet-curtain 1.5s cubic-bezier(0.65, 0, 0.3, 1);
}
@keyframes velvet-curtain {
  38%,
  52% {
    transform: scaleX(4.35);
  }
}

.velvet-spill {
  position: absolute;
  pointer-events: none;
  mix-blend-mode: screen;
  left: calc(20 * var(--u));
  top: calc(258 * var(--u));
  width: calc(930 * var(--u));
  height: calc(330 * var(--u));
  opacity: 0.7;
  mask: linear-gradient(transparent, #000 16%);
}
.velvet-spill-cool {
  background: radial-gradient(49% 98% at 50% 4%, #4fa8e8a8, #2a66b34d 45%, transparent 100%);
}
.velvet-spill-warm {
  background: radial-gradient(49% 98% at 50% 4%, #ff9c4aa3, #b8482f4d 45%, transparent 100%);
}

.velvet-form :where(fieldset) {
  border: 0;
  margin: 0;
  padding: 0;
  min-width: 0;
}
.velvet-showtimes {
  position: absolute;
  z-index: 3;
  left: calc(22 * var(--u));
  top: calc(44 * var(--u));
  width: calc(128 * var(--u));
  transform: perspective(calc(620 * var(--u))) rotateY(20deg);
  transform-origin: 0 50%;
}
.velvet-showtimes legend {
  width: 100%;
  text-align: center;
  font-size: calc(11 * var(--u));
  letter-spacing: 0.32em;
  text-indent: 0.32em;
  text-transform: uppercase;
  color: var(--gold);
  padding: 0 0 calc(7 * var(--u));
}
.velvet-marquee {
  display: grid;
  gap: calc(7 * var(--u));
}
.velvet-time {
  position: relative;
  display: grid;
  grid-template-columns: auto auto;
  justify-content: center;
  align-items: baseline;
  column-gap: calc(7 * var(--u));
  padding: calc(13 * var(--u)) calc(4 * var(--u));
  border-radius: calc(4 * var(--u));
  border: calc(2 * var(--u)) solid #8a5a2a;
  background: linear-gradient(#2c1419, #1a0a10);
  color: #d9b48d;
  cursor: pointer;
  transition:
    background 0.35s,
    color 0.35s,
    box-shadow 0.35s;
}
.velvet-time:hover {
  color: #fff0d0;
}
.velvet-time input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.velvet-time strong {
  font:
    700 calc(25 * var(--u)) / 1 'Avenir Next Condensed',
    'Roboto Condensed',
    'Arial Narrow',
    'Liberation Sans Narrow',
    sans-serif;
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
}
.velvet-time small {
  font-size: calc(12 * var(--u));
}
.velvet-time:has(input:checked) {
  background: radial-gradient(circle at 50% 40%, #fffdf2, #ffe3a0 75%, #f7bf5f);
  color: #3a1015;
  border-color: #ffe3a1;
  box-shadow:
    0 0 calc(26 * var(--u)) #ffb95480,
    inset 0 0 calc(12 * var(--u)) #ffca6a;
}
.velvet-time:has(input:focus-visible) {
  outline: 3px solid #8fe3ff;
  outline-offset: 2px;
}

.velvet-notice {
  position: absolute;
  z-index: 2;
  right: calc(22 * var(--u));
  top: calc(44 * var(--u));
  width: calc(128 * var(--u));
  text-align: center;
  transform: perspective(calc(620 * var(--u))) rotateY(-20deg);
  transform-origin: 100% 50%;
}
.velvet-poster {
  display: block;
  width: calc(112 * var(--u));
  margin: 0 auto;
  filter: drop-shadow(0 calc(6 * var(--u)) calc(10 * var(--u)) #000a);
}
.velvet-poster-small,
.velvet-poster-title {
  font-family: 'Iowan Old Style', 'Palatino Linotype', Palatino, 'Noto Serif Display', serif;
  text-anchor: middle;
  fill: #ffe9c4;
  font-size: 7.5px;
  letter-spacing: 3px;
}
.velvet-poster-title {
  font-size: 16px;
  letter-spacing: 1.4px;
}
.velvet-notice p {
  margin: calc(8 * var(--u)) 0 0;
  font-size: calc(12.5 * var(--u));
  line-height: 1.45;
  color: #f1cfa3;
}

.velvet-house legend,
.velvet-hint {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.velvet-seats {
  outline: none;
}
.velvet-row {
  position: relative;
  z-index: calc(1 + var(--depth));
}
.velvet-seat {
  --seat-mid: #c22a45;
  --seat-low: #30081a;
  --seat-seam: #6d1029;
  --seat-rim: var(--screen-rim);
  --seat-shine: #ff9ca0;
  --seat-arm: #b98242;
  --w: calc(72 * var(--s) * var(--u));
  position: absolute;
  left: calc(var(--x) * var(--u) - var(--w) / 2);
  top: calc(var(--y) * var(--u) - var(--w) * 1.1667);
  width: var(--w);
  height: calc(var(--w) * 1.1667);
  transform: rotate(var(--tilt));
  transform-origin: 50% 100%;
  cursor: pointer;
}
.velvet-seat input {
  position: absolute;
  z-index: 4;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.velvet-chair {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  transition: transform 0.45s var(--spring);
}
.velvet-guest {
  position: absolute;
  left: 13%;
  top: -31%;
  width: 74%;
  height: 60%;
  overflow: visible;
  fill: #0c0710;
  stroke: var(--screen-rim);
  stroke-width: 1.3;
  pointer-events: none;
  animation: velvet-sit 0.7s var(--wait) var(--spring) backwards;
}
@keyframes velvet-sit {
  from {
    transform: translateY(70%) scale(0.8);
  }
}
.velvet-plate {
  position: absolute;
  z-index: 2;
  left: 50%;
  top: 40%;
  min-width: 46%;
  padding: 0.16em 0.3em;
  translate: -50% 0;
  text-align: center;
  font:
    700 calc(var(--w) * 0.235) / 1.1 'Avenir Next Condensed',
    'Roboto Condensed',
    'Arial Narrow',
    'Liberation Sans Narrow',
    sans-serif;
  border-radius: 0.25em;
  color: #3a1015;
  background: linear-gradient(#ffe9b4, #d59b45);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s;
}
.velvet-seat[data-state='taken'] {
  --seat-mid: #6b2338;
  --seat-low: #1d0914;
  --seat-seam: #210a16;
  --seat-shine: #a0647066;
  cursor: not-allowed;
}
.velvet-seat[data-state='free']:hover .velvet-chair {
  transform: translateY(-7%);
}
.velvet-seat[data-state='free']:hover {
  --seat-mid: #f04b62;
}
.velvet-seat:hover .velvet-plate,
.velvet-seat:has(:focus-visible) .velvet-plate,
.velvet-seat[data-state='picked'] .velvet-plate {
  opacity: 1;
}
.velvet-seat[data-state='taken'] .velvet-plate {
  display: none;
}
.velvet-seat[data-state='picked'] {
  --seat-mid: #ffb84a;
  --seat-low: #a34a1c;
  --seat-seam: #c56f22;
  --seat-rim: #fffbe6;
  --seat-shine: #fff;
  --seat-arm: #ffe3a1;
}
.velvet-seat[data-state='picked']::before {
  content: '';
  position: absolute;
  inset: -55% -60% -30%;
  background: radial-gradient(closest-side, #ffb44d8c, #ff8a3a33 55%, transparent);
  pointer-events: none;
}
.velvet-seat[data-state='picked'] .velvet-guest {
  fill: #2a0f16;
  stroke: #ffd890;
  stroke-width: 1.8;
}
.velvet-seat:has(:focus-visible) .velvet-chair {
  outline: 3px solid #8fe3ff;
  outline-offset: 2px;
  border-radius: 40% 40% 12% 12%;
}
.velvet-letter {
  position: absolute;
  left: calc(var(--x) * var(--u));
  top: calc((var(--y) - 24 * var(--s)) * var(--u));
  translate: -50% -50%;
  font-size: max(9px, calc(14 * var(--s) * var(--u)));
  font-weight: 700;
  color: #d8a764;
}

.velvet-counter {
  position: absolute;
  z-index: 10;
  inset: auto 0 0;
  height: calc(146 * var(--u));
  padding: 0 calc(322 * var(--u)) 0 calc(24 * var(--u));
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}
.velvet-counter::before,
.velvet-counter::after {
  content: '';
  position: absolute;
  z-index: -1;
  inset: calc(66 * var(--u)) 0 0;
  background:
    linear-gradient(#0000 55%, #0009),
    repeating-linear-gradient(90deg, #0004 0 2px, #0000 2px calc(38 * var(--u))),
    linear-gradient(#64262d, #34101a);
  border-top: calc(5 * var(--u)) solid #c98b3b;
}
.velvet-counter::after {
  inset: calc(42 * var(--u)) 0 auto;
  height: calc(26 * var(--u));
  border: 0;
  background:
    radial-gradient(60% 160% at 38% 0, #ffdca066, transparent), linear-gradient(#83565366, #0000),
    #2c171b;
  box-shadow: 0 calc(-8 * var(--u)) calc(22 * var(--u)) #0009;
}
.velvet-snack {
  position: relative;
  display: grid;
  justify-items: center;
  align-content: end;
  padding-bottom: calc(9 * var(--u));
}
.velvet-snack-name {
  order: 2;
  font-size: calc(12.5 * var(--u));
  line-height: 1.2;
  color: #ffe6bf;
  margin-top: calc(5 * var(--u));
  white-space: nowrap;
}
.velvet-stepper {
  display: grid;
  justify-items: center;
}
.velvet-treat {
  position: relative;
  width: calc(82 * var(--u));
  height: calc(80 * var(--u));
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  filter: drop-shadow(0 0 calc(14 * var(--u)) #ffb95466);
  transition:
    filter 0.4s,
    transform 0.2s;
}
.velvet-treat:active {
  transform: scale(0.94);
}
.velvet-copy {
  position: absolute;
  inset: 0;
  transform: translate(calc(var(--layer) * 17 * var(--u)), calc(var(--layer) * -5 * var(--u)))
    scale(calc(1 - var(--layer) * 0.1));
  transform-origin: 50% 100%;
  transition:
    transform 0.6s var(--spring),
    opacity 0.2s;
}
.velvet-copy svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}
.velvet-copy[data-shown='false'] {
  opacity: 0;
  transform: translateY(calc(30 * var(--u))) scale(0.6);
}
.velvet-stepper[data-empty='true'] .velvet-treat {
  filter: saturate(0.55) brightness(0.62);
}
.velvet-dial {
  display: flex;
  align-items: center;
  height: calc(28 * var(--u));
  margin-top: calc(3 * var(--u));
  border-radius: 99px;
  background: #16070c;
  border: 1px solid #a8743a;
}
.velvet-dial button {
  width: calc(30 * var(--u));
  height: 100%;
  padding: 0;
  border: 0;
  border-radius: 99px;
  background: none;
  color: #ffcf78;
  font:
    700 calc(18 * var(--u)) / 1 system-ui,
    sans-serif;
  cursor: pointer;
}
.velvet-dial button:hover:not(:disabled) {
  background: #ffcf78;
  color: #2a0d12;
}
.velvet-dial button:disabled {
  opacity: 0.35;
  cursor: default;
}
.velvet-dial input {
  width: calc(30 * var(--u));
  height: 100%;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: none;
  text-align: center;
  color: #fff6df;
  font-family: inherit;
  font-size: calc(16 * var(--u));
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.velvet-dial input:focus-visible {
  outline: 3px solid #8fe3ff;
}
.velvet-pop {
  position: absolute;
  left: 50%;
  top: 24%;
  pointer-events: none;
}
.velvet-pop i {
  position: absolute;
  width: calc(9 * var(--u));
  height: calc(8 * var(--u));
  border-radius: 55% 45% 60% 40%;
  background: #fff3cf;
  opacity: 0;
  animation: velvet-pop 0.75s cubic-bezier(0.2, 0.7, 0.5, 1);
}
.velvet-pop[data-art='tea'] i {
  background: #f2a53d;
  border-radius: 50%;
}
.velvet-pop[data-art='nuts'] i {
  background: #c47a35;
}
.velvet-pop[data-art='booster'] i {
  background: #ffd86b;
  clip-path: polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%);
}
@keyframes velvet-pop {
  0% {
    opacity: 1;
  }
  55% {
    opacity: 1;
    transform: translate(calc(var(--dx) * 0.8 * var(--u)), calc(var(--dy) * var(--u)))
      rotate(var(--turn));
  }
  100% {
    opacity: 0;
    transform: translate(calc(var(--dx) * 1.3 * var(--u)), calc(24 * var(--u)))
      rotate(calc(var(--turn) * 2));
  }
}

.velvet-machine {
  position: absolute;
  z-index: 11;
  right: calc(26 * var(--u));
  bottom: calc(14 * var(--u));
  width: calc(286 * var(--u));
  height: calc(138 * var(--u));
  padding: calc(20 * var(--u)) calc(14 * var(--u)) calc(12 * var(--u));
  border-radius: calc(16 * var(--u)) calc(16 * var(--u)) calc(8 * var(--u)) calc(8 * var(--u));
  background: linear-gradient(#fff1c7 0, #d99a45 5%, #9b5a27 16%, #7b3d1f 60%, #4e2116);
  box-shadow:
    0 calc(10 * var(--u)) calc(24 * var(--u)) #000b,
    inset 0 0 0 1px #ffe3a166;
  display: grid;
  gap: calc(9 * var(--u));
}
.velvet-slot {
  position: absolute;
  left: 12%;
  right: 12%;
  top: calc(8 * var(--u));
  height: calc(5 * var(--u));
  border-radius: 9px;
  background: #1c0805;
}
.velvet-readout {
  display: grid;
  grid-template-columns: 1fr auto;
  align-content: center;
  column-gap: calc(8 * var(--u));
  padding: calc(6 * var(--u)) calc(11 * var(--u));
  border-radius: calc(6 * var(--u));
  background: #150b06;
  box-shadow: inset 0 calc(2 * var(--u)) calc(8 * var(--u)) #000;
  color: #ffbf5e;
  font:
    calc(13.5 * var(--u)) / 1.35 ui-monospace,
    Menlo,
    Consolas,
    monospace;
  text-shadow: 0 0 calc(8 * var(--u)) #ff9a3c99;
}
.velvet-readout strong {
  line-height: 1;
  font-size: calc(27 * var(--u));
  letter-spacing: -0.04em;
}
.velvet-readout small {
  grid-column: 1 / -1;
  font-size: calc(11 * var(--u));
  letter-spacing: -0.03em;
}
.velvet-print,
.velvet-booking-actions button {
  border: 0;
  border-radius: calc(8 * var(--u));
  background: linear-gradient(#ffeab0, #ffbb4c);
  color: #3a1015;
  font-family: inherit;
  font-size: calc(16 * var(--u));
  font-weight: 700;
  cursor: pointer;
  box-shadow:
    0 calc(3 * var(--u)) 0 #8a4a17,
    0 0 calc(18 * var(--u)) #ffb95466;
  transition:
    transform 0.12s,
    box-shadow 0.12s;
}
.velvet-print:active,
.velvet-booking-actions button:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 #8a4a17;
}
.velvet button:focus-visible {
  outline: 3px solid #8fe3ff;
  outline-offset: 2px;
}
.velvet-error:not(:empty) {
  position: absolute;
  z-index: 20;
  left: 50%;
  bottom: calc(100% + 4 * var(--u));
  translate: -50% 0;
  width: max-content;
  max-width: calc(180 * var(--u));
  padding: calc(6 * var(--u)) calc(11 * var(--u));
  border-radius: calc(7 * var(--u));
  background: #fff1d6;
  color: #8d1128;
  font-weight: 700;
  font-size: calc(13 * var(--u));
  line-height: 1.25;
  text-align: center;
  box-shadow: 0 calc(6 * var(--u)) calc(18 * var(--u)) #000a;
}
.velvet-house .velvet-error:not(:empty) {
  bottom: auto;
  top: calc(268 * var(--u));
  max-width: none;
  font-size: calc(15 * var(--u));
}

.velvet-counter,
.velvet-machine {
  transition:
    transform 0.6s cubic-bezier(0.5, 0, 0.7, 0.4),
    opacity 0.5s;
}
.velvet-stage[data-booked='true'] .velvet-counter {
  transform: translateY(110%);
}
.velvet-stage[data-booked='true'] .velvet-machine {
  opacity: 0;
  transform: translateY(110%);
  transition-delay: 0.8s;
}

.velvet-booking {
  position: absolute;
  z-index: 30;
  inset: 0;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: calc(20 * var(--u));
  padding-top: calc(200 * var(--u));
  background: radial-gradient(70% 60% at 50% 60%, #08030be0, #08030b8c 70%, #08030b4d);
  animation: velvet-dim 0.6s backwards;
}
@keyframes velvet-dim {
  from {
    opacity: 0;
  }
}
.velvet-ticket {
  --bite: calc(5 * var(--u));
  position: relative;
  display: flex;
  height: calc(226 * var(--u));
  color: #4a1420;
  filter: drop-shadow(0 calc(18 * var(--u)) calc(20 * var(--u)) #000c);
  rotate: -2.5deg;
  will-change: transform;
  animation: velvet-issue 1.5s cubic-bezier(0.3, 0.7, 0.2, 1) backwards;
}
@keyframes velvet-issue {
  0% {
    transform: translate(calc(316 * var(--u)), calc(148 * var(--u))) scale(0.36);
    clip-path: inset(0 0 100% 0);
  }
  16% {
    transform: translate(calc(316 * var(--u)), calc(128 * var(--u))) scale(0.36);
    clip-path: inset(0 0 66% 0);
  }
  32% {
    transform: translate(calc(316 * var(--u)), calc(108 * var(--u))) scale(0.36);
    clip-path: inset(0 0 33% 0);
  }
  48% {
    transform: translate(calc(316 * var(--u)), calc(84 * var(--u))) scale(0.36);
    clip-path: inset(0 0 0 0);
  }
  100% {
    transform: none;
    clip-path: inset(-20%);
  }
}
.velvet-stay,
.velvet-stub {
  position: relative;
  height: 100%;
  background:
    repeating-linear-gradient(92deg, #8a57200a 0 2px, transparent 2px 5px),
    linear-gradient(100deg, #fff4d8, #f8dcab);
}
.velvet-stay {
  width: calc(470 * var(--u));
  padding: calc(24 * var(--u)) calc(30 * var(--u)) calc(20 * var(--u));
  display: flex;
  flex-direction: column;
  border-radius: calc(12 * var(--u)) 0 0 calc(12 * var(--u));
  mask:
    radial-gradient(
        circle at 100% 50%,
        transparent calc(var(--bite) * 0.62),
        #000 calc(var(--bite) * 0.7)
      )
      100% 0 / calc(var(--bite) * 2) calc(var(--bite) * 2.15) repeat-y,
    linear-gradient(#000, #000) 0 0 / calc(100% - var(--bite) * 1.9) 100% no-repeat;
}
.velvet-stay::after {
  content: '';
  position: absolute;
  inset: calc(9 * var(--u));
  border: calc(1.5 * var(--u)) solid #a5303f;
  border-radius: calc(6 * var(--u));
  pointer-events: none;
}
.velvet-stay header {
  display: flex;
  justify-content: space-between;
  font-size: calc(12.5 * var(--u));
  font-weight: 700;
  color: #a5303f;
}
.velvet-stay h3 {
  position: relative;
  margin: calc(14 * var(--u)) 0 auto;
  max-width: 62%;
  font:
    500 calc(43 * var(--u)) / 0.94 'Iowan Old Style',
    'Palatino Linotype',
    Palatino,
    'Noto Serif Display',
    Georgia,
    serif;
  letter-spacing: -0.025em;
  color: #4a1420;
}
.velvet-ticket-comet {
  position: absolute;
  right: calc(16 * var(--u));
  top: calc(34 * var(--u));
  width: calc(214 * var(--u));
  color: #d9603d;
}
.velvet-stay dl {
  position: relative;
  display: flex;
  gap: calc(26 * var(--u));
  margin: 0;
}
.velvet-stay dt {
  font-size: calc(11.5 * var(--u));
  color: #8c3b3f;
}
.velvet-stay dd {
  margin: 0;
  font:
    700 calc(25 * var(--u)) / 1.1 'Avenir Next Condensed',
    'Roboto Condensed',
    'Arial Narrow',
    'Liberation Sans Narrow',
    sans-serif;
}
.velvet-stub {
  width: calc(156 * var(--u));
  padding: calc(20 * var(--u)) calc(20 * var(--u)) calc(16 * var(--u)) calc(24 * var(--u));
  display: grid;
  align-content: space-between;
  text-align: center;
  color: #fff0d2;
  background:
    repeating-linear-gradient(92deg, #ffffff0a 0 2px, transparent 2px 5px),
    linear-gradient(100deg, #b02c41, #7c1730);
  border-radius: 0 calc(12 * var(--u)) calc(12 * var(--u)) 0;
  mask:
    radial-gradient(
        circle at 0 50%,
        transparent calc(var(--bite) * 0.62),
        #000 calc(var(--bite) * 0.7)
      )
      0 0 / calc(var(--bite) * 2) calc(var(--bite) * 2.15) repeat-y,
    linear-gradient(#000, #000) 100% 0 / calc(100% - var(--bite) * 1.9) 100% no-repeat;
  cursor: grab;
  touch-action: none;
  user-select: none;
  transform-origin: 0 100%;
  transform: translateX(calc(var(--pull) * 5 * var(--u))) rotate(calc(var(--pull) * 17deg));
  transition: transform 0.5s var(--spring);
}
.velvet-ticket[data-held='true'] .velvet-stub {
  cursor: grabbing;
  transition: none;
}
.velvet-stub strong {
  font:
    700 calc(58 * var(--u)) / 0.85 'Avenir Next Condensed',
    'Roboto Condensed',
    'Arial Narrow',
    'Liberation Sans Narrow',
    sans-serif;
}
.velvet-stub small {
  display: block;
  font-size: calc(15 * var(--u));
  line-height: 1.5;
}
.velvet-stub svg {
  width: 100%;
  height: calc(48 * var(--u));
  padding: calc(5 * var(--u));
  background: #fff4d8;
  fill: #2a0a12;
  border-radius: calc(3 * var(--u));
}
.velvet-stub code {
  font:
    calc(12.5 * var(--u)) ui-monospace,
    Menlo,
    Consolas,
    monospace;
}
.velvet-booking[data-torn='true'] .velvet-stub {
  cursor: default;
  transform: translate(calc(30 * var(--u)), calc(20 * var(--u))) rotate(11deg);
  animation: velvet-tear 0.95s cubic-bezier(0.3, 0.6, 0.3, 1);
}
.velvet-booking[data-torn='true'] .velvet-stay {
  animation: velvet-recoil 0.7s var(--spring);
}
@keyframes velvet-tear {
  0% {
    transform: rotate(0);
  }
  36% {
    transform: translateX(calc(7 * var(--u))) rotate(19deg);
  }
  62% {
    transform: translate(calc(66 * var(--u)), calc(-26 * var(--u))) rotate(27deg);
  }
}
@keyframes velvet-recoil {
  30% {
    transform: translateX(calc(-9 * var(--u))) rotate(-1.6deg);
  }
}
.velvet-fibres {
  position: absolute;
  left: calc(470 * var(--u));
  top: 0;
  height: 100%;
}
.velvet-fibres i {
  position: absolute;
  top: var(--at);
  width: calc(7 * var(--u));
  height: calc(3 * var(--u));
  background: #ffe9bf;
  opacity: 0;
  animation: velvet-fibre 1.5s ease-out;
}
@keyframes velvet-fibre {
  0%,
  12% {
    opacity: 1;
    transform: none;
  }
  100% {
    opacity: 0;
    transform: translate(calc(var(--dx) * var(--u)), calc(var(--dy) * var(--u))) rotate(var(--turn));
  }
}
.velvet-booking p {
  margin: 0;
  padding: calc(7 * var(--u)) calc(16 * var(--u));
  border-radius: 99px;
  background: #12060ce6;
  max-width: 90%;
  font-size: calc(16 * var(--u));
  text-align: center;
  color: #ffeccb;
}
.velvet-booking-actions {
  display: flex;
  gap: calc(12 * var(--u));
}
.velvet-booking-actions button {
  padding: calc(13 * var(--u)) calc(22 * var(--u));
}
.velvet-booking-actions .velvet-again {
  background: #2a1118;
  color: #ffdca0;
  box-shadow: inset 0 0 0 1px #c98b3b;
}
.velvet-booking[data-torn='true'] {
  background: radial-gradient(70% 60% at 50% 60%, #08030bc4, #08030b66 70%, #08030b33);
}

@container velvet (max-width: 640px) {
  .velvet-stage {
    --u: calc(100cqw / 390);
    --set: calc(100cqw / 646);
    height: auto;
    display: flex;
    flex-direction: column;
    padding-top: calc(290 * var(--set));
    background: linear-gradient(#0b0509 22%, var(--floor-far) 34%, #0b0509 58%);
  }
  .velvet-set {
    left: calc(-162 * var(--set));
  }
  .velvet-room {
    mask: linear-gradient(#000 45%, transparent 62%);
  }
  .velvet-notice,
  .velvet-letter {
    display: none;
  }
  .velvet-form {
    position: relative;
    z-index: 1;
  }
  .velvet-showtimes {
    position: relative;
    inset: auto;
    width: auto;
    margin: 0 calc(16 * var(--u));
    transform: none;
  }
  .velvet-marquee {
    grid-template-columns: repeat(3, 1fr);
  }
  .velvet-time {
    padding: calc(12 * var(--u)) 0;
  }
  .velvet-house {
    position: relative;
    height: calc(262 * var(--u));
    margin-top: calc(18 * var(--u));
  }
  .velvet-seat {
    --w: calc(72 * var(--ms) * var(--u));
    left: calc(var(--mx) * var(--u) - var(--w) / 2);
    top: calc(var(--my) * var(--u) - var(--w) * 1.1667);
  }
  .velvet-plate {
    font-size: calc(var(--w) * 0.32);
  }
  .velvet-house .velvet-error:not(:empty) {
    top: calc(100 * var(--u));
  }
  .velvet-spill {
    left: 0;
    width: 100%;
    top: calc(170 * var(--u));
    height: calc(330 * var(--u));
  }
  .velvet-counter {
    position: relative;
    height: auto;
    padding: calc(8 * var(--u)) calc(10 * var(--u)) calc(14 * var(--u));
    grid-template-columns: repeat(2, 1fr);
    row-gap: calc(10 * var(--u));
  }
  .velvet-counter::before {
    inset: calc(70 * var(--u)) 0 0;
  }
  .velvet-counter::after {
    inset: calc(50 * var(--u)) 0 auto;
  }
  .velvet-snack-name {
    font-size: calc(14 * var(--u));
  }
  .velvet-dial {
    height: calc(40 * var(--u));
  }
  .velvet-dial button,
  .velvet-dial input {
    width: calc(42 * var(--u));
  }
  .velvet-machine {
    position: relative;
    inset: auto;
    width: auto;
    height: auto;
    margin: calc(12 * var(--u)) calc(14 * var(--u)) calc(18 * var(--u));
  }
  .velvet-readout small {
    font-size: calc(12 * var(--u));
  }
  .velvet-print {
    height: calc(48 * var(--u));
  }
  .velvet-counter,
  .velvet-machine {
    transition:
      transform 0.6s cubic-bezier(0.5, 0, 0.7, 0.4),
      opacity 0.5s;
  }
  .velvet-stage[data-booked='true'] .velvet-counter {
    transform: translateY(110%);
  }
  .velvet-stage[data-booked='true'] .velvet-machine {
    opacity: 0;
    transform: translateY(110%);
    transition-delay: 0.8s;
  }

  .velvet-booking {
    padding-top: calc(120 * var(--u));
    align-content: start;
  }
  .velvet-ticket {
    zoom: 0.58;
  }
}

@media (prefers-reduced-motion: reduce) {
  .velvet *,
  .velvet *::before,
  .velvet *::after,
  .velvet-stage {
    animation: none !important;
    transition: none !important;
  }
}
@media (forced-colors: active) {
  .velvet-seat[data-state='picked'] {
    outline: 3px solid Highlight;
  }
}
`;export{e as default};