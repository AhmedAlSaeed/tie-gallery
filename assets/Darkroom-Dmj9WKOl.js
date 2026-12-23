var e=`.dr-stage {
  --room: #150303;
  --ink: #0b0202;
  --text: #ffcdbf;
  --soft: #d9806c;
  --paper: #f3a593;
  --paper-edge: #b9604e;
  --glow: #ff4a2e;
  --tint: #ff5b45;
  --wire: #9b3323;
  --peg: #cf7150;
  --peg-shade: #8d3d27;
  --rim: #571009;
  --rim-lip: #8a2114;
  --liquid: #7c160d;
  --film: #230705;
  --shade: #3a0906;
  --dial: #2a0705;
  --chip: #2a0705;
  --jar: #2a0705;
  --jar-label: #6b1a10;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  container: dr-room / inline-size;
  min-height: 690px;
  border-radius: 26px;
  color: var(--text);
  background:
    radial-gradient(520px 420px at 12% -4%, #a3180cdd, #a3180c00 72%),
    radial-gradient(900px 500px at 50% 120%, #3c0905, #3c090500 70%), var(--room);
  font-family:
    'Avenir Next', Avenir, 'Century Gothic', 'URW Gothic', Futura, ui-sans-serif, sans-serif;
  transition:
    background-color 0.5s,
    color 0.5s;

  &[data-lit] {
    --room: #cdc5b6;
    --ink: #2a2420;
    --text: #2a2420;
    --soft: #4f463e;
    --paper: #fcf9f1;
    --paper-edge: #b9b0a0;
    --glow: #c22c1a;
    --tint: #ffffff;
    --wire: #5e554b;
    --peg: #dba76c;
    --peg-shade: #ae7c46;
    --rim: #8d969b;
    --rim-lip: #f1eee6;
    --liquid: #b9cbc7;
    --film: #2b211c;
    --shade: #7c2a20;
    --dial: #fcf9f1;
    --chip: #fcf9f1;
    --jar: #7b6a58;
    --jar-label: #f1eee6;
    background:
      radial-gradient(700px 480px at 88% -10%, #fffdf2, #fffdf200 70%),
      linear-gradient(#e6dfd1, #c2b9a8);
  }

  & :focus-visible {
    outline: 3px solid var(--text);
    outline-offset: 3px;
  }
  & .dr-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  & .dr-wall {
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
  }
  & .dr-safelight {
    position: absolute;
    left: 34px;
    top: 0;
    width: 150px;
    --shade: #3a0906;
  }
  & .dr-bulb {
    fill: var(--glow);
    filter: drop-shadow(0 0 22px var(--glow));
  }
  &[data-lit] .dr-bulb {
    fill: #5b1710;
    filter: none;
  }
  & .dr-shelf {
    position: absolute;
    left: 250px;
    top: 0;
    width: 300px;
  }
  & .dr-jars {
    fill: var(--jar);
  }
  & .dr-labels {
    fill: var(--jar-label);
  }
  & .dr-plank {
    fill: var(--ink);
  }

  & .dr-form {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr) 280px;
    grid-template-rows: 1fr auto auto;
    padding: 84px 0 20px;
  }
  & .dr-prints {
    grid-area: 1 / 1 / 4 / 3;
    min-width: 0;
  }
  & .dr-roll,
  & .dr-desk {
    grid-column: 2;
    position: relative;
    z-index: 2;
    margin-inline: 0 26px;
  }
  & .dr-roll {
    grid-row: 2;
    margin-bottom: 16px;
  }
  & .dr-roll::before {
    content: 'Roll';
    display: block;
    margin-bottom: 2px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--soft);
  }
  & .dr-desk {
    grid-row: 3;
  }

  & .dr-cord {
    position: absolute;
    top: 0;
    right: 40px;
    z-index: 4;
    display: grid;
    justify-items: center;
    width: 96px;
    cursor: pointer;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--soft);
  }
  & .dr-cord input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
  }
  & .dr-cord svg {
    width: 22px;
    height: 78px;
    transform-origin: 50% 0;
    transition: transform 0.35s cubic-bezier(0.3, 1.6, 0.5, 1);
  }
  & .dr-cord:active svg {
    transform: scaleY(1.12);
  }
  & .dr-cord:has(:focus-visible) svg {
    outline: 3px solid var(--text);
    outline-offset: 2px;
    border-radius: 8px;
  }
  & .dr-cord-line {
    stroke: var(--soft);
    stroke-width: 2.5;
  }
  & .dr-cord-knob {
    fill: var(--glow);
    stroke: var(--ink);
    stroke-width: 2.5;
  }

  & .dr-bench {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    margin: 0;
    padding: 0 18px;
    list-style: none;
  }
  & .dr-slot {
    --paper-wide: min(150px, 100cqw - 14px);
    position: relative;
    container-type: inline-size;
    height: 366px;
    background:
      linear-gradient(var(--wire) 0 0) 0 30px / 100% 3px no-repeat,
      linear-gradient(var(--rim-lip) 0 0) 0 256px / 100% 4px no-repeat,
      linear-gradient(#0005, #0000 34px) 0 260px / 100% 40px no-repeat,
      linear-gradient(var(--liquid) 0 0) 0 260px / 100% 84px no-repeat;
  }
  & .dr-slot::after {
    content: '';
    position: absolute;
    inset: 336px 0 auto;
    z-index: 3;
    height: 30px;
    background: linear-gradient(var(--rim-lip) 0 5px, var(--rim) 5px);
    box-shadow: 0 12px 16px #0008;
    pointer-events: none;
  }
  & .dr-slot:first-child::after {
    border-radius: 0 0 0 14px;
  }
  & .dr-slot:last-child::after {
    border-radius: 0 0 14px 0;
  }
  & .dr-slot::before {
    content: '';
    position: absolute;
    inset: 282px 12% auto 8%;
    height: 3px;
    border-radius: 3px;
    background: #fff;
    opacity: 0.16;
    animation: dr-ripple 5s ease-in-out infinite;
  }
  & .dr-slot:nth-child(even)::before {
    inset: 312px 6% auto 22%;
    animation-delay: -2.4s;
  }
  & .dr-slot:nth-child(2n) {
    --tilt: 2.2deg;
  }
  & .dr-slot:nth-child(3n) {
    --tilt: -1.4deg;
  }
  & .dr-peg {
    position: absolute;
    left: calc(50% - 9px);
    top: 16px;
    z-index: 2;
    width: 18px;
  }
  & .dr-free .dr-peg {
    opacity: 0.55;
  }
  & .dr-free::marker {
    content: '';
  }
  & .dr-free {
    background-image:
      linear-gradient(var(--wire) 0 0), linear-gradient(var(--rim-lip) 0 0),
      linear-gradient(#0005, #0000 34px), linear-gradient(var(--liquid) 0 0);
  }

  & .dr-paper {
    position: absolute;
    left: 50%;
    top: 40px;
    width: var(--paper-wide);
    aspect-ratio: 150 / 190;
    padding: 8px 8px 0;
    background: var(--paper);
    box-shadow:
      inset 0 0 0 1px var(--paper-edge),
      0 14px 22px #0007;
    transform-origin: 50% 0;
    transform: translate(-50%, 0) perspective(700px) rotateX(0deg) rotate(var(--tilt, -2deg));
    transition:
      transform 0.9s cubic-bezier(0.2, 0.9, 0.25, 1.12),
      background-color 0.5s;
  }
  & .dr-image {
    position: relative;
    display: block;
    aspect-ratio: 134 / 150;
    overflow: hidden;
    background: color-mix(in srgb, var(--paper) 86%, #fff);
  }
  & .dr-image img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(1) contrast(1.12);
    transition: opacity 0.3s linear;
  }
  & .dr-image::after {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--tint);
    mix-blend-mode: multiply;
  }
  & .dr-liquid {
    position: absolute;
    inset: 0;
    background: linear-gradient(115deg, #fff0 30%, #fff5 46%, #fff0 60%), var(--liquid);
    opacity: 0;
    transition: opacity 0.6s;
    pointer-events: none;
  }
  & .dr-sheet:not([data-phase='stored']) .dr-paper {
    transform: translate(-50%, 222px) perspective(900px) rotateX(69deg) rotate(0deg);
    box-shadow: inset 0 0 0 1px var(--paper-edge);
  }
  & .dr-sheet:not([data-phase='stored']) .dr-liquid {
    opacity: 0.42;
  }
  & .dr-sheet[data-phase='uploading'] img {
    opacity: var(--bath);
  }
  & .dr-sheet[data-phase='stopped'] img,
  & .dr-sheet[data-phase='blank'] img {
    opacity: 0.2;
  }
  & .dr-sheet[data-phase='failed'] .dr-paper {
    background: #2c2523;
  }
  & .dr-sheet[data-phase='failed'] img {
    opacity: 0.12;
  }
  & .dr-sheet[data-phase='stored'] .dr-paper {
    animation: dr-sway 6s ease-in-out infinite;
  }
  & .dr-sheet input[type='file'] {
    display: none;
  }

  & .dr-timer {
    position: absolute;
    inset: 54px 0 auto;
    display: grid;
    justify-items: center;
    gap: 10px;
  }
  & .dr-clock {
    position: relative;
    width: 88px;
    height: 88px;
    --ink: color-mix(in srgb, var(--text) 30%, #000);
  }
  & .dr-clock b {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    font-size: 22px;
    font-variant-numeric: tabular-nums;
  }
  & .dr-timer[data-spoiled] {
    top: 124px;
  }
  & .dr-fate {
    margin: 26px 0 0;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }
  & .dr-chip {
    min-height: 34px;
    padding: 0 14px;
    border: 2px solid var(--text);
    border-radius: 999px;
    background: var(--chip);
    color: var(--text);
    font: inherit;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
  }
  & .dr-chip:hover {
    background: var(--text);
    color: var(--chip);
  }

  & .dr-margin {
    position: absolute;
    left: 50%;
    top: calc(7px + var(--paper-wide) * 1.2667);
    z-index: 2;
    width: var(--paper-wide);
    transform: translateX(-50%) rotate(var(--tilt, -2deg));
    transform-origin: 50% calc(33px - var(--paper-wide) * 1.2667);
  }
  & .dr-tape {
    width: 100%;
    height: 30px;
    padding: 0 8px;
    border: 0;
    border-radius: 0;
    background: transparent;
    color: color-mix(in srgb, var(--ink) 78%, var(--paper));
    font:
      italic 600 14px/1 Georgia,
      'Times New Roman',
      serif;
    text-align: center;
    text-overflow: ellipsis;
  }
  & .dr-tape::placeholder {
    color: color-mix(in srgb, var(--ink) 40%, var(--paper));
  }
  & .dr-tape:focus-visible {
    outline-offset: -3px;
    outline-color: var(--ink);
  }
  & .dr-slot:has(.dr-sheet:not([data-phase='stored'])) .dr-margin {
    top: 208px;
    transform: translateX(-50%);
  }
  & .dr-slot:has(.dr-sheet:not([data-phase='stored'])) .dr-tape {
    background: color-mix(in srgb, var(--paper) 82%, var(--room));
    box-shadow: 0 4px 10px #0005;
  }
  & .dr-error {
    position: absolute;
    inset: 62px 6px auto;
    z-index: 4;
    margin: 0;
    padding: 5px 8px;
    border-radius: 8px;
    background: var(--text);
    color: var(--room);
    font-size: 12px;
    font-weight: 700;
    line-height: 1.25;
    text-align: center;
  }
  & .dr-margin .dr-error {
    inset: 34px 0 auto;
  }
  & .dr-unpeg {
    position: absolute;
    left: calc(50% + var(--paper-wide) / 2 - 16px);
    top: 30px;
    z-index: 4;
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    padding: 0;
    border: 2px solid var(--ink);
    border-radius: 50%;
    background: var(--text);
    color: var(--room);
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.15s;
  }
  & .dr-slot:hover .dr-unpeg,
  & .dr-unpeg:focus-visible {
    opacity: 1;
  }
  & .dr-unpeg svg {
    width: 14px;
    stroke: currentColor;
    stroke-width: 2.6;
    stroke-linecap: round;
  }
  & .dr-lab {
    position: relative;
  }
  & .dr-strip {
    position: relative;
    margin: 14px 320px 0 26px;
    padding: 0;
  }
  & .dr-strip-name {
    margin: 0 0 6px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--soft);
  }
  & .dr-frames {
    display: flex;
    gap: 10px;
    margin: 0;
    padding: 16px 14px;
    list-style: none;
    border-radius: 4px;
    background:
      repeating-linear-gradient(90deg, #0000 0 7px, var(--soft) 7px 15px, #0000 15px 22px) 6px 5px /
        calc(100% - 12px) 6px no-repeat,
      repeating-linear-gradient(90deg, #0000 0 7px, var(--soft) 7px 15px, #0000 15px 22px) 6px
        calc(100% - 5px) / calc(100% - 12px) 6px no-repeat,
      var(--film);
    box-shadow: 0 12px 20px #0006;
    transform: rotate(-1.2deg);
    width: fit-content;
    max-width: 100%;
  }
  & .dr-strip[data-over] .dr-frames {
    outline: 3px dashed var(--text);
    outline-offset: 6px;
  }
  & .dr-frame {
    position: relative;
    display: grid;
    place-items: center;
    width: 66px;
    height: 82px;
    padding: 0;
    border: 0;
    border-radius: 3px;
    overflow: hidden;
    background: #5b2a14;
    color: var(--text);
    font: inherit;
    cursor: pointer;
    transition: transform 0.2s cubic-bezier(0.3, 1.5, 0.5, 1);
  }
  & .dr-frame:hover:not(:disabled),
  & .dr-own:hover:not([data-off]) {
    transform: translateY(-5px) scale(1.04);
  }
  & .dr-frame:disabled,
  & .dr-own[data-off] {
    opacity: 0.45;
    cursor: not-allowed;
  }
  & .dr-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: invert(1) sepia(1) saturate(2.2) hue-rotate(-18deg) brightness(0.82);
  }
  & .dr-frame i {
    position: absolute;
    right: 3px;
    bottom: 2px;
    font-size: 9px;
    font-style: normal;
    font-weight: 700;
    color: #ffb48a;
  }
  & .dr-own {
    gap: 2px;
    align-content: center;
    border: 2px dashed var(--soft);
    background: transparent;
    font-size: 11px;
    font-weight: 700;
    color: var(--text);
  }
  &[data-lit] .dr-own {
    color: #f1eee6;
    border-color: #a99a8a;
  }
  & .dr-own svg {
    width: 22px;
    stroke: currentColor;
    stroke-width: 2.6;
    stroke-linecap: round;
  }
  & .dr-own:has(:focus-visible) {
    outline: 3px solid var(--text);
    outline-offset: 3px;
  }
  & .dr-note {
    min-height: 18px;
    margin: 10px 0 0;
    font-size: 13px;
    font-weight: 600;
    color: var(--text);
  }

  & .dr-pencil {
    width: 100%;
    padding: 4px 0 6px;
    border: 0;
    border-bottom: 2px dashed var(--soft);
    border-radius: 0;
    background: transparent;
    color: var(--text);
    font:
      italic 700 27px/1.1 Georgia,
      'Times New Roman',
      serif;
    letter-spacing: -0.01em;
  }
  & .dr-pencil::placeholder {
    color: var(--soft);
  }
  & .dr-roll .dr-error,
  & .dr-prints > .dr-error {
    position: static;
    display: block;
    margin-top: 8px;
  }
  & .dr-error:empty {
    display: none;
  }
  & .dr-prints > .dr-error {
    margin: 10px 320px 0 26px;
    width: fit-content;
  }
  & .dr-go {
    width: 100%;
    min-height: 52px;
    padding: 0 22px;
    border: 3px solid var(--ink);
    border-radius: 14px;
    background: var(--glow);
    color: #fff4ee;
    font: inherit;
    font-size: 18px;
    font-weight: 800;
    letter-spacing: 0.01em;
    cursor: pointer;
    box-shadow: 0 5px 0 var(--ink);
    transition:
      transform 0.12s,
      box-shadow 0.12s;
  }
  & .dr-go:active:not(:disabled) {
    transform: translateY(4px);
    box-shadow: 0 1px 0 var(--ink);
  }
  & .dr-go:disabled {
    filter: saturate(0.4);
    cursor: progress;
  }

  & .dr-contact {
    position: relative;
    width: min(620px, calc(100% - 36px));
    margin: 104px auto 30px;
    padding: 26px 28px 28px;
    background: var(--paper);
    color: color-mix(in srgb, var(--ink) 82%, var(--paper));
    box-shadow:
      inset 0 0 0 1px var(--paper-edge),
      0 30px 50px #0009;
    transform: rotate(-1deg);
    animation: dr-drop 0.7s cubic-bezier(0.2, 0.9, 0.25, 1.1);
  }
  & .dr-contact:focus-visible {
    outline-offset: 6px;
  }
  & .dr-contact-roll {
    margin: 0 0 16px;
    font:
      italic 700 30px/1 Georgia,
      'Times New Roman',
      serif;
  }
  & .dr-contact-frames {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 8px;
    margin: 0;
    padding: 12px;
    list-style: none;
    background: #0d0303;
  }
  & .dr-contact-frames li {
    display: grid;
    gap: 5px;
    min-width: 0;
  }
  & .dr-contact-frames img {
    width: 100%;
    aspect-ratio: 134 / 150;
    object-fit: cover;
    filter: grayscale(1) contrast(1.12);
  }
  & .dr-contact-frames span {
    overflow: hidden;
    color: #ffb48a;
    font-size: 11px;
    font-weight: 700;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  & .dr-contact-note {
    margin: 16px 0 18px;
    font-size: 15px;
    font-weight: 600;
  }
  & .dr-contact .dr-go {
    width: auto;
  }
}

@keyframes dr-sway {
  0%,
  100% {
    rotate: -0.7deg;
  }
  50% {
    rotate: 0.9deg;
  }
}
@keyframes dr-ripple {
  0%,
  100% {
    transform: translateX(-6px) scaleX(0.9);
  }
  50% {
    transform: translateX(8px) scaleX(1.08);
  }
}
@keyframes dr-drop {
  from {
    opacity: 0;
    transform: translateY(-40px) rotate(-5deg);
  }
}

@container dr-room (max-width: 700px) {
  .dr-stage {
    & .dr-form {
      display: block;
      padding-bottom: 20px;
    }
    & .dr-bench {
      grid-template-columns: repeat(6, minmax(0, 1fr));
      padding: 0 6px;
    }
    & .dr-slot {
      grid-column: span 2;
    }
    & .dr-slot:nth-child(n + 4) {
      grid-column: span 3;
    }
    & .dr-slot:nth-child(3)::after,
    & .dr-slot:last-child::after {
      border-radius: 0 0 14px 0;
    }
    & .dr-slot:nth-child(4)::after {
      border-radius: 0 0 0 14px;
    }
    & .dr-shelf {
      left: 170px;
      width: 190px;
    }
    & .dr-safelight {
      left: 6px;
      width: 120px;
    }
    & .dr-cord {
      right: 4px;
    }
    & .dr-strip,
    & .dr-prints > .dr-error {
      margin-inline: 14px;
    }
    & .dr-frames {
      flex-wrap: wrap;
    }
    & .dr-roll,
    & .dr-desk {
      margin: 18px 16px 0;
    }
    & .dr-unpeg {
      opacity: 1;
    }
    & .dr-contact-frames {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
}

@media (hover: none) {
  .dr-stage .dr-unpeg {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dr-stage,
  .dr-stage * {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};