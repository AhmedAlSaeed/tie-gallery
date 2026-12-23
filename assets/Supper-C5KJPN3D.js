var e=`.ah-stage {
  --ink: #3a2413;
  --burn: #5a3417;
  --paper: #f6eddb;
  --book: 'New Century Schoolbook', 'Century Schoolbook', C059, Georgia, serif;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  container-type: inline-size;
  border-radius: 26px;
  color: var(--ink);
  font-family: var(--book);
  background-color: #c79762;
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='176' fill='none'%3E%3Cg stroke='%23a06b36' stroke-opacity='.42' stroke-width='1.6'%3E%3Cpath d='M0 14C160 8 280 22 460 13S760 20 900 14M0 31C200 40 330 25 520 34S800 27 900 31M0 52C120 47 210 63 340 56C400 44 470 44 520 56C660 62 780 48 900 52M340 56C400 70 470 70 520 56M370 56C410 50 450 50 490 56C450 63 410 63 370 56M0 72C220 65 420 80 900 72'/%3E%3Cpath d='M0 102C260 95 360 110 600 101S820 106 900 102M0 121C100 126 180 112 240 121C290 108 330 108 380 121C560 130 720 114 900 121M240 121C290 134 330 134 380 121M262 121C295 115 325 115 358 121M0 143C240 136 560 151 900 143M0 162C260 168 600 155 900 162'/%3E%3C/g%3E%3Cpath d='M0 87H900M0 175H900' stroke='%236f431c' stroke-width='3'/%3E%3Cpath d='M0 89.500H900M0 1H900' stroke='%23e6bf8d' stroke-width='1.5'/%3E%3Cpath d='M250 0V87M710 88V175' stroke='%236f431c' stroke-width='2.5'/%3E%3C/svg%3E"),
    linear-gradient(100deg, #d9ae78, #c79762 50%, #b98450);
  user-select: none;

  & :focus-visible {
    outline: 3px solid #1d4257;
    outline-offset: 3px;
    box-shadow: 0 0 0 3px #fff9ec;
  }
  & .ah-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    margin: 0;
  }
  & .ah-light {
    position: absolute;
    inset: 0;
    z-index: 5;
    pointer-events: none;
    background: linear-gradient(
      116deg,
      #fff3cf00 8%,
      #fff3cf26 8.6% 21%,
      #fff3cf00 21.6% 24%,
      #fff3cf26 24.6% 38%,
      #fff3cf00 38.6%,
      #44230a26
    );
  }
  & [data-tie-field] {
    display: contents;
  }
  & .ah-form {
    display: grid;
    height: 700px;
    grid-template: 62px 236px 146px 1fr / 344px minmax(0, 1fr) 232px;
    grid-template-areas:
      'pan title shop'
      'pan bowls shop'
      'run run run'
      'board board board';
  }

  & .ah-title {
    grid-area: title;
    align-self: end;
    margin: 0 0 0 18px;
    font-size: 33px;
    line-height: 1;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--burn);
    text-shadow: 0 1px 0 #f0cb9a;
    white-space: nowrap;
  }
  & .ah-title span {
    font-weight: 400;
    font-style: italic;
  }

  & .ah-pan {
    grid-area: pan;
    position: relative;
    pointer-events: none;
  }
  & .ah-pan svg {
    position: absolute;
    left: -34px;
    top: -14px;
    width: 390px;
    height: 320px;
    overflow: visible;
  }
  & .ah-pan-body {
    transform: rotate(-24deg) scale(var(--pan));
    transition: transform 0.6s cubic-bezier(0.3, 1.5, 0.5, 1);
  }
  &[data-served] .ah-pan svg {
    animation: ah-toss 0.9s cubic-bezier(0.4, 0, 0.3, 1);
    transform-origin: 40% 50%;
  }
  & .ah-stew {
    transition:
      transform 0.7s 0.1s ease-in,
      opacity 0.3s 0.55s;
  }
  & .ah-stew[data-out] {
    transform: scale(0.2) rotate(60deg);
    opacity: 0;
  }
  & .ah-steam {
    transform: rotate(24deg);
    opacity: 0.24;
    stroke-dasharray: 70 300;
    animation: ah-steam 5.5s linear infinite;
  }
  & .ah-steam[data-out] {
    opacity: 0;
  }

  & .ah-bowls {
    grid-area: bowls;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-content: center;
    row-gap: 4px;
  }
  & .ah-bowl {
    position: relative;
    height: 112px;
    display: grid;
    justify-items: center;
  }
  & .ah-bowl > svg {
    width: 104px;
    height: 104px;
    margin-top: -2px;
    filter: drop-shadow(4px 6px 3px #4a290f66);
    overflow: visible;
  }
  & .ah-heap {
    transition: transform 0.45s cubic-bezier(0.3, 1.6, 0.5, 1);
  }
  & .ah-tag {
    position: absolute;
    bottom: 0;
    padding: 2px 9px 3px;
    background: var(--paper);
    box-shadow: 1px 2px 3px #4a290f73;
    text-align: center;
    line-height: 1.05;
    cursor: text;
    rotate: -2deg;
  }
  & .ah-bowl:nth-child(even) .ah-tag {
    rotate: 1.6deg;
  }
  & .ah-tag > span:first-child {
    display: block;
    font-size: 14px;
    font-style: italic;
  }
  & .ah-measure {
    display: flex;
    justify-content: center;
    align-items: baseline;
    gap: 3px;
    font-weight: 700;
    font-size: 18px;
  }
  & .ah-measure em {
    font-style: normal;
    font-weight: 400;
    font-size: 15px;
  }
  & .ah-amount {
    min-width: 0;
    height: 21px;
    min-height: 0;
    padding: 0;
    border: 0;
    border-bottom: 2px dotted #a4703c;
    border-radius: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-align: right;
    user-select: text;
  }
  & .ah-amount:focus-visible {
    outline-offset: 2px;
    border-radius: 2px;
  }
  & .ah-amount[aria-invalid='true'] {
    border-bottom-color: #a5281b;
    background: #f7cfc2;
    min-width: 2.4ch;
  }

  & [data-invalid='false'] > .ah-error {
    display: none;
  }
  & .ah-error {
    position: absolute;
    z-index: 6;
    left: 50%;
    bottom: calc(100% + 5px);
    translate: -50% 0;
    margin: 0;
    width: max-content;
    max-width: 190px;
    padding: 5px 10px;
    border-radius: 3px;
    background: #9a2a1b;
    color: #fff;
    font: 700 14px/1.2 var(--book);
  }

  & .ah-shop {
    grid-area: shop;
    align-self: center;
    margin: 16px 26px 6px 4px;
    padding: 20px 18px 14px;
    rotate: 2.4deg;
    background:
      radial-gradient(circle at 50% 9px, #6b4a2c 0 4px, #0000 4.5px),
      linear-gradient(170deg, #dcb985, #cda56e);
    clip-path: polygon(
      0 1%,
      100% 0,
      100% 97%,
      94% 100%,
      87% 97%,
      80% 100%,
      73% 97%,
      66% 100%,
      59% 97%,
      52% 100%,
      45% 97%,
      38% 100%,
      31% 97%,
      24% 100%,
      17% 97%,
      10% 100%,
      0 97%
    );
  }
  & .ah-shop h4 {
    margin: 0 0 5px;
    font-size: 21px;
    font-style: italic;
    font-weight: 700;
  }
  & .ah-shop ul {
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 17px;
    line-height: 1.2;
  }
  & .ah-shop li {
    display: grid;
    grid-template-columns: 76px 1fr;
    gap: 9px;
    padding: 4px 0;
    border-top: 1px dashed #86592f99;
  }
  & .ah-shop b {
    text-align: right;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }

  & .ah-runner {
    grid-area: run;
    margin: 4px 0;
    background:
      linear-gradient(#a34a2a, #a34a2a) 0 9px / 100% 3px no-repeat,
      linear-gradient(#a34a2a, #a34a2a) 0 calc(100% - 9px) / 100% 3px no-repeat,
      linear-gradient(#7b8145, #7b8145) 0 15px / 100% 1.5px no-repeat,
      linear-gradient(#7b8145, #7b8145) 0 calc(100% - 15px) / 100% 1.5px no-repeat,
      repeating-linear-gradient(90deg, #d9caab66 0 1px, #0000 1px 3px),
      repeating-linear-gradient(#d9caab88 0 1px, #0000 1px 3px),
      #efe5cf;
    box-shadow: 0 4px 8px #4a290f59;
  }
  & .ah-is-servings {
    grid-area: run;
    z-index: 2;
    display: grid;
    align-items: center;
    padding: 0 16px;
  }
  & .ah-seats {
    display: grid;
    grid-template-columns: repeat(8, minmax(0, 1fr));
    border-radius: 14px;
    cursor: pointer;
    touch-action: pan-y;
  }
  & .ah-seat svg {
    display: block;
    width: 100%;
    max-height: 118px;
    overflow: visible;
  }
  & .ah-spot {
    opacity: 0.62;
    transition: opacity 0.2s;
  }
  & .ah-spot path {
    opacity: 0;
  }
  & .ah-seat[data-next] .ah-spot,
  & .ah-seat:hover .ah-spot {
    opacity: 1;
  }
  & .ah-seat[data-next] .ah-spot path,
  & .ah-seat:hover .ah-spot path {
    opacity: 1;
  }
  & .ah-seat[data-set] .ah-spot {
    opacity: 0;
  }
  & .ah-plate {
    transform: translateY(-26px) scale(1.25) rotate(20deg);
    opacity: 0;
    transition:
      transform 0.42s cubic-bezier(0.3, 1.45, 0.5, 1),
      opacity 0.16s;
  }
  & .ah-seat[data-set] .ah-plate {
    transform: none;
    opacity: 1;
  }
  & .ah-food,
  & .ah-wisp {
    opacity: 0;
  }
  & .ah-seat[data-served] .ah-food {
    opacity: 1;
  }
  & .ah-seat[data-served] .ah-wisp {
    opacity: 0.75;
    stroke-dasharray: 22 60;
    animation: ah-wisp 2.8s calc(var(--serve-time) + var(--seat) * 130ms) linear infinite backwards;
  }

  & .ah-board {
    grid-area: board;
    margin: 12px 18px 18px;
    border-radius: 18px;
    background:
      radial-gradient(
        circle at calc(100% - 26px) 26px,
        #8c5b2e 0 9px,
        #5a3417 9px 11px,
        #0000 11.5px
      ),
      repeating-linear-gradient(1deg, #6b41200f 0 3px, #0000 3px 11px),
      linear-gradient(90deg, #7d4e2a 0 30%, #87562f 30% 63%, #754826 63%);
    box-shadow:
      inset 0 2px 0 #b98554,
      inset 0 -5px 0 #53300f88,
      0 9px 14px #3b1e0873;
  }
  & .ah-sum {
    grid-area: board;
    z-index: 2;
    justify-self: start;
    align-self: start;
    margin: 27px 0 0 42px;
    display: flex;
    gap: 26px;
    font-size: 18px;
    font-style: italic;
    color: #f8e7c9;
  }
  & .ah-sum b {
    font-size: 30px;
    font-style: normal;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
  }
  & .ah-serve {
    grid-area: board;
    z-index: 2;
    justify-self: end;
    align-self: start;
    margin: 25px 66px 0 0;
    padding: 9px 22px 10px;
    border: 0;
    border-radius: 5px;
    background: #f3e6c8;
    color: #7c2c14;
    font: 700 20px/1.1 var(--book);
    cursor: pointer;
    box-shadow:
      inset 0 0 0 2px #f3e6c8,
      inset 0 0 0 3.5px #b5532f,
      0 4px 7px #2d160599;
    transition: translate 0.15s;
  }
  & .ah-serve:hover {
    translate: 0 -2px;
  }
  & .ah-serve:active {
    translate: 0 1px;
  }

  & .ah-method {
    grid-area: board;
    z-index: 2;
    align-self: end;
    min-width: 0;
    margin: 0 42px 30px;
  }
  & .ah-track {
    --free: calc(100cqw - 84px - var(--count) * 104px);
    --pace: calc(var(--free) / max(38, var(--total)));
    position: relative;
    display: flex;
    gap: 0;
    padding-bottom: 33px;
  }
  & .ah-step {
    position: relative;
    flex: none;
    width: calc(104px + var(--pace) * var(--minutes));
    height: 96px;
    padding: 0 3px 0 0;
    display: grid;
    grid-template: 50px 46px / 100%;
    color: var(--ink);
  }
  & .ah-step::before {
    content: '';
    position: absolute;
    inset: 0 3px 0 0;
    z-index: -1;
    border-radius: 7px;
    background: var(--clay);
    box-shadow:
      inset 0 2px 0 #ffffff66,
      inset 0 -3px 0 #3a24132e,
      0 3px 5px #2d16058c;
  }
  & .ah-step[data-art='oil'] {
    --clay: #e2bd4e;
  }
  & .ah-step[data-art='rice'] {
    --clay: #efe2c4;
  }
  & .ah-step[data-art='simmer'] {
    --clay: #e08f5f;
  }
  & .ah-step[data-art='peas'] {
    --clay: #b3bd72;
  }
  & .ah-step[data-art='zest'] {
    --clay: #f2d873;
  }
  & .ah-step[data-held] {
    z-index: 4;
    rotate: -1.2deg;
  }
  & .ah-step[data-held]::before {
    box-shadow:
      inset 0 2px 0 #ffffff66,
      0 14px 18px #2d160599;
  }
  & .ah-grip {
    display: flex;
    align-items: center;
    justify-content: space-between;
    grid-row: 1;
    grid-column: 1;
    padding: 4px 11px 0 9px;
    border: 0;
    border-radius: 7px;
    background: none;
    color: inherit;
    cursor: grab;
    touch-action: none;
  }
  & .ah-step[data-held] .ah-grip {
    cursor: grabbing;
  }
  & .ah-grip svg:first-child {
    width: 29px;
  }
  & .ah-dots {
    width: 9px;
    margin-right: 5px;
    stroke: currentColor;
    stroke-width: 3.4;
    stroke-linecap: round;
    opacity: 0.55;
  }
  & .ah-is-step {
    grid-row: 2;
    grid-column: 1;
    display: grid;
    align-items: start;
    min-width: 0;
    padding: 0 14px 0 9px;
  }
  & .ah-words {
    width: 100%;
    min-width: 0;
    padding: 4px 2px;
    border: 0;
    border-radius: 3px;
    background: none;
    color: inherit;
    font: 700 15px/1.2 var(--book);
    letter-spacing: -0.02em;
    text-overflow: ellipsis;
    user-select: text;
  }
  & .ah-words:hover {
    background: #ffffff59;
  }
  & .ah-is-minutes {
    display: contents;
  }
  & .ah-stretch {
    position: absolute;
    top: 0;
    right: -5px;
    bottom: 0;
    width: 20px;
    z-index: 2;
    border-radius: 7px;
    cursor: ew-resize;
    touch-action: none;
  }
  & .ah-stretch i {
    position: absolute;
    left: 5px;
    top: 24px;
    bottom: 24px;
    width: 5px;
    border-radius: 3px;
    background: #3a2413a6;
  }
  & .ah-stretch:hover i {
    background: var(--ink);
  }
  & .ah-min {
    position: absolute;
    right: 30px;
    bottom: -31px;
    line-height: 22px;
    white-space: nowrap;
    font-size: 15px;
    font-style: italic;
    color: #f8e7c9;
  }
  & .ah-min b {
    font-size: 18px;
    font-style: normal;
  }
  & .ah-start,
  & .ah-end {
    position: absolute;
    bottom: -31px;
    left: 0;
    padding-left: 5px;
    border-left: 2px solid #f8e7c999;
    font-size: 14px;
    line-height: 1.3;
    color: #e4c69a;
  }
  & .ah-end {
    display: none;
  }

  &[data-resting='true'] * {
    animation-play-state: paused !important;
  }
}

@media (max-width: 1100px) {
  .ah-stage .ah-form {
    height: auto;
  }
}
@container (max-width: 900px) {
  .ah-stage .ah-form {
    grid-template: 250px 52px auto auto auto / minmax(0, 1fr) minmax(0, 1fr);
    grid-template-areas:
      'pan shop'
      'title title'
      'bowls bowls'
      'run run'
      'board board';
  }
  .ah-stage .ah-shop {
    margin: 14px 14px 0 0;
    justify-self: end;
    width: 200px;
    z-index: 2;
  }
  .ah-stage .ah-bowls {
    padding: 10px 8px 18px;
    row-gap: 10px;
  }
  .ah-stage .ah-is-servings {
    padding: 24px 12px;
  }
  .ah-stage .ah-method {
    margin-top: 92px;
  }
}
@container (max-width: 640px) {
  .ah-stage .ah-pan svg {
    left: -96px;
    top: -20px;
    width: 340px;
    height: 279px;
  }
  .ah-stage .ah-shop {
    width: 178px;
    padding: 20px 12px 12px;
  }
  .ah-stage .ah-shop ul {
    font-size: 15px;
  }
  .ah-stage .ah-shop li {
    grid-template-columns: 62px 1fr;
    gap: 7px;
    padding: 3px 0;
  }
  .ah-stage .ah-title {
    font-size: 29px;
  }
  .ah-stage .ah-seats {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    row-gap: 8px;
  }
  .ah-stage .ah-board {
    margin: 14px 8px;
  }
  .ah-stage .ah-sum {
    margin: 26px 0 0 24px;
    gap: 14px;
    font-size: 15px;
  }
  .ah-stage .ah-sum b {
    font-size: 24px;
  }
  .ah-stage .ah-serve {
    align-self: end;
    justify-self: stretch;
    margin: 0 24px 32px;
    padding: 13px;
  }
  .ah-stage .ah-method {
    align-self: start;
    margin: 76px 24px 102px;
  }
  .ah-stage .ah-track {
    flex-direction: column;
    gap: 5px;
    padding: 0;
  }
  .ah-stage .ah-step {
    width: 100%;
    height: calc(50px + var(--minutes) * 6px);
    padding: 0;
    grid-template: 100% / 46px minmax(0, 1fr) 84px;
    align-items: center;
  }
  .ah-stage .ah-step::before {
    inset: 0;
  }
  .ah-stage .ah-grip {
    height: 100%;
    padding: 0 0 0 9px;
  }
  .ah-stage .ah-dots {
    display: none;
  }
  .ah-stage .ah-is-step {
    grid-row: 1;
    grid-column: 2;
    align-items: center;
  }
  .ah-stage .ah-words {
    font-size: 17px;
  }
  .ah-stage .ah-stretch {
    inset: auto 0 -4px;
    width: auto;
    height: 24px;
    cursor: ns-resize;
  }
  .ah-stage .ah-stretch i {
    inset: auto auto 7px 50%;
    width: 44px;
    height: 5px;
    translate: -50% 0;
  }
  .ah-stage .ah-min {
    right: 14px;
    bottom: 12px;
    color: var(--ink);
  }
  .ah-stage .ah-start {
    display: none;
  }
}

@keyframes ah-toss {
  25% {
    transform: rotate(-9deg) translate(-8px, 4px);
  }
  55% {
    transform: rotate(7deg) translate(14px, -8px);
  }
}
@keyframes ah-steam {
  from {
    stroke-dashoffset: 70;
  }
  to {
    stroke-dashoffset: -300;
  }
}
@keyframes ah-wisp {
  from {
    stroke-dashoffset: 22;
  }
  to {
    stroke-dashoffset: -60;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ah-stage * {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};