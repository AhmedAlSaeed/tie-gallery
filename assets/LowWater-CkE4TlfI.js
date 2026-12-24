var e=`.lw-stage {
  --night: #0b1a33;
  --dusk: #1d3f60;
  --rim: #c98b67;
  --lamp: #ffd27d;
  --moon: #f3ead2;
  --shade: #2b4465;
  --enamel: #0c2a3a;
  --enamel-line: #dfe8dc;
  --cream: #f4efdf;
  --mute: #b4c6cd;
  --sand: #d8bd8e;
  --alarm: #ffb59c;
  --cell: 62px;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  container: lw-shore / inline-size;
  min-height: 748px;
  border-radius: 26px;
  color: var(--cream);
  background: linear-gradient(var(--night), var(--dusk) 62%, var(--rim) 84%);
  font-family: Futura, 'Avenir Next', 'Century Gothic', 'URW Gothic', Jost, 'Segoe UI', sans-serif;

  & *,
  & *::before,
  & *::after {
    box-sizing: border-box;
  }

  & p {
    margin: 0;
  }

  & :where(button, input) {
    font: inherit;
    color: inherit;
  }

  & :where(button) {
    cursor: pointer;
  }

  &.lw-stage :is(button, input):focus-visible {
    outline: 3px solid var(--lamp);
    outline-offset: 2px;
  }
}

.lw-world {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;

  & svg {
    position: absolute;
    display: block;
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(90% 70% at 62% 12%, #9fc3d655, #0000 70%);
    opacity: var(--lit);
    transition: opacity 600ms ease-out;
  }
}

.lw-stars {
  inset: 0 0 auto;
  width: 100%;
  height: 440px;
  fill: #dfeaf2;
  opacity: calc(0.8 - var(--lit) * 0.6);
  transition: opacity 600ms ease-out;
}

.lw-sea {
  inset: auto 0 0;
  width: 100%;
  height: 268px;
}

.lw-glint path {
  fill: none;
  stroke: #e9f0e2;
  stroke-width: 3;
  stroke-linecap: round;
}

.lw-glint {
  opacity: calc(var(--lit) * 0.5);
  transition: opacity 600ms ease-out;
}

.lw-flats {
  fill: #a98f68;
  transform: scale(calc(1 - var(--tide) * 0.42), calc(1 - var(--tide) * 0.75));
  transform-origin: 790px 122px;
  transition: transform 700ms cubic-bezier(0.3, 0.7, 0.2, 1);
}

.lw-road-bed {
  fill: #a98f68;
  opacity: calc(var(--dry) * 0.95);
  transition: opacity 500ms ease-out;
}

.lw-road {
  fill: #5d5a5c;
  opacity: calc(0.12 + var(--dry) * 0.88);
  transform: translateY(calc((1 - var(--dry)) * 7px));
  transition:
    opacity 500ms ease-out,
    transform 700ms cubic-bezier(0.3, 0.7, 0.2, 1);
}

.lw-foam {
  fill: none;
  stroke: #e4efe9;
  stroke-width: 2.5;
  stroke-linecap: round;
  opacity: calc((1 - var(--dry)) * 0.6);
  transition: opacity 500ms ease-out;
}

.lw-island {
  fill: #274238;
}

.lw-house {
  fill: #e9e1cd;

  & .lw-roof {
    fill: #6b3b35;
  }
}

.lw-pane {
  fill: #48545a;
  transition: fill 240ms ease-out;

  &[data-on] {
    fill: var(--lamp);
  }
}

.lw-tower,
.lw-lantern {
  fill: #ece6d6;
}

.lw-lantern {
  fill: var(--lamp);
}

.lw-band {
  fill: #b34a3c;
}

.lw-beam {
  opacity: calc(0.85 - var(--lit) * 0.35);
  transform-origin: 884px 31px;
}

.lw-dune {
  fill: #7f7257;
}

.lw-grass {
  fill: none;
  stroke: #4c5842;
  stroke-width: 3;
  stroke-linecap: round;
}

.lw-walkers {
  opacity: 0;
}

.lw-walker {
  opacity: 0;
  transform: translate(calc(660px - var(--at) * 26px), calc(128px + var(--at) * 5.5px));

  &[data-on] {
    opacity: 1;
  }
}

.lw-halo {
  fill: var(--lamp);
  opacity: 0.28;
}

.lw-flame {
  fill: #fff1cf;
}

.lw-world[data-crossed] .lw-walkers {
  opacity: 1;
}

.lw-form {
  display: grid;
  grid-template-columns: 308px minmax(0, 1fr);
  grid-template-rows: auto auto auto 1fr;
  grid-template-areas:
    'tide stay'
    'board stay'
    'leave stay'
    '. stay';
  column-gap: 34px;
  min-height: 748px;
  padding: 30px 34px 30px 30px;

  &::before {
    content: '';
    grid-area: 1 / 1 / 4 / 2;
    border: 2px solid var(--enamel-line);
    outline: 7px solid var(--enamel);
    border-radius: 6px;
    background: var(--enamel);
    box-shadow: 0 22px 40px #04101c66;
  }

  & [data-tie-layout],
  & [data-tie-node] {
    display: contents;
  }
}

.lw-tide {
  grid-area: tide;
  padding: 24px 24px 18px;
}

.lw-day {
  font-size: 30px;
  font-weight: 500;
  line-height: 1.12;
  text-wrap: balance;
}

.lw-tide .lw-day {
  min-height: 2.24em;
}

.lw-road-word {
  margin-block-start: 12px !important;
  color: var(--mute);
  font-size: 16px;

  &[data-dry] {
    color: var(--lamp);
  }
}

.lw-phase {
  color: var(--mute);
  font-size: 16px;
}

.lw-board {
  grid-area: board;
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin: 0 24px;
  padding-block: 18px;
  border-block: 1px solid #dfe8dc55;
}

.lw-label {
  display: block;
  margin-block-end: 5px;
  font-size: 15px;
}

.lw-error {
  margin-block-start: 6px;
  color: var(--alarm);
  font-size: 15px;
  line-height: 1.35;

  &:empty {
    display: none;
  }
}

.lw-pen {
  width: 100%;
  height: 44px;
  padding: 0 2px;
  border: 0;
  border-block-end: 2px solid var(--enamel-line);
  border-radius: 0;
  background: none;
  font-size: 20px;
}

.lw-step {
  display: grid;
  grid-template-columns: 44px 56px 44px;
  align-items: center;

  & button {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 2px solid var(--enamel-line);
    border-radius: 50%;
    background: none;

    &:disabled {
      cursor: default;
      opacity: 0.35;
    }

    &:active:not(:disabled) {
      background: #dfe8dc33;
    }
  }

  & svg {
    width: 16px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
  }
}

.lw-count {
  width: 100%;
  height: 44px;
  border: 0;
  background: none;
  font-size: 24px;
  font-variant-numeric: tabular-nums;
  text-align: center;
}

.lw-boat .lw-label {
  position: absolute;
  overflow: hidden;
  width: 1px;
  height: 1px;
  clip-path: inset(50%);
}

.lw-flag {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;

  & input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  &:has(input:focus-visible) {
    outline: 3px solid var(--lamp);
    outline-offset: 2px;
    border-radius: 4px;
  }

  & svg {
    width: 34px;
    fill: none;
    stroke: var(--enamel-line);
    stroke-width: 2;
    stroke-linejoin: round;
  }

  & .lw-cloth {
    transform: translateY(9px);
    transition: transform 320ms cubic-bezier(0.3, 0.7, 0.2, 1);
  }

  &[data-on] .lw-cloth {
    fill: var(--lamp);
    stroke: var(--lamp);
    transform: none;
  }
}

.lw-leave {
  grid-area: leave;
  padding: 18px 24px 24px;
}

.lw-packed {
  min-height: 2.6em;
  margin-block-end: 12px !important;
  color: var(--mute);
  font-size: 16px;
  line-height: 1.3;
}

.lw-go {
  width: 100%;
  min-height: 50px;
  padding: 10px 18px;
  border: 0;
  border-radius: 6px;
  background: var(--lamp);
  color: #2a1d06 !important;
  font-size: 18px;
  font-weight: 600;
  transition: background 160ms ease-out;

  &:hover {
    background: #ffe0a4;
  }

  &:active {
    background: #eebd62;
  }

  &:disabled {
    opacity: 0.6;
  }
}

.lw-stay {
  grid-area: stay;
  justify-self: center;
  width: min(100%, calc(var(--cell) * 7));

  & > .lw-label,
  & .lw-label {
    position: absolute;
    overflow: hidden;
    width: 1px;
    height: 1px;
    clip-path: inset(50%);
  }

  & .lw-error {
    margin-block-start: 0;
    padding-block-start: 4px;
    font-size: 16px;
    text-align: center;
    text-wrap: balance;
  }

  &:has([data-picking]) .lw-error,
  &:not(:has([data-picking])):has(.lw-error:not(:empty)) .lw-said {
    position: absolute;
    overflow: hidden;
    width: 1px;
    height: 1px;
    clip-path: inset(50%);
  }
}

.lw-month {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.lw-heading {
  font-size: 26px;
  font-weight: 500;
}

.lw-turn {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: none;

  &:hover:not(:disabled) {
    background: #ffffff1c;
  }

  &:disabled {
    cursor: default;
    opacity: 0.3;
  }

  & svg {
    width: 20px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
}

.lw-row {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
}

.lw-weekdays {
  padding-block: 8px 4px;
  color: var(--mute);
  font-size: 14px;
  text-align: center;
}

.lw-grid {
  min-height: calc(30px + var(--cell) * 6);
}

.lw-night {
  position: relative;
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 1px;
  height: var(--cell);
  padding: 0;
  border: 0;
  border-radius: 14px;
  background: none;

  &::before {
    content: '';
    position: absolute;
    inset: 4px 0;
    z-index: -1;
    background: #ffd27d3d;
    opacity: 0;
  }

  &[data-trail]::before {
    opacity: 1;
  }

  &[data-edge='start']::before {
    border-start-start-radius: 16px;
    border-end-start-radius: 16px;
  }

  &[data-edge='end']::before {
    border-start-end-radius: 16px;
    border-end-end-radius: 16px;
  }

  &[data-edge='both']::before {
    border-radius: 16px;
  }

  &[data-dry] .lw-number {
    color: var(--lamp);

    &::after {
      content: '';
      display: block;
      height: 2px;
      margin-block-start: 1px;
      border-radius: 2px;
      background: var(--lamp);
    }
  }

  &[aria-disabled] {
    cursor: not-allowed;

    & .lw-moon {
      opacity: 0.28;
    }

    & .lw-number {
      color: #93a9b8;
    }
  }

  &[data-taken] .lw-number {
    text-decoration: line-through;
  }

  &:hover:not([aria-disabled]) .lw-moon {
    transform: scale(1.14);
  }
}

.lw-moon {
  width: 32px;
  height: 32px;
  transition: transform 180ms ease-out;
}

.lw-moon-dark {
  fill: var(--shade);
  stroke: #7f9ab5;
  stroke-width: 0.9;
}

.lw-moon-lit {
  fill: var(--moon);
}

.lw-night[data-edge] .lw-moon-lit {
  fill: var(--lamp);
}

.lw-night[data-edge] .lw-moon-dark {
  stroke: var(--lamp);
  stroke-width: 1.4;
}

.lw-number {
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
}

.lw-said {
  min-height: 1.5em;
  padding-block-start: 4px;
  font-size: 16px;
  text-align: center;
}

.lw-card {
  position: relative;
  max-width: 560px;
  margin: 76px 0 0 56px;
  outline: none;

  & .lw-day {
    font-size: clamp(38px, 7cqi, 66px);
    line-height: 1.02;
  }

  & .lw-card-line {
    margin-block-start: 22px;
    color: var(--lamp);
    font-size: 24px;
    line-height: 1.3;
  }

  & .lw-card-small {
    max-width: 30em;
    margin-block: 10px 26px;
    font-size: 18px;
    line-height: 1.5;
  }

  & .lw-go {
    width: auto;
  }
}

@container lw-shore (width < 760px) {
  .lw-form {
    --cell: 50px;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto auto 190px auto auto;
    grid-template-areas:
      'tide'
      'stay'
      '.'
      'board'
      'leave';
    padding: 18px 16px 22px;

    &::before {
      grid-area: 4 / 1 / 6 / 2;
    }
  }

  .lw-tide {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 2px 12px;
    padding: 0 4px 10px;

    & .lw-day {
      grid-column: 1 / -1;
      min-height: 0;
      font-size: 26px;
    }

    & .lw-road-word {
      margin-block-start: 0 !important;
    }
  }

  .lw-heading {
    font-size: 21px;
  }

  .lw-moon {
    width: 27px;
    height: 27px;
  }

  .lw-board {
    border-block-start: 0;
  }

  .lw-sea {
    inset: 506px 0 auto auto;
    width: 780px;
    height: 203px;
  }

  .lw-world::after {
    content: '';
    position: absolute;
    inset: 708px 0 0;
    background: #123446;
  }

  .lw-card {
    margin: 40px 22px 0;
  }
}

@keyframes lw-cross {
  from {
    transform: translate(calc(250px - var(--at) * 26px), calc(214px + var(--at) * 3px));
  }
}

@media (prefers-reduced-motion: no-preference) {
  .lw-world[data-crossed] .lw-walker {
    animation: lw-cross 5200ms cubic-bezier(0.35, 0, 0.5, 1) backwards;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lw-stage *,
  .lw-stage *::before {
    transition: none !important;
  }
}
`;export{e as default};