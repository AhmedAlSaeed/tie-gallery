var e=`.am-stage {
  --wall: #14302f;
  --wall-deep: #0c2120;
  --brass: #d9a94a;
  --brass-deep: #9a6f22;
  --lamp: #ffe2a3;
  --wood: #8a5a35;
  --wood-deep: #5e3a20;
  --paper: #f6eed9;
  --paper-edge: #e2d5b4;
  --ink: #1c2c4c;
  --soft: #4f5d7a;
  --blue: #1f4e8c;
  --red: #c2352b;
  --green: #2c6a4d;
  --green-paper: #dcebd9;
  --alarm: #a3221a;
  --digits: decimal;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  container: am-room / inline-size;
  min-height: 720px;
  border-radius: 26px;
  color: var(--ink);
  background:
    repeating-linear-gradient(
      92deg,
      #0000 0 46px,
      #0000000f 46px 48px,
      #0000 48px 110px,
      #ffffff0a 110px 111px
    ),
    linear-gradient(var(--wood), var(--wood-deep));
  font-family:
    'Iowan Old Style', 'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, 'Noto Naskh Arabic',
    'Hiragino Mincho ProN', 'Yu Mincho', serif;

  & *,
  & *::before,
  & *::after {
    box-sizing: border-box;
  }

  & :where(button, input) {
    font: inherit;
    color: inherit;
  }

  &.am-stage :is(button, input):focus-visible {
    outline: 3px solid var(--blue);
    outline-offset: 3px;
  }

  &.am-stage :is(.am-hall, .am-weigh, .am-till, .am-posted) :is(button, input):focus-visible {
    outline-color: var(--lamp);
  }

  &.am-stage .am-declare :is(button, input):focus-visible {
    outline-color: #1f4d38;
  }

  &.am-stage :is(.am-ink, .am-entry, .am-weight):focus-visible {
    outline: none;
  }
}

.am-stage[lang='ar-EG'] {
  --digits: arabic-indic;
}

.am-hall {
  display: grid;
  gap: 14px;
  padding: 22px 28px 0;
  background:
    linear-gradient(#0000 calc(100% - 12px), var(--brass-deep) calc(100% - 12px)),
    radial-gradient(700px 260px at 50% -10%, #2a5553, #2a555300 75%),
    linear-gradient(var(--wall), var(--wall-deep));
  color: var(--lamp);
}

.am-headline {
  margin: 0;
  font-size: 21px;
  font-style: italic;
  letter-spacing: 0.01em;
  text-wrap: balance;
}

.am-desks {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.am-desk {
  display: grid;
  gap: 2px;
  justify-items: center;
  align-content: end;
  min-height: 92px;
  padding: 18px 8px 22px;
  border: 3px solid var(--brass-deep);
  border-bottom: 0;
  border-radius: 80px 80px 0 0;
  background: linear-gradient(#0d2423, #1b3b39);
  color: #cfe0d8;
  cursor: pointer;
  transition:
    background-color 0.25s,
    color 0.25s,
    box-shadow 0.25s;

  & b {
    font-size: 21px;
    font-weight: 600;
    line-height: 1.2;
  }

  & span {
    font-size: 13px;
    opacity: 0.85;
  }

  &:hover {
    color: #fff;
  }

  &[aria-pressed='true'] {
    border-color: var(--brass);
    background: linear-gradient(#fff3d1, var(--lamp));
    color: #3a2607;
    box-shadow: 0 0 46px #ffd98a66;
  }
}

.am-form {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  grid-template-areas:
    'envelope envelope'
    'declare weigh'
    'declare till';
  gap: 22px 26px;
  padding: 28px;
}

.am-envelope {
  position: relative;
  grid-area: envelope;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas:
    '. service'
    'to service'
    'city service';
  gap: 10px 28px;
  align-content: end;
  min-height: 268px;
  padding: 24px 30px 30px;
  border: 13px solid #0000;
  border-radius: 6px;
  background:
    linear-gradient(var(--paper), var(--paper)) padding-box,
    repeating-linear-gradient(
        -45deg,
        var(--red) 0 16px,
        var(--paper) 16px 30px,
        var(--blue) 30px 46px,
        var(--paper) 46px 60px
      )
      border-box;
  box-shadow:
    0 2px 0 #0000001f,
    0 18px 30px #00000059;
}

.am-to {
  grid-area: to;
}

.am-city {
  grid-area: city;
}

.am-service {
  grid-area: service;
  align-self: start;
}

.am-to,
.am-city {
  max-width: 420px;
}

.am-label {
  display: block;
  margin-bottom: 2px;
  color: var(--soft);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.06em;
}

.am-ink {
  width: 100%;
  padding: 2px 0 4px;
  border: 0;
  border-bottom: 2px solid #1c2c4c59;
  border-radius: 0;
  background: none;
  font-size: 27px;
  font-style: italic;
  line-height: 1.25;

  &::placeholder {
    color: #1c2c4cb3;
  }

  &:focus-visible {
    outline: none;
    border-bottom-color: var(--blue);
    box-shadow: 0 3px 0 var(--blue);
  }

  &[aria-invalid='true'] {
    border-bottom-color: var(--alarm);
  }
}

.am-error {
  min-height: 20px;
  margin-top: 4px;
  color: var(--alarm);
  font-size: 14px;
  font-weight: 600;

  &:empty {
    visibility: hidden;
  }
}

.am-stamps {
  display: flex;
  gap: 10px;
}

.am-stamp {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 4px;
  width: 84px;
  cursor: pointer;
  font-size: 12.5px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;
  color: var(--soft);
  transition: transform 0.25s;

  & input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  & .am-stamp-art {
    filter: grayscale(0.6);
    opacity: 0.62;
    transition:
      filter 0.25s,
      opacity 0.25s;
  }

  &:hover .am-stamp-art {
    opacity: 0.9;
  }

  &[data-on] {
    transform: translateY(-5px) rotate(-3deg);
    color: var(--ink);
  }

  &[data-on] .am-stamp-art {
    filter: none;
    opacity: 1;
  }

  &:has(input:focus-visible) .am-stamp-art {
    outline: 3px solid var(--blue);
    outline-offset: 3px;
  }
}

.am-stamp-art {
  width: 72px;
  padding: 4px;
  border-radius: 3px;
  background:
    radial-gradient(circle at 50% 50%, #0000 2.6px, #fffaf0 3px) -4px -4px / 8px 8px,
    #fffaf0;
  box-shadow: 0 3px 6px #00000040;

  &[data-service='surface'] .am-stamp-ground {
    fill: var(--green);
  }

  &[data-service='air'] .am-stamp-ground {
    fill: var(--blue);
  }

  &[data-service='express'] .am-stamp-ground {
    fill: var(--red);
  }
}

.am-sticker {
  position: absolute;
  inset-block-end: 14px;
  inset-inline-end: 26px;
  padding: 5px 14px;
  border-radius: 3px;
  background: var(--blue);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  transform: rotate(-2deg);
  transition: opacity 0.25s;
}

.am-envelope:has(input[value='surface']:checked) .am-sticker {
  opacity: 0;
}

.am-weigh {
  grid-area: weigh;
  display: grid;
  justify-items: center;
  align-content: start;
  padding: 16px 18px 8px;
  border-radius: 14px;
  background: #0000002e;
  color: #fff3d9;

  & .am-label {
    color: #ffe9c2;
    text-align: center;
  }

  & .am-error {
    color: #ffd0c7;
    text-align: center;
  }
}

.am-scale {
  display: grid;
  justify-items: center;
  gap: 8px;
}

.am-dial {
  width: 190px;
  max-width: 100%;
}

.am-scale-foot,
.am-scale-neck {
  fill: var(--brass-deep);
}

.am-scale-pan,
.am-scale-rim {
  fill: var(--brass);
}

.am-scale-face {
  fill: #fff7e2;
  stroke: var(--brass);
  stroke-width: 5;
}

.am-scale-ticks {
  fill: none;
  stroke: #5b4a2a;
  stroke-width: 2.5;
  stroke-linecap: round;
}

.am-needle {
  fill: none;
  stroke: var(--red);
  stroke-width: 4;
  stroke-linecap: round;
  transition: transform 0.45s cubic-bezier(0.3, 1.5, 0.5, 1);
}

.am-scale-hub {
  fill: var(--ink);
}

.am-readout {
  display: flex;
  align-items: baseline;
  gap: 6px;
  padding: 4px 14px;
  border-radius: 10px;
  background: #fff7e2;
  color: var(--ink);
  font-size: 18px;
  font-weight: 600;
}

.am-weight {
  width: 5.2ch;
  padding: 0;
  border: 0;
  background: none;
  font-size: 28px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  text-align: center;

  &:focus-visible {
    outline: none;
    box-shadow: 0 3px 0 var(--blue);
  }
}

.am-declare {
  grid-area: declare;
  align-self: start;
  padding: 0 18px 14px;
  border: 3px solid var(--green);
  border-radius: 4px;
  background: var(--green-paper);
  box-shadow: 0 12px 22px #0000004d;
  transform: rotate(-0.6deg);

  & .am-label {
    margin: 0 -18px 12px;
    padding: 8px 18px;
    background: var(--green);
    color: #fff;
    font-size: 15px;
    letter-spacing: 0.08em;
  }
}

.am-items {
  display: grid;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: am-item;

  & > li {
    position: relative;
    counter-increment: am-item;
    padding-inline: 30px 42px;

    &::before {
      content: counter(am-item, var(--digits, decimal));
      position: absolute;
      inset-block-start: 6px;
      inset-inline-start: 0;
      width: 22px;
      height: 22px;
      border: 2px solid var(--green);
      border-radius: 50%;
      font-size: 13px;
      font-weight: 700;
      line-height: 18px;
      text-align: center;
      color: var(--green);
    }
  }

  & .am-label {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  & .am-error {
    min-height: 18px;
    margin-top: 2px;
    font-size: 13.5px;
  }
}

.am-entry {
  width: 100%;
  padding: 4px 0;
  border: 0;
  border-bottom: 2px dotted #2c6a4d99;
  border-radius: 0;
  background: none;
  font-size: 19px;

  &::placeholder {
    color: #2c4c3acc;
  }

  &:focus-visible {
    outline: none;
    border-bottom: 2px solid var(--green);
    box-shadow: 0 2px 0 var(--green);
  }

  &[aria-invalid='true'] {
    border-bottom-color: var(--alarm);
  }
}

.am-strike {
  position: absolute;
  inset-block-start: 0;
  inset-inline-end: 0;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: var(--green);
  cursor: pointer;

  & svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.2;
    stroke-linecap: round;
  }

  &:hover:not(:disabled) {
    background: #2c6a4d26;
  }

  &:disabled {
    opacity: 0.3;
    cursor: default;
  }
}

.am-customs-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: 6px;

  & p {
    margin: 0;
    color: #23533c;
    font-size: 15px;
    font-weight: 600;
  }
}

.am-add {
  padding: 7px 16px;
  border: 2px solid var(--green);
  border-radius: 999px;
  background: none;
  color: #1f4d38;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--green);
    color: #fff;
  }

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }
}

.am-till {
  grid-area: till;
  display: grid;
  gap: 12px;
  align-content: end;
}

.am-postage {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin: 0;
  padding: 10px 16px;
  border-radius: 10px;
  background: #fff7e2;
  font-size: 15px;
  font-weight: 600;
  color: var(--soft);

  & output {
    color: var(--ink);
    font-size: 26px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
}

.am-post {
  padding: 13px 22px;
  border: 0;
  border-radius: 12px;
  background: var(--red);
  color: #fff;
  font-size: 19px;
  font-weight: 700;
  letter-spacing: 0.03em;
  cursor: pointer;
  box-shadow: 0 5px 0 #7d1c15;
  transition:
    transform 0.12s,
    box-shadow 0.12s;

  &:hover {
    background: #cf3d32;
  }

  &:active {
    transform: translateY(4px);
    box-shadow: 0 1px 0 #7d1c15;
  }

  &:disabled {
    opacity: 0.6;
    cursor: progress;
  }
}

.am-posted {
  display: grid;
  gap: 14px;
  justify-items: center;
  padding: 34px 28px 40px;
  color: #fff3d9;
  text-align: center;

  &:focus-visible {
    outline: none;
  }
}

.am-sealed {
  grid-area: auto;
  width: min(100%, 620px);
  grid-template-areas: 'address franked';
  align-content: center;
  align-items: center;
  min-height: 250px;
  color: var(--ink);
  text-align: start;
  animation: am-drop 0.5s cubic-bezier(0.2, 1.3, 0.4, 1);
}

.am-address {
  grid-area: address;
  display: grid;
  gap: 4px;
  margin: 0;
  font-style: italic;

  & b {
    font-size: 30px;
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  & span {
    font-size: 22px;
    overflow-wrap: anywhere;
  }
}

.am-franked {
  grid-area: franked;
  position: relative;
  align-self: start;

  & .am-stamp-art {
    display: block;
    width: 86px;
  }
}

.am-postmark {
  position: absolute;
  inset-block-start: 14px;
  inset-inline-end: 34px;
  width: 190px;
  color: #1c2c4ccc;
  transform: rotate(-9deg);
  animation: am-thump 0.35s 0.35s both cubic-bezier(0.2, 1.6, 0.4, 1);
}

.am-postmark-city {
  fill: currentColor;
  font-size: 15px;
  font-weight: 700;
}

.am-postmark-day {
  fill: currentColor;
  font-size: 10.5px;
  font-weight: 600;
}

.am-receipt {
  max-width: 34ch;
  margin: 6px 0 0;
  font-size: 21px;
  font-style: italic;
  text-wrap: balance;
}

.am-receipt-count {
  margin: 0;
  font-size: 15px;
  opacity: 0.9;
}

@keyframes am-drop {
  from {
    opacity: 0;
    transform: translateY(-26px) rotate(-3deg);
  }
}

@keyframes am-thump {
  from {
    opacity: 0;
    transform: rotate(-9deg) scale(1.7);
  }
}

@container am-room (max-width: 700px) {
  .am-hall {
    padding: 18px 14px 0;
  }

  .am-headline {
    font-size: 18px;
  }

  .am-desks {
    gap: 6px;
  }

  .am-desk {
    min-height: 76px;
    padding: 14px 2px 16px;
    border-width: 2px;

    & b {
      font-size: 16px;
    }

    & span {
      font-size: 11.5px;
    }
  }

  .am-form {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      'envelope'
      'weigh'
      'declare'
      'till';
    gap: 18px;
    padding: 18px 14px 22px;
  }

  .am-envelope {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      'service'
      'to'
      'city';
    gap: 6px;
    min-height: 0;
    padding: 16px 14px 40px;
    border-width: 10px;
  }

  .am-service {
    justify-self: end;
  }

  .am-stamp {
    width: 72px;
  }

  .am-stamp-art {
    width: 60px;
  }

  .am-ink {
    font-size: 23px;
  }

  .am-sticker {
    inset-block-end: 8px;
    inset-inline-end: 12px;
  }

  .am-weigh {
    grid-template-columns: minmax(0, 1fr);
  }

  .am-dial {
    width: 150px;
  }

  .am-declare {
    transform: none;
  }

  .am-sealed {
    grid-template-areas:
      'franked'
      'address';
    padding-bottom: 44px;
  }

  .am-franked {
    justify-self: end;
  }

  .am-postmark {
    width: 150px;
    inset-inline-end: 26px;
  }

  .am-address b {
    font-size: 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .am-stage *,
  .am-stage *::before,
  .am-stage *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};