var e=`.live-mount:has(.sp-stage) {
  padding: 0;
}

.sp-stage {
  --night: #0f2624;
  --brick: #17332f;
  --mortar: #0c1f1d;
  --steel: #6d1f1a;
  --steel-deep: #4b1310;
  --brass: #d3a046;
  --amber: #ffc766;
  --neon: #ff6a4d;
  --bone: #f3ead8;
  container-type: inline-size;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: 780px;
  border-radius: 18px;
  background:
    radial-gradient(60% 55% at 38% 42%, rgb(255 199 102 / 14%), transparent 70%),
    repeating-linear-gradient(0deg, transparent 0 25px, var(--mortar) 25px 28px), var(--brick);
  color: var(--bone);
  font-family: 'Avenir Next', Futura, 'Century Gothic', 'Trebuchet MS', sans-serif;
  font-size: 16px;
  line-height: 1.4;
}

.sp-stage::before {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    repeating-linear-gradient(90deg, transparent 0 81px, var(--mortar) 81px 84px) 0 0 / 100% 56px
      content-box,
    repeating-linear-gradient(90deg, transparent 0 81px, var(--mortar) 81px 84px) 42px 28px / 100%
      56px;
  mask: repeating-linear-gradient(0deg, #000 0 28px, transparent 28px 56px);
  content: '';
  opacity: 0.75;
}

.sp-stage p {
  margin: 0;
}

.sp-hidden {
  position: absolute;
  overflow: hidden;
  width: 1px;
  height: 1px;
  clip-path: inset(50%);
  white-space: nowrap;
}

.sp-form,
.sp-form > * {
  display: contents;
}

/* The elevated line */

.sp-line {
  position: absolute;
  inset: 0 0 auto;
  height: 92px;
  background: #0a1716;
}

.sp-girder {
  position: absolute;
  inset: 58px 0 0;
  border-block: 6px solid #060f0e;
  background:
    repeating-linear-gradient(56deg, transparent 0 34px, #060f0e 34px 40px),
    repeating-linear-gradient(-56deg, transparent 0 34px, #060f0e 34px 40px), #10211f;
  box-shadow: 0 14px 22px rgb(0 0 0 / 45%);
}

.sp-train {
  position: absolute;
  top: 10px;
  left: 0;
  width: 150%;
  height: 48px;
  border-radius: 8px;
  background:
    repeating-linear-gradient(90deg, var(--amber) 0 44px, transparent 44px 62px) 14px 11px / 100%
      19px no-repeat,
    repeating-linear-gradient(90deg, transparent 0 336px, #0a1716 336px 344px),
    #2c4a45;
  transform: translateX(-101%);
}

.sp-stage[data-train] .sp-train {
  animation: sp-train 3.2s linear;
}

.sp-stage[data-train] .sp-leaf {
  animation: sp-rattle 0.12s linear infinite;
}

.sp-stage[data-train]::after {
  position: absolute;
  inset: 92px 0 0;
  background: repeating-linear-gradient(
    100deg,
    rgb(255 199 102 / 13%) 0 70px,
    transparent 70px 120px
  );
  animation: sp-flicker 0.5s linear infinite;
  content: '';
  pointer-events: none;
}

@keyframes sp-train {
  from {
    transform: translateX(-101%);
  }

  to {
    transform: translateX(68%);
  }
}

@keyframes sp-rattle {
  25% {
    transform: translate(1px, -1px);
  }

  75% {
    transform: translate(-1px, 1px);
  }
}

@keyframes sp-flicker {
  to {
    background-position-x: 122px;
  }
}

/* The door */

.sp-door {
  position: absolute;
  bottom: 62px;
  left: 21cqw;
  z-index: 2;
  width: 340px;
  height: 566px;
  border: 14px solid #0a1a18;
  border-bottom: 0;
  background: #0a1a18;
  box-shadow: 0 0 0 3px #23443e;
  perspective: 1200px;
}

.sp-leaf {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  height: 100%;
  padding: 74px 22px 0;
  background:
    radial-gradient(circle at 12px 12px, #a5453b 0 3px, #350c0a 3.5px 5px, transparent 5.5px) 0 0 /
      24px 24px,
    linear-gradient(100deg, #7f2620, var(--steel) 40%, var(--steel-deep));
  transform-origin: left;
}

.sp-leaf::before {
  position: absolute;
  inset: 24px;
  background: linear-gradient(100deg, #842a23, var(--steel) 45%, #571713);
  box-shadow:
    inset 0 0 0 2px #3e0f0c,
    0 0 0 1px #93372e;
  content: '';
}

.sp-leaf > * {
  position: relative;
}

.sp-leaf::after {
  position: absolute;
  right: 34px;
  bottom: 34px;
  left: 34px;
  height: 58px;
  background: linear-gradient(100deg, #b98a38, #8d6526 60%, #6f4d1a);
  box-shadow: 0 0 0 2px #3e0f0c;
  content: '';
}

.sp-handle {
  position: absolute;
  right: 40px;
  bottom: 118px;
  width: 16px;
  height: 92px;
  border-radius: 8px;
  background: linear-gradient(90deg, #f0c878, var(--brass) 45%, #7b5519);
  box-shadow: 5px 7px 0 rgb(0 0 0 / 30%);
}

.sp-door[data-open] {
  background: var(--amber);
}

.sp-door[data-open] .sp-leaf {
  transform: rotateY(-74deg);
  animation: sp-swing 1.5s cubic-bezier(0.3, 0, 0.2, 1);
}

@keyframes sp-swing {
  0%,
  22% {
    transform: rotateY(0);
  }
}

.sp-inside {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.sp-warm {
  fill: #d9822b;
}

.sp-curtain {
  fill: #8e2a1c;
}

.sp-lamp {
  fill: #ffe3a3;
}

.sp-shadow {
  fill: #5a1a10;
}

.sp-band {
  fill: #4b1810;
}

.sp-tables {
  fill: #2e0f0a;
}

/* His eyes */

.sp-slot {
  --lid: 0px;
  --low: 0px;
  --brow: 0deg;
  --drop: 0px;
  --down: 0px;
  --shut: -88%;
  overflow: hidden;
  width: 224px;
  height: 66px;
  border: 6px solid #2c0b09;
  background: #1a0a07;
  box-shadow:
    0 0 0 2px #a5453b,
    inset 0 8px 14px rgb(0 0 0 / 60%);
}

.sp-eyes {
  display: block;
  width: 100%;
  height: 100%;
}

.sp-face {
  fill: #8a5535;
}

.sp-nose {
  fill: none;
  stroke: #6b3d24;
  stroke-width: 3;
}

.sp-white {
  fill: #f6ecd9;
}

.sp-iris {
  fill: #51331c;
}

.sp-pupil {
  fill: #130a05;
}

.sp-glint {
  fill: #fff5dc;
}

.sp-lid {
  fill: #7a4729;
  transition: transform 0.24s ease-out;
}

.sp-lid-top {
  transform: translateY(var(--lid));
}

.sp-lid-low {
  transform: translateY(var(--low));
}

.sp-lash {
  fill: none;
  stroke: #2a130a;
  stroke-linecap: round;
  stroke-width: 3.5;
}

.sp-brow {
  fill: none;
  stroke: #21100a;
  stroke-linecap: round;
  stroke-width: 8;
  transform: translateY(var(--drop)) rotate(var(--brow));
  transition: transform 0.24s ease-out;
}

.sp-look {
  transform: translate(calc(var(--look) * 5px), var(--down));
  transition: transform 0.18s ease-out;
}

.sp-shutter {
  position: absolute;
  inset: 0;
  border-bottom: 5px solid #2c0b09;
  background: linear-gradient(#5b1814, #7a251f);
  transform: translateY(var(--shut));
  transition: transform 0.28s cubic-bezier(0.3, 0, 0.1, 1);
}

.sp-slot[data-mood='waiting'] {
  --lid: 9px;
  --down: 4px;
}

.sp-slot[data-mood='waiting'] .sp-blink {
  animation: sp-blink 4.6s infinite;
}

.sp-slot[data-mood='reading'] {
  --lid: 13px;
  --down: 7px;
}

.sp-slot[data-mood='reading'] .sp-look {
  animation: sp-read 0.9s ease-in-out infinite alternate;
}

.sp-slot[data-mood='deaf'] {
  --lid: -2px;
  --down: -7px;
  --drop: -3px;
}

.sp-slot[data-mood='cross'] {
  --lid: 14px;
  --low: -5px;
  --brow: 14deg;
  --drop: 7px;
  --shut: -62%;
}

.sp-slot[data-mood='glad'] {
  --lid: 5px;
  --low: -10px;
  --drop: -4px;
}

@keyframes sp-blink {
  0%,
  93%,
  100% {
    transform: scaleY(1);
  }

  96% {
    transform: scaleY(0.08);
  }
}

@keyframes sp-read {
  from {
    transform: translate(-9px, 7px);
  }

  to {
    transform: translate(9px, 7px);
  }
}

/* The five letters */

.sp-cells {
  display: flex;
  gap: 7px;
  margin-top: 34px;
}

.sp-cells > * {
  display: grid;
  box-sizing: border-box;
  width: 45px;
  height: 58px;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 3px;
  background: linear-gradient(160deg, #efc777, var(--brass) 45%, #a87527);
  box-shadow:
    inset 0 0 0 3px #a87527,
    0 4px 0 #3a0e0b;
  color: #2b1405;
  font:
    700 29px/1 Rockwell,
    'Roboto Slab',
    'Bookman Old Style',
    Georgia,
    serif;
  text-align: center;
  text-transform: uppercase;
}

.sp-cells > input:not([data-full]) {
  background: linear-gradient(160deg, #8d6526, #6f4d1a);
}

.sp-cells > input:focus-visible {
  outline: 3px solid var(--bone);
  outline-offset: 2px;
}

.sp-says {
  display: grid;
  box-sizing: border-box;
  width: 100%;
  min-height: 74px;
  margin-top: 24px;
  padding: 0 10px;
  place-items: start center;
  font-size: 19px;
  font-style: italic;
  line-height: 1.3;
  text-align: center;
  text-wrap: balance;
}

.sp-refusal {
  padding: 8px 14px;
  border-radius: 3px;
  background: var(--bone);
  color: #7a120b;
  font-style: normal;
  font-weight: 600;
}

/* The sign across the street */

.sp-sign {
  position: absolute;
  top: 142px;
  right: 4cqw;
  z-index: 1;
  padding: 18px 26px 20px;
  border: 5px solid #0a1a18;
  background: #0d201e;
  box-shadow:
    0 0 70px rgb(255 106 77 / 22%),
    10px 12px 0 rgb(0 0 0 / 25%);
}

.sp-sign::before,
.sp-sign::after {
  position: absolute;
  bottom: 100%;
  width: 5px;
  height: 46px;
  background: #0a1a18;
  content: '';
}

.sp-sign::before {
  left: 40px;
}

.sp-sign::after {
  right: 40px;
}

.sp-tubes {
  font:
    400 34px/1.24 'Gill Sans',
    'Avenir Next Condensed',
    'Arial Narrow',
    sans-serif;
  letter-spacing: 0.06em;
  text-align: center;
  white-space: nowrap;
}

.sp-tubes span {
  color: #38544f;
}

.sp-tubes span[data-lit] {
  color: #ffd9cd;
  text-shadow:
    0 0 3px #ff8f76,
    0 0 14px var(--neon),
    0 0 34px var(--neon);
}

/* The party, on the wall */

.sp-party svg {
  position: absolute;
  bottom: 60px;
  height: 400px;
  fill: #050f0e;
  opacity: 0;
  transform: translateY(18px);
  transition:
    opacity 0.35s ease-out,
    transform 0.35s ease-out;
}

.sp-party svg[data-here] {
  opacity: 0.52;
  transform: none;
}

.sp-party svg:nth-child(1) {
  left: 1.5cqw;
}

.sp-party svg:nth-child(2) {
  left: calc(21cqw + 314px);
  height: 350px;
}

.sp-party svg:nth-child(3) {
  left: calc(21cqw - 132px);
  height: 330px;
}

.sp-party svg:nth-child(4) {
  left: calc(21cqw - 284px);
  height: 290px;
}

.sp-street {
  position: absolute;
  inset: auto 0 0;
  height: 62px;
  border-top: 4px solid #0a1a18;
  background:
    radial-gradient(220px 40px at 78% 40%, rgb(255 106 77 / 30%), transparent),
    linear-gradient(#1c3431, #0f211f);
}

.sp-stage[data-inside] .sp-street {
  background:
    radial-gradient(340px 60px at 38% 0, rgb(255 199 102 / 75%), transparent),
    linear-gradient(#1c3431, #0f211f);
}

/* The card in your hand */

.sp-card {
  position: absolute;
  right: 4cqw;
  bottom: 176px;
  z-index: 3;
  display: grid;
  gap: 16px;
  box-sizing: border-box;
  width: 340px;
  padding: 24px 26px 20px;
  background: var(--bone);
  color: #2a1a10;
}

.sp-foot {
  position: absolute;
  right: 4cqw;
  bottom: 30px;
  z-index: 3;
  display: grid;
  gap: 14px;
  box-sizing: border-box;
  width: 340px;
  height: 146px;
  align-content: space-between;
  padding: 0 26px 24px;
  background: var(--bone);
  color: #5b4433;
  font-size: 14.5px;
}

.sp-label {
  display: block;
  margin-bottom: 4px;
  color: #5b4433;
  font-size: 14.5px;
}

.sp-pen {
  box-sizing: border-box;
  width: 100%;
  min-height: 42px;
  padding: 4px 0;
  border: 0;
  border-bottom: 2px solid #2a1a10;
  border-radius: 0;
  background: none;
  color: #2a1a10;
  font:
    500 23px/1.2 Rockwell,
    'Roboto Slab',
    'Bookman Old Style',
    Georgia,
    serif;
}

.sp-pen:focus-visible {
  outline: 0;
  box-shadow: 0 3px 0 #a5281d;
}

.sp-hats {
  display: flex;
  gap: 4px;
}

.sp-hats label {
  display: grid;
  width: 58px;
  height: 46px;
  cursor: pointer;
  place-items: center;
}

.sp-hats input {
  position: absolute;
  opacity: 0;
}

.sp-hats svg {
  width: 46px;
  fill: #d8c8ab;
  transition: fill 0.15s;
}

.sp-hats [data-on] svg {
  fill: #2a1a10;
}

.sp-hats label:has(input:focus-visible) {
  outline: 3px solid #a5281d;
}

.sp-error {
  margin: 6px 0 0;
  color: #a5281d;
  font-size: 14.5px;
  font-weight: 600;
}

.sp-go {
  min-height: 48px;
  padding: 0 22px;
  border: 0;
  border-radius: 3px;
  background: #a5281d;
  color: #fff6e6;
  cursor: pointer;
  font: inherit;
  font-size: 17px;
  font-weight: 600;
}

.sp-go:hover {
  background: #8c1d14;
}

.sp-go:focus-visible {
  outline: 3px solid #2a1a10;
  outline-offset: 2px;
}

.sp-go[aria-disabled] {
  background: #6d5a4a;
  cursor: progress;
}

.sp-ticket {
  position: absolute;
  right: 4cqw;
  bottom: 60px;
  z-index: 3;
  display: grid;
  gap: 14px;
  box-sizing: border-box;
  width: 340px;
  padding: 26px;
  background: var(--bone);
  color: #2a1a10;
  outline: 0;
  animation: sp-hand 0.5s 0.9s ease-out backwards;
}

.sp-welcome {
  font:
    600 29px/1.15 Rockwell,
    'Roboto Slab',
    'Bookman Old Style',
    Georgia,
    serif;
  overflow-wrap: anywhere;
}

@keyframes sp-hand {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

@container (max-width: 760px) {
  .sp-line {
    height: 62px;
  }

  .sp-girder {
    inset: 40px 0 0;
  }

  .sp-train {
    top: 5px;
    height: 36px;
    background-size:
      100% 14px,
      auto;
  }

  .sp-sign {
    top: 80px;
    right: auto;
    left: 50%;
    padding: 10px 16px 12px;
    transform: translateX(-50%);
  }

  .sp-sign::before,
  .sp-sign::after {
    height: 18px;
  }

  .sp-tubes {
    font-size: 27px;
  }

  .sp-door {
    top: 190px;
    bottom: auto;
    left: 50%;
    width: 304px;
    height: 372px;
    margin-left: -152px;
    border-width: 10px;
  }

  .sp-leaf {
    padding: 38px 16px 0;
  }

  .sp-leaf::before {
    inset: 18px;
  }

  .sp-handle {
    right: 30px;
    bottom: 62px;
    height: 44px;
  }

  .sp-leaf::after {
    right: 26px;
    bottom: 26px;
    left: 26px;
    height: 26px;
  }

  .sp-cells {
    gap: 5px;
    margin-top: 24px;
  }

  .sp-says {
    margin-top: 18px;
    font-size: 17px;
  }

  .sp-party svg {
    top: 262px;
    bottom: auto;
    height: 300px;
  }

  .sp-party svg:nth-child(1) {
    left: -96px;
  }

  .sp-party svg:nth-child(2) {
    right: -98px;
    left: auto;
  }

  .sp-party svg:nth-child(3) {
    top: 330px;
    left: -76px;
    height: 232px;
  }

  .sp-party svg:nth-child(4) {
    top: 340px;
    right: -78px;
    left: auto;
    height: 222px;
  }

  .sp-street {
    top: 562px;
    height: auto;
  }

  .sp-stage {
    display: block;
  }

  .sp-card,
  .sp-foot,
  .sp-ticket {
    position: relative;
    right: auto;
    bottom: auto;
    width: auto;
    margin: 0 16px;
  }

  .sp-card,
  .sp-ticket {
    margin-top: 590px;
  }

  .sp-foot {
    height: auto;
    margin-bottom: 20px;
  }

  .sp-foot p {
    margin-top: 0;
  }

  .sp-ticket {
    margin-bottom: 40px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sp-stage,
  .sp-stage *,
  .sp-stage::after {
    transition: none !important;
    animation: none !important;
  }

  .sp-stage[data-train] .sp-train {
    transform: translateX(-10%);
  }
}
`;export{e as default};