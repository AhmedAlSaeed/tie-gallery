var e=`.pp-stage {
  --plum: #34062a;
  --cream: #fff3dc;
  --loud:
    Impact, Haettenschweiler, 'Avenir Next Condensed', 'Arial Narrow', 'Nimbus Sans Narrow',
    sans-serif-condensed, sans-serif;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  container-type: inline-size;
  height: 690px;
  border-radius: 26px;
  background: #ff2f6d;
  color: var(--plum);
  font-family: var(--loud);
  font-weight: 700;
  user-select: none;

  & :focus-visible {
    outline: 4px solid var(--plum);
    outline-offset: 3px;
    box-shadow: 0 0 0 3px #fff;
  }
  & .pp-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    margin: 0;
  }
  & .pp-rays,
  & .pp-disc,
  & .pp-counter {
    position: absolute;
    z-index: -1;
  }
  & .pp-rays {
    inset: 0;
    background: repeating-conic-gradient(
      from 3deg at 41.5% 62%,
      #ff4c82 0 7.5deg,
      #ff2f6d 7.5deg 15deg
    );
  }
  & .pp-disc {
    left: 41.5%;
    top: 62%;
    width: 520px;
    aspect-ratio: 1;
    border-radius: 50%;
    translate: -50% -50%;
    background: #ffc91f;
  }
  & .pp-counter {
    inset: auto 0 0;
    height: 74px;
    background: linear-gradient(#fff 0 6px, #ffe9c4 6px 26px, #ffd48c);
  }
  & .pp-form {
    height: 100%;
  }

  & .pp-name {
    position: absolute;
    inset: 4px 26px auto;
    z-index: 1;
  }
  & .pp-poster {
    display: block;
    width: 100%;
    height: 176px;
    padding: 18px 0 0;
    border: 0;
    border-radius: 12px;
    background: none;
    color: var(--cream);
    text-align: center;
    text-transform: uppercase;
    font: 700 min(160px, calc(92cqw / (var(--letters) * 0.55))) / 158px var(--loud);
    letter-spacing: -0.025em;
    text-shadow: 0 5px 0 var(--plum);
    user-select: text;
  }
  & .pp-title > svg {
    position: absolute;
    right: 0;
    bottom: 6px;
    width: 30px;
    padding: 5px;
    border-radius: 50%;
    background: var(--plum);
    fill: none;
    stroke: var(--cream);
    stroke-width: 2.6;
    stroke-linejoin: round;
    pointer-events: none;
  }
  & .pp-poster::placeholder {
    color: #ffd0dd;
  }
  & .pp-poster::selection {
    background: var(--plum);
  }
  & .pp-poster:hover {
    background: #34062a1f;
  }
  & .pp-poster:focus-visible {
    outline: 4px dashed var(--cream);
    outline-offset: -4px;
    box-shadow: none;
  }
  & [data-invalid='false'] > .pp-error {
    display: none;
  }
  & .pp-error {
    margin: 0;
    padding: 8px 14px;
    border-radius: 8px;
    background: var(--plum);
    color: #fff;
    font:
      700 17px/1.25 ui-sans-serif,
      system-ui,
      sans-serif;
    width: max-content;
    max-width: 260px;
  }
  & .pp-name .pp-error {
    margin: 2px auto 0;
  }

  & .pp-machine {
    position: absolute;
    left: 41.5%;
    bottom: 18px;
    width: 382px;
    height: 535px;
    margin-left: -191px;
    z-index: 2;
  }
  & .pp-blender {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }
  & .pp-grab {
    pointer-events: auto;
    cursor: ns-resize;
    touch-action: none;
  }
  & .pp-mark {
    font: 700 17px/1 var(--loud);
    fill: var(--plum);
    stroke: none;
  }
  & .pp-leads {
    transition: opacity 0.25s;
  }
  &:is([data-phase='spinning'], [data-phase='pouring'], [data-phase='poured']) .pp-leads {
    opacity: 0;
  }
  & .pp-drip {
    animation: pp-drip 1.6s ease-in-out infinite alternate;
    transform-origin: 200px 60px;
  }
  & .pp-tag {
    position: absolute;
    left: -196px;
    top: calc(var(--at) / 560 * 100%);
    width: 198px;
    height: 54px;
    margin-top: -27px;
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 0 12px 0 9px;
    border-radius: 14px;
    background: var(--tag);
    color: var(--tag-ink);
    box-shadow:
      inset 0 0 0 3px var(--plum),
      inset 0 7px 0 #ffffff4d,
      0 5px 0 var(--plum);
    cursor: ns-resize;
    touch-action: none;
    transition: rotate 0.25s cubic-bezier(0.3, 1.8, 0.5, 1);
  }
  & .pp-tag:hover {
    rotate: -2deg;
  }
  & .pp-tag > svg:first-child {
    width: 38px;
    flex: none;
    filter: drop-shadow(0 2px 0 #34062a55);
  }
  & .pp-tag span {
    flex: 1;
    display: flex;
    align-items: baseline;
    gap: 7px;
    white-space: nowrap;
  }
  & .pp-tag b {
    font-size: 33px;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  & .pp-tag small {
    font-size: 18px;
  }
  & .pp-tug {
    width: 12px;
    fill: none;
    stroke: currentColor;
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  & .pp-oat .pp-error {
    position: absolute;
    left: -196px;
    top: -6px;
    z-index: 6;
  }

  & .pp-blend {
    position: absolute;
    left: 41.5%;
    bottom: 46px;
    z-index: 3;
    width: 102px;
    height: 102px;
    margin-left: -51px;
    border: 5px solid var(--cream);
    border-radius: 50%;
    background: radial-gradient(circle at 36% 26%, #ff8fb1 0, #ff2f6d 42%, #c3083f);
    color: #fff;
    font: 700 27px/1 var(--loud);
    text-transform: uppercase;
    cursor: pointer;
    box-shadow:
      0 0 0 5px var(--plum),
      0 9px 0 4px #1b0214;
    transition: transform 0.12s;
  }
  & .pp-blend:hover {
    filter: brightness(1.08);
  }
  & .pp-blend:active,
  & .pp-blend:disabled {
    transform: translateY(4px);
    box-shadow:
      0 0 0 5px var(--plum),
      0 4px 0 4px #1b0214;
  }
  & .pp-blend:disabled {
    cursor: progress;
  }

  & .pp-burst {
    position: absolute;
    right: 5%;
    top: 178px;
    width: 206px;
    height: 206px;
    display: grid;
    place-items: center;
    rotate: 8deg;
  }
  & .pp-burst svg {
    position: absolute;
    inset: 0;
    fill: var(--plum);
    animation: pp-turn 40s linear infinite;
  }
  & .pp-burst p {
    position: relative;
    margin: 0;
    text-align: center;
    color: var(--cream);
    font-size: 22px;
    line-height: 1.1;
  }
  & .pp-burst b {
    font-size: 66px;
    line-height: 0.95;
    letter-spacing: -0.03em;
    color: #ffc91f;
    font-variant-numeric: tabular-nums;
  }
  & .pp-burst span {
    display: block;
  }

  & .pp-glasses {
    position: absolute;
    right: 2.2%;
    bottom: 26px;
    width: 366px;
    overflow: visible;
    z-index: 3;
    pointer-events: none;
  }
  & .pp-glass {
    transition:
      transform 0.45s cubic-bezier(0.3, 1.6, 0.5, 1),
      opacity 0.2s;
    transform-origin: 58px 200px;
  }
  & .pp-glass[data-off] {
    transform: scale(0.4);
    opacity: 0;
  }
  & .pp-sticker {
    font-family: var(--loud);
    font-weight: 700;
    fill: var(--cream);
  }

  &[data-resting='true'] * {
    animation-play-state: paused !important;
  }
}

@container (max-width: 900px) {
  .pp-stage .pp-machine,
  .pp-stage .pp-blend {
    left: 54%;
  }
  .pp-stage .pp-burst {
    right: 1%;
    width: 160px;
    height: 160px;
  }
  .pp-stage .pp-burst b {
    font-size: 48px;
  }
  .pp-stage .pp-burst p {
    font-size: 17px;
  }
  .pp-stage .pp-glasses {
    width: 190px;
  }
}
@media (max-width: 860px) {
  .pp-stage {
    height: 860px;
  }
}
@container (max-width: 640px) {
  .pp-stage .pp-rays {
    background: repeating-conic-gradient(
      from 3deg at 68% 46%,
      #ff4c82 0 7.5deg,
      #ff2f6d 7.5deg 15deg
    );
  }
  .pp-stage .pp-disc {
    left: 68%;
    top: 46%;
    width: 330px;
  }
  .pp-stage .pp-counter {
    height: 200px;
  }
  .pp-stage .pp-name {
    inset: 8px 12px auto;
  }
  .pp-stage .pp-poster {
    height: 98px;
    padding-top: 8px;
    line-height: 90px;
  }
  .pp-stage .pp-machine {
    left: auto;
    right: 4px;
    margin: 0;
    bottom: 236px;
    width: 250px;
    height: 350px;
  }
  .pp-stage .pp-tag {
    left: -88px;
    width: 104px;
    height: 40px;
    margin-top: -20px;
    gap: 4px;
    padding: 0 6px;
  }
  .pp-stage .pp-tag > svg:first-child {
    width: 26px;
  }
  .pp-stage .pp-tag b {
    font-size: 23px;
  }
  .pp-stage .pp-tag small,
  .pp-stage .pp-leads {
    display: none;
  }
  .pp-stage .pp-blend {
    left: auto;
    right: 94px;
    bottom: 254px;
    width: 70px;
    height: 70px;
    margin: 0;
    font-size: 19px;
    border-width: 4px;
  }
  .pp-stage .pp-burst {
    left: 8px;
    right: auto;
    top: 100px;
    width: 138px;
    height: 138px;
  }
  .pp-stage .pp-burst b {
    font-size: 40px;
  }
  .pp-stage .pp-burst p {
    font-size: 15px;
  }
  .pp-stage .pp-glasses {
    right: auto;
    left: 50%;
    translate: -50% 0;
    width: 330px;
    bottom: 24px;
  }
  .pp-stage .pp-oat .pp-error {
    left: -88px;
    top: -50px;
  }
}

@keyframes pp-turn {
  to {
    transform: rotate(360deg);
  }
}
@keyframes pp-drip {
  to {
    transform: scaleY(1.05);
  }
}
@media (prefers-reduced-motion: reduce) {
  .pp-stage * {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};