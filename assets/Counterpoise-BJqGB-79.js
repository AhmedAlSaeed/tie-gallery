var e=`.cp-stage {
  --wall: #b5c7cb;
  --wall-low: #93a9b0;
  --ink: #16191d;
  --tin: #e0341d;
  --paper: #fbfaf4;
  --glass: #1e54c4;
  --brass: #eaa711;
  --card: #fbfaf4;
  --focus: #16191d;
  --alarm: #a01906;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  container: cp-room / inline-size;
  border-radius: 26px;
  color: var(--ink);
  background: linear-gradient(var(--wall), var(--wall-low));
  font-family: 'Gill Sans', 'Gill Sans MT', Cabin, 'Trebuchet MS', 'Lato', sans-serif;
  transition: background-color 900ms ease-out;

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

  &.cp-stage :is(button, .cp-title):focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 3px;
  }
}

.cp-room {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: radial-gradient(62cqw 56cqw at 40% 36%, #2c5563, #0b222c 100%);
    opacity: 0;
    transition: opacity 1200ms ease-out;
  }
}

.cp-light {
  position: absolute;
  inset: -6% -4% 0 34%;
  background:
    linear-gradient(90deg, #0000 47.6%, var(--wall-low) 47.6% 50.4%, #0000 50.4%),
    linear-gradient(#0000 48.6%, var(--wall-low) 48.6% 51%, #0000 51%),
    linear-gradient(100deg, #f3f5e8e0, #dfe9e4b0);
  opacity: 0.62;
  transform: skewX(-17deg) scale(0.74, 0.78);
  transition: opacity 1200ms ease-out;
}

.cp-air {
  position: absolute;
  inset: 0 0 auto;
  z-index: 2;
  width: 100%;
  overflow: visible;
}

.cp-thread {
  fill: none;
  stroke: var(--ink);
  stroke-width: 1.1;
}

.cp-rod {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4.4;
  stroke-linecap: round;
}

.cp-loop {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
}

.cp-hook {
  fill: none;
  stroke: var(--ink);
  stroke-width: 1.1;
}

.cp-stage [data-stuff='tin'] {
  --body: var(--tin);
  --mark: #7c1408;
}

.cp-stage [data-stuff='paper'] {
  --body: var(--paper);
  --mark: #a9b0ac;
}

.cp-stage [data-stuff='glass'] {
  --body: var(--glass);
  --mark: #cfe0ff;
}

.cp-stage [data-stuff='brass'] {
  --body: var(--brass);
  --mark: #fbe3a0;
}

.cp-body {
  fill: var(--body);
}

.cp-mark {
  fill: none;
  stroke: var(--mark);
  stroke-width: 0.06;
  stroke-linecap: round;
}

.cp-real [data-stuff='glass'] .cp-body {
  fill-opacity: 0.86;
}

.cp-shade {
  opacity: 0.17;

  & .cp-body {
    fill: var(--ink);
  }

  & [data-stuff='glass'] .cp-body {
    fill: var(--glass);
  }

  & .cp-mark {
    display: none;
  }
}

.cp-form,
.cp-hung {
  position: relative;
  min-height: 70cqw;

  & legend,
  & .cp-label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}

.cp-error:empty {
  display: none;
}

.cp-piece,
.cp-stuffs,
.cp-slide {
  position: absolute;
  top: 0;
  left: 0;
  transform: translate(var(--x), var(--y));
}

.cp-piece {
  width: 0;
  height: 0;
  z-index: 2;
}

.cp-piece:has(.cp-error) {
  z-index: 5;
}

.cp-grip {
  --reach: max(var(--size), 23px);
  position: absolute;
  inset: calc(var(--reach) * -1);
  border-radius: 50%;
  cursor: ns-resize;
  touch-action: none;

  & input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    pointer-events: none;
  }

  &:has(:focus-visible) {
    outline: 3px solid var(--focus);
    outline-offset: 4px;
  }
}

.cp-weight {
  position: absolute;
  top: calc(max(var(--size), 23px) + 3px);
  left: 0;
  padding: 1px 6px;
  background: var(--card);
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
  white-space: nowrap;
  transform: translateX(-50%);
  pointer-events: none;
}

.cp-trouble {
  position: absolute;
  top: var(--dy);
  left: var(--dx);
  z-index: 6;
  width: 200px;
  transform: translateX(-50%);
}

.cp-tip {
  --tag: 154px;
  --gap: 10px;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 3;
  width: var(--tag);
  transform: translate(
      clamp(4px, calc(var(--x) + var(--gap)), calc(100cqw - var(--tag) - 4px)),
      calc(var(--y) - 6px)
    )
    translateY(-100%);
  pointer-events: none;

  &[data-low='left'] {
    transform: translate(
        clamp(4px, calc(var(--x) - var(--tag) - var(--gap)), calc(100cqw - var(--tag) - 4px)),
        calc(var(--y) - 6px)
      )
      translateY(-100%);
  }

  & .cp-error {
    padding: 4px 9px;
    white-space: nowrap;
  }
}

.cp-stuffs {
  z-index: 4;
  opacity: 0;
  pointer-events: none;
  transition: opacity 140ms ease-out;

  & [role='radiogroup'] {
    display: flex;
  }

  & label {
    position: relative;
    display: grid;
    width: 40px;
    height: 40px;
    place-items: center;
    border-radius: 10px;
    cursor: pointer;
  }

  & label[data-on] {
    background: #47535a;
  }

  & label:has(:focus-visible) {
    outline: 3px solid #fff;
    outline-offset: -3px;
  }

  & input {
    position: absolute;
    inset: 0;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  & svg {
    width: 27px;
    height: 27px;
  }

  &[data-active] {
    opacity: 1;
    pointer-events: auto;
  }
}

.cp-pill {
  position: absolute;
  top: var(--dy);
  left: var(--dx);
  display: flex;
  padding: 4px;
  border-radius: 14px;
  background: #16191d;
  transform: translateX(-50%);
}

.cp-snip {
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  margin-left: 4px;
  border: 0;
  border-radius: 10px;
  background: none;

  &:hover {
    background: #47535a;
  }

  &.cp-snip:focus-visible {
    outline-color: #fff;
    outline-offset: -3px;
  }

  & svg {
    width: 20px;
    height: 20px;
    fill: none;
    stroke: #fff;
    stroke-width: 1.4;
    stroke-linecap: round;
  }
}

.cp-slide {
  z-index: 1;
  width: 0;
  height: 0;
  transform: translate(var(--x), var(--y)) rotate(var(--turn));
  cursor: ew-resize;
  touch-action: none;

  &::before {
    content: '';
    position: absolute;
    left: calc(var(--left) * -1);
    top: -20px;
    width: var(--wide);
    height: 40px;
    border-radius: 20px;
  }

  &:has(:focus-visible)::before {
    outline: 3px solid var(--focus);
    outline-offset: 1px;
  }

  & input {
    position: absolute;
    left: calc(var(--left) * -1);
    top: -20px;
    width: var(--wide);
    height: 40px;
    margin: 0;
    opacity: 0;
    pointer-events: none;
  }
}

.cp-error {
  margin: 0;
  padding: 7px 11px;
  border-radius: 4px;
  background: var(--alarm);
  color: #fff;
  font-size: 15px;
  line-height: 1.3;
}

.cp-form :has(.cp-arms) > .cp-error {
  position: absolute;
  left: 4cqw;
  bottom: calc(4cqw + 122px);
  width: 270px;
}

.cp-more {
  position: absolute;
  left: 4cqw;
  bottom: 4cqw;
  display: grid;
  width: 270px;
  justify-items: start;
  gap: 14px;
  font-size: 16px;
  line-height: 1.35;

  & button {
    min-height: 46px;
    padding: 0 18px;
    border: 2px solid var(--ink);
    border-radius: 23px;
    background: transparent;
    font-weight: 600;
  }

  & button:hover:not([aria-disabled]) {
    background: var(--ink);
    color: var(--card);
  }

  & button[aria-disabled] {
    border-style: dashed;
    cursor: default;
  }
}

.cp-card {
  position: absolute;
  right: 4cqw;
  bottom: calc(4cqw + 112px);
  width: 250px;
  padding: 20px 20px 0;
  background: var(--card);
}

.cp-done {
  position: absolute;
  right: 4cqw;
  bottom: 4cqw;
  display: grid;
  width: 250px;
  height: 112px;
  align-content: end;
  gap: 12px;
  padding: 12px 20px 20px;
  background: var(--card);
  box-shadow: 10px 16px 26px -14px #16191d80;
}

.cp-title {
  width: 100%;
  padding: 4px 0;
  border: 0;
  border-bottom: 2px solid var(--ink);
  border-radius: 0;
  background: none;
  font-size: 25px;
  line-height: 1.2;
  font-style: italic;

  &::placeholder {
    color: #5e676b;
    opacity: 1;
  }
}

.cp-card .cp-error {
  margin-top: 8px;
}

.cp-said,
.cp-facts {
  font-size: 16px;
  line-height: 1.35;
}

.cp-go {
  min-height: 46px;
  border: 0;
  border-radius: 23px;
  background: var(--tin);
  color: #fff;
  font-size: 17px;
  font-weight: 700;

  &:hover {
    background: #bb2612;
  }

  &:active {
    transform: scale(0.98);
  }
}

.cp-stage[data-hung] {
  & .cp-room::before {
    opacity: 1;
  }

  & :is(.cp-real, .cp-hook) {
    --ink: #e8efe9;
  }

  & .cp-shade {
    --ink: #04141b;
    opacity: 0.34;
  }

  & .cp-light {
    opacity: 0.12;
  }

  & .cp-card {
    bottom: 4cqw;
    display: grid;
    gap: 12px;
    padding-bottom: 20px;
  }

  & p.cp-title {
    border: 0;
  }
}

@container cp-room (width < 640px) {
  .cp-form,
  .cp-hung {
    min-height: 0;
    padding: 128cqw 16px 20px;
  }

  .cp-more,
  .cp-card,
  .cp-done,
  .cp-form :has(.cp-arms) > .cp-error {
    position: static;
    width: 100%;
  }

  .cp-more {
    margin-bottom: 16px;
  }

  .cp-done {
    height: auto;
  }

  .cp-trouble {
    width: 150px;
  }

  .cp-tip {
    --tag: 134px;
    --gap: 34px;

    & .cp-error {
      padding: 4px 7px;
      font-size: 13px;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .cp-stage,
  .cp-stage * {
    transition: none;
  }
}
`;export{e as default};