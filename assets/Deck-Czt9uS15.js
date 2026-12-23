var e=`.press {
  --ink-1: #ff5b4d;
  --ink-2: #3255c8;
  --navy: #1d2b5c;
  --green: #00834a;
  --paper: #fffdf6;
  --book: 'Century Schoolbook', 'New Century Schoolbook', C059, Georgia, serif;
  --spring: linear(0, 0.36 9%, 1.02 24%, 1.17 32%, 1.12 41%, 0.98 56%, 0.965 63%, 1);
  --example-focus: #1d2b5c;
  --example-halo: #ffd45c;
  container: press / inline-size;
  width: 100%;
  color: var(--navy);
  font-family: var(--book);
}
.press *,
.press *::before,
.press *::after {
  box-sizing: border-box;
}
.press :is(button, input, textarea) {
  margin: 0;
  border: 0;
  border-radius: 0;
  background: none;
  color: inherit;
  font-family: var(--book);
  letter-spacing: 0;
  text-transform: none;
}
.press button {
  cursor: pointer;
}
.press :is(p, h3, ul, ol, fieldset, legend) {
  margin: 0;
  padding: 0;
  border: 0;
  list-style: none;
  color: inherit;
  font-family: var(--book);
}
.press-desk {
  --u: calc(100cqw / 970);
  position: relative;
  height: calc(690 * var(--u));
  overflow: clip;
  background: #eef6fd;
}
.press-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.press-form {
  position: absolute;
  inset: 0;
  transition:
    opacity 0.3s,
    transform 0.5s var(--spring);
}
.press-desk[data-playing='true'] .press-form {
  opacity: 0;
  transform: translateY(calc(26 * var(--u))) scale(0.97);
}

.press-stack {
  position: absolute;
  left: calc(196 * var(--u));
  top: calc(66 * var(--u));
  width: calc(590 * var(--u));
  height: calc(366 * var(--u));
  perspective: calc(1500 * var(--u));
  rotate: -1.1deg;
}
.press-sheet {
  position: absolute;
  inset: 0;
  border-radius: calc(14 * var(--u));
  background: #fff;
  rotate: 2.6deg;
  box-shadow: 0 calc(3 * var(--u)) calc(9 * var(--u)) rgb(29 43 92 / 0.17);
}
.press-sheet-2 {
  background: #ffe9a8;
  rotate: -1.9deg;
  translate: calc(-5 * var(--u)) calc(6 * var(--u));
}
.press-card {
  position: absolute;
  inset: 0;
  perspective: calc(1500 * var(--u));
}
.press-card[data-current='false'] {
  display: none;
}
.press-turn {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transition: transform 0.75s cubic-bezier(0.3, 1.25, 0.5, 1);
}
.press-card[data-current='true'] .press-turn {
  animation: press-deal 0.5s cubic-bezier(0.2, 1.2, 0.4, 1);
}
.press-stack[data-flipped='true'] .press-turn {
  transform: rotateY(180deg);
}
@keyframes press-deal {
  from {
    translate: 0 calc(110 * var(--u));
    rotate: 4deg;
    scale: 0.8;
    opacity: 0;
  }
}
.press-face {
  position: absolute;
  inset: 0;
  border-radius: calc(14 * var(--u));
  background: var(--paper);
  backface-visibility: hidden;
  transform: rotateY(0deg);
  transition: visibility 0s;
  box-shadow:
    inset 0 0 0 calc(2.5 * var(--u)) var(--navy),
    0 calc(10 * var(--u)) calc(24 * var(--u)) calc(-8 * var(--u)) rgb(29 43 92 / 0.4);
}
.press-face[inert] {
  visibility: hidden;
  transition-delay: 0.2s;
}
.press-back {
  transform: rotateY(180deg);
  background-image: linear-gradient(rgb(50 85 200 / 0.09) 1px, transparent 1px);
  background-size: 100% calc(26 * var(--u));
}
.press-front::after {
  position: absolute;
  inset: calc(9 * var(--u));
  border: 1px solid rgb(29 43 92 / 0.32);
  border-radius: calc(8 * var(--u));
  content: '';
  pointer-events: none;
}
.press-motif {
  position: absolute;
  right: calc(20 * var(--u));
  top: calc(66 * var(--u));
  width: calc(196 * var(--u));
  height: calc(196 * var(--u));
  overflow: visible;
}
.press-motif > g {
  mix-blend-mode: multiply;
}
.press-number {
  position: absolute;
  left: calc(30 * var(--u));
  top: calc(26 * var(--u));
  font-size: calc(19 * var(--u));
  font-style: italic;
}

.press-legend {
  position: absolute;
  overflow: hidden;
  width: 1px;
  height: 1px;
  clip-path: inset(50%);
}
.press-error {
  margin: 0;
  color: #b3170b !important;
  font-family: var(--book);
  font-size: calc(15 * var(--u));
  font-weight: 700;
}
.press-error:empty {
  display: none;
}
.press-field,
.press-field fieldset {
  min-width: 0;
}

.press-field-kind {
  position: absolute;
  left: calc(26 * var(--u));
  bottom: calc(100% - 2 * var(--u));
}
.press-stack[data-flipped='true'] .press-field-kind {
  opacity: 0;
  visibility: hidden;
}
.press-tabs {
  display: flex;
  align-items: end;
  gap: calc(5 * var(--u));
}
.press-tab {
  --tone: var(--ink-2);
  position: relative;
  display: flex;
  align-items: center;
  gap: calc(7 * var(--u));
  height: calc(33 * var(--u));
  padding: 0 calc(15 * var(--u));
  border-radius: calc(9 * var(--u)) calc(9 * var(--u)) 0 0;
  background: #dbe7fb;
  color: var(--navy);
  font-size: calc(15.5 * var(--u));
  cursor: pointer;
  transition:
    height 0.4s var(--spring),
    background 0.2s;
}
.press-tab[data-kind='truth'] {
  --tone: #d8362a;
  background: #ffdeda;
}
.press-tab[data-kind='order'] {
  --tone: var(--green);
  background: #d0efdd;
}
.press-tab:hover {
  height: calc(37 * var(--u));
}
.press-tab:has(input:checked) {
  height: calc(41 * var(--u));
  background: var(--tone);
  color: #fff;
  font-weight: 700;
}
.press-tab input,
.press-stamp input,
.press-half input,
.press-stars input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}
.press-glyph {
  width: calc(17 * var(--u));
  height: calc(17 * var(--u));
  fill: currentColor;
  stroke: currentColor;
  stroke-width: 1.5;
  fill-rule: evenodd;
}
.press-glyph[data-kind='truth'] {
  fill: none;
}

.press-field-points {
  position: absolute;
  right: calc(28 * var(--u));
  top: calc(22 * var(--u));
  z-index: 2;
}
.press-stars {
  position: relative;
  display: block;
}
.press-stars > span {
  display: flex;
}
.press-star {
  width: calc(26 * var(--u));
  height: calc(26 * var(--u));
  fill: #ffbe2e;
  stroke: var(--navy);
  stroke-width: 1.8;
  transition:
    scale 0.45s var(--spring),
    fill 0.2s;
}
.press-star[data-off='true'] {
  fill: transparent;
  scale: 0.8;
}
.press-stars:focus-within,
.press-tab:focus-within {
  z-index: 1;
}

.press-field-prompt {
  position: absolute;
  left: calc(30 * var(--u));
  top: calc(62 * var(--u));
  z-index: 2;
  width: calc(384 * var(--u));
}
.press-field-prompt textarea {
  display: block;
  width: 100%;
  height: calc(150 * var(--u));
  padding: calc(4 * var(--u)) 0;
  resize: none;
  font-size: calc(37 * var(--u));
  font-weight: 700;
  line-height: 1.18;
  letter-spacing: -0.015em;
}
.press-field-prompt textarea::placeholder {
  color: #7d87a8;
  opacity: 1;
}
.press-preview {
  position: absolute;
  left: calc(30 * var(--u));
  right: calc(30 * var(--u));
  bottom: calc(76 * var(--u));
  display: flex;
  flex-wrap: wrap;
  gap: calc(8 * var(--u));
}
.press-preview li {
  display: flex;
  align-items: center;
  gap: calc(7 * var(--u));
  height: calc(32 * var(--u));
  padding: 0 calc(12 * var(--u));
  border: calc(1.5 * var(--u)) solid var(--navy);
  border-radius: calc(17 * var(--u));
  background: var(--paper);
  font-size: calc(15.5 * var(--u));
}
.press-preview b {
  color: #c62a1e;
}
.press-preview b:empty {
  display: none;
}
.press-flip {
  position: absolute;
  right: calc(26 * var(--u));
  bottom: calc(22 * var(--u));
  z-index: 2;
  height: calc(40 * var(--u));
  padding: 0 calc(19 * var(--u));
  border-radius: calc(20 * var(--u)) !important;
  background: var(--navy) !important;
  color: #fff !important;
  font-size: calc(16 * var(--u));
  font-weight: 700;
  transition: scale 0.35s var(--spring);
}
.press-flip:hover {
  scale: 1.05;
}
.press-ask {
  position: absolute;
  left: calc(30 * var(--u));
  top: calc(20 * var(--u));
  font-size: calc(20 * var(--u)) !important;
  font-style: italic;
}

.press-pile {
  position: absolute;
  inset: calc(58 * var(--u)) calc(28 * var(--u)) calc(70 * var(--u));
}
.press-pile > .press-error {
  position: absolute;
  left: 0;
  bottom: calc(-38 * var(--u));
}
.press-choices {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: calc(14 * var(--u));
  height: 100%;
}
.press-choice {
  position: relative;
  display: flex;
  align-items: center;
  gap: calc(12 * var(--u));
  padding: calc(14 * var(--u));
  border: calc(2 * var(--u)) solid var(--navy);
  border-radius: calc(12 * var(--u));
  background: #fff;
  transition:
    background 0.25s,
    rotate 0.4s var(--spring);
}
.press-choice[data-right='true'] {
  background: #dbe7fb;
  rotate: -0.8deg;
}
.press-stamp {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: calc(62 * var(--u));
  height: calc(62 * var(--u));
  border-radius: 50%;
  cursor: pointer;
}
.press-stamp > span {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  border: calc(2 * var(--u)) dashed #7f8cb8;
  border-radius: 50%;
  font-size: calc(24 * var(--u));
  font-weight: 700;
}
.press-stamp:hover > span {
  border-style: solid;
}
.press-choice[data-right='true'] .press-stamp > span {
  border: calc(4 * var(--u)) double #d8362a;
  color: #c62a1e;
  font-size: calc(17 * var(--u));
  rotate: -14deg;
  animation: press-stamp 0.4s cubic-bezier(0.2, 1.5, 0.5, 1);
}
@keyframes press-stamp {
  from {
    scale: 2.2;
    opacity: 0;
  }
}
.press-line {
  flex: 1;
  width: 100%;
  min-width: 0;
  height: calc(40 * var(--u));
  padding: 0 calc(3 * var(--u)) !important;
  border-bottom: calc(1.5 * var(--u)) solid rgb(29 43 92 / 0.45) !important;
  font-size: calc(21 * var(--u));
}
.press-line::placeholder {
  color: #6b7699;
  opacity: 1;
}

.press-field-truth {
  position: absolute;
  inset: calc(58 * var(--u)) calc(28 * var(--u)) calc(74 * var(--u));
}
.press-field-truth :is(fieldset, [data-slot='field-control']) {
  height: 100%;
}
.press-choice > div,
.press-choice > div > div,
.press-step > div,
.press-step > div > div {
  display: contents;
}
.press-halves {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: calc(14 * var(--u));
  height: 100%;
}
.press-half {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  border: calc(2 * var(--u)) solid var(--navy);
  border-radius: calc(14 * var(--u));
  background: #fff;
  font-size: calc(58 * var(--u));
  font-weight: 700;
  letter-spacing: -0.03em;
  cursor: pointer;
  transition:
    background 0.25s,
    color 0.25s,
    scale 0.45s var(--spring);
}
.press-half:hover {
  scale: 1.015;
}
.press-half:has(input:checked) {
  background: var(--ink-2);
  color: #fff;
}
.press-half[data-side='false']:has(input:checked) {
  background: #d8362a;
}
.press-half em {
  position: absolute;
  right: calc(16 * var(--u));
  top: calc(16 * var(--u));
  padding: calc(3 * var(--u)) calc(12 * var(--u));
  border: calc(3 * var(--u)) solid #fff;
  border-radius: calc(6 * var(--u));
  font-size: calc(18 * var(--u));
  font-style: normal;
  letter-spacing: 0;
  rotate: 9deg;
  opacity: 0;
}
.press-half:has(input:checked) em {
  opacity: 1;
  animation: press-stamp 0.4s cubic-bezier(0.2, 1.5, 0.5, 1);
}

.press-step,
.press-rung {
  position: relative;
  display: flex;
  align-items: center;
  gap: calc(10 * var(--u));
  height: calc(42 * var(--u));
  margin-bottom: calc(5 * var(--u)) !important;
  padding-right: calc(8 * var(--u));
  border: calc(1.5 * var(--u)) solid var(--navy);
  border-radius: calc(9 * var(--u));
  background: #fff;
  transform: translateY(var(--shift));
}
:is(.press-steps, .press-rungs)[data-dragging='true'] > * {
  transition: transform 0.28s cubic-bezier(0.2, 1.1, 0.4, 1);
}
:is(.press-step, .press-rung)[data-held='true'] {
  z-index: 3;
  background: #d0efdd;
  rotate: -0.8deg;
  box-shadow: 0 calc(9 * var(--u)) calc(16 * var(--u)) rgb(29 43 92 / 0.25);
  transition: none !important;
}
.press-step .press-line {
  height: calc(32 * var(--u));
  border-bottom-color: transparent !important;
  font-size: calc(19 * var(--u));
}
.press-step .press-line:hover {
  border-bottom-color: rgb(29 43 92 / 0.4) !important;
}
.press-grip {
  display: flex;
  flex: none;
  align-items: center;
  gap: calc(9 * var(--u));
  height: 100%;
  padding: 0 calc(12 * var(--u)) !important;
  border-radius: calc(7 * var(--u)) 0 0 calc(7 * var(--u)) !important;
  background: var(--green) !important;
  color: #fff !important;
  font-size: calc(18 * var(--u));
  cursor: grab !important;
  touch-action: none;
}
.press-grip:active {
  cursor: grabbing !important;
}
.press-grip i {
  width: calc(9 * var(--u));
  height: calc(16 * var(--u));
  background: radial-gradient(circle, #fff 38%, transparent 44%) 0 0 / 50% 33.3%;
}
.press-drop {
  flex: none;
  width: calc(30 * var(--u));
  height: calc(30 * var(--u));
  border-radius: 50% !important;
  font-size: calc(22 * var(--u));
  line-height: 1;
}
.press-drop:hover:not(:disabled) {
  background: #ffdeda !important;
}
.press-drop:disabled {
  opacity: 0.35;
}
.press-more {
  position: absolute;
  left: 0;
  bottom: calc(-46 * var(--u));
  height: calc(36 * var(--u));
  padding: 0 calc(4 * var(--u)) !important;
  font-size: calc(17 * var(--u));
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
.press-steps:has(> .press-error) .press-more {
  left: calc(170 * var(--u));
}

.press-tools {
  position: absolute;
  right: calc(26 * var(--u));
  top: calc(292 * var(--u));
  display: grid;
  gap: calc(6 * var(--u));
  width: calc(136 * var(--u));
}
.press-tools button {
  position: relative;
  height: calc(34 * var(--u));
  padding: 0 calc(10 * var(--u)) 0 calc(28 * var(--u));
  border-radius: calc(4 * var(--u)) calc(17 * var(--u)) calc(17 * var(--u)) calc(4 * var(--u));
  background: #ffe28a;
  font-size: calc(14.5 * var(--u));
  text-align: left;
  box-shadow: 0 calc(2 * var(--u)) calc(4 * var(--u)) rgb(29 43 92 / 0.22);
  transition: translate 0.35s var(--spring);
}
.press-tools button::before {
  position: absolute;
  left: calc(11 * var(--u));
  top: calc(13 * var(--u));
  width: calc(8 * var(--u));
  height: calc(8 * var(--u));
  border-radius: 50%;
  background: #eef6fd;
  box-shadow: inset 0 0 0 calc(1.5 * var(--u)) var(--navy);
  content: '';
}
.press-tools button:hover:not(:disabled) {
  translate: calc(-5 * var(--u)) 0;
}
.press-tools button:disabled {
  background: #e4e9ef;
  color: #5d6787;
  box-shadow: none;
  cursor: default;
}

.press-fan {
  position: absolute;
  left: 50%;
  bottom: calc(-26 * var(--u));
  width: 0;
  height: calc(232 * var(--u));
}
.press-mini {
  --step: min(104, 600 / var(--count));
  position: absolute;
  left: calc((var(--slot) * var(--step) - 6) * var(--u));
  top: calc((46 + var(--slot) * var(--slot) * 3.2) * var(--u));
  display: flex;
  flex-direction: column;
  width: calc(124 * var(--u));
  height: calc(176 * var(--u));
  padding: calc(11 * var(--u)) !important;
  border-radius: calc(10 * var(--u)) !important;
  background: var(--paper) !important;
  text-align: left;
  box-shadow:
    inset 0 0 0 calc(2 * var(--u)) var(--navy),
    calc(-4 * var(--u)) calc(6 * var(--u)) calc(14 * var(--u)) rgb(29 43 92 / 0.2);
  transform: translateX(var(--shift)) rotate(calc(var(--slot) * 3.4deg));
  touch-action: pan-y;
  transition: translate 0.45s var(--spring);
}
.press-fan[data-dragging='true'] .press-mini {
  transition: transform 0.3s cubic-bezier(0.2, 1.1, 0.4, 1);
}
.press-mini[data-held='true'] {
  z-index: 4;
  transition: none !important;
  cursor: grabbing;
}
.press-mini:hover {
  translate: 0 calc(-14 * var(--u));
}
.press-mini[aria-current='true'] {
  translate: 0 calc(-38 * var(--u));
}
.press-mini-top {
  display: flex;
  align-items: center;
  gap: calc(7 * var(--u));
  margin: calc(-11 * var(--u)) calc(-11 * var(--u)) calc(9 * var(--u));
  padding: calc(6 * var(--u)) calc(11 * var(--u));
  border-radius: calc(10 * var(--u)) calc(10 * var(--u)) 0 0;
  background: var(--ink-2);
  color: #fff;
  font-size: calc(17 * var(--u));
}
.press-mini[data-kind='truth'] .press-mini-top {
  background: #d8362a;
}
.press-mini[data-kind='order'] .press-mini-top {
  background: var(--green);
}
.press-mini-text {
  display: -webkit-box;
  overflow: hidden;
  font-size: calc(13.5 * var(--u));
  line-height: 1.25;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
}
.press-mini-points {
  display: flex;
  margin-top: calc(6 * var(--u));
}
.press-mini-points .press-star {
  width: calc(13 * var(--u));
  height: calc(13 * var(--u));
}
.press-add {
  align-items: center;
  justify-content: center;
  gap: calc(4 * var(--u));
  border: calc(2 * var(--u)) dashed var(--navy) !important;
  background: #fff !important;
  font-size: calc(14 * var(--u));
  box-shadow: none;
}
.press-add b {
  font-size: calc(40 * var(--u));
  line-height: 0.9;
}

.press-note {
  position: absolute;
  left: calc(20 * var(--u));
  top: calc(120 * var(--u));
  display: grid;
  align-content: center;
  gap: calc(3 * var(--u));
  width: calc(142 * var(--u));
  height: calc(136 * var(--u));
  padding: calc(16 * var(--u));
  background: linear-gradient(172deg, #fff2a3 60%, #ffe16b);
  rotate: -4deg;
  box-shadow: 0 calc(12 * var(--u)) calc(14 * var(--u)) calc(-9 * var(--u)) rgb(29 43 92 / 0.45);
}
.press-note strong {
  font-size: calc(25 * var(--u));
}
.press-note span {
  display: flex;
  align-items: center;
  gap: calc(4 * var(--u));
  font-size: calc(17 * var(--u));
}
.press-note .press-star {
  width: calc(17 * var(--u));
  height: calc(17 * var(--u));
}
.press-note small {
  margin-top: calc(6 * var(--u));
  font-size: calc(12.5 * var(--u));
  font-style: italic;
}
.press-start {
  position: absolute;
  left: calc(24 * var(--u));
  bottom: calc(32 * var(--u));
  display: grid;
  place-content: center;
  justify-items: center;
  width: calc(132 * var(--u));
  height: calc(132 * var(--u));
  border-radius: 50% !important;
  background: var(--ink-1) !important;
  color: var(--navy) !important;
  font-size: calc(15.5 * var(--u));
  font-weight: 700;
  rotate: -8deg;
  box-shadow:
    inset 0 0 0 calc(5 * var(--u)) var(--ink-1),
    inset 0 0 0 calc(7 * var(--u)) var(--navy),
    0 calc(8 * var(--u)) calc(14 * var(--u)) calc(-5 * var(--u)) rgb(29 43 92 / 0.45);
  transition:
    scale 0.45s var(--spring),
    rotate 0.45s var(--spring);
}
.press-start svg {
  width: calc(38 * var(--u));
  height: calc(38 * var(--u));
}
.press-start:hover {
  scale: 1.06;
  rotate: 0deg;
}
.press-start:active {
  scale: 0.95;
}

.press-play {
  position: absolute;
  inset: 0;
  z-index: 5;
  outline: 0 !important;
  box-shadow: none !important;
}
.press-play-card {
  position: absolute;
  left: calc(170 * var(--u));
  top: calc(48 * var(--u));
  width: calc(630 * var(--u));
  height: calc(560 * var(--u));
  padding: calc(30 * var(--u)) calc(38 * var(--u));
  border-radius: calc(18 * var(--u));
  background: var(--paper);
  box-shadow:
    inset 0 0 0 calc(3 * var(--u)) var(--navy),
    0 calc(24 * var(--u)) calc(44 * var(--u)) calc(-16 * var(--u)) rgb(29 43 92 / 0.45);
  animation: press-deal 0.6s cubic-bezier(0.2, 1.2, 0.4, 1);
}
.press-play-card .press-motif {
  top: calc(38 * var(--u));
}
.press-play-top {
  display: flex;
  justify-content: space-between;
  font-size: calc(18 * var(--u)) !important;
}
.press-play-top span {
  display: flex;
  align-items: center;
  gap: calc(4 * var(--u));
}
.press-play-top .press-star {
  width: calc(20 * var(--u));
  height: calc(20 * var(--u));
}
.press-play h3 {
  position: relative;
  width: 72%;
  margin-top: calc(18 * var(--u));
  font-size: calc(37 * var(--u));
  font-weight: 700;
  line-height: 1.16;
  letter-spacing: -0.015em;
}
.press-play-form {
  position: absolute;
  inset: calc(236 * var(--u)) calc(38 * var(--u)) calc(28 * var(--u));
}
.press-offers {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: calc(12 * var(--u));
  height: calc(196 * var(--u));
}
.press-offer {
  display: flex;
  align-items: center;
  gap: calc(12 * var(--u));
  padding: 0 calc(18 * var(--u)) !important;
  border: calc(2 * var(--u)) solid var(--navy) !important;
  border-radius: calc(12 * var(--u)) !important;
  background: #fff !important;
  font-size: calc(22 * var(--u));
  font-weight: 700;
  text-align: left;
  transition:
    scale 0.4s var(--spring),
    background 0.2s;
}
.press-offer b {
  color: #c62a1e;
}
.press-offers[data-kind='truth'] .press-offer {
  justify-content: center;
  font-size: calc(48 * var(--u));
}
.press-offer:hover:not(:disabled) {
  scale: 1.02;
}
.press-offer[aria-pressed='true'] {
  background: #dbe7fb !important;
  box-shadow: inset 0 0 0 calc(2 * var(--u)) var(--ink-2);
}
.press-offer[data-mark='right'],
.press-rung[data-mark='right'] {
  background: #bfeed3 !important;
  color: var(--navy) !important;
  opacity: 1;
}
.press-offer[data-mark='right'] {
  animation: press-cheer 0.55s var(--spring);
}
.press-offer[data-mark='wrong'],
.press-rung[data-mark='wrong'] {
  background: #ffd3ce !important;
  color: var(--navy) !important;
  opacity: 1;
}
.press-offer[data-mark='wrong'] {
  animation: press-shake 0.4s;
}
@keyframes press-cheer {
  from {
    scale: 0.86;
  }
}
@keyframes press-shake {
  25% {
    translate: calc(-8 * var(--u)) 0;
  }
  50% {
    translate: calc(7 * var(--u)) 0;
  }
  75% {
    translate: calc(-4 * var(--u)) 0;
  }
}
.press-rung {
  font-size: calc(20 * var(--u));
}
.press-play-foot {
  position: absolute;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: calc(18 * var(--u));
}
.press-play-foot strong {
  font-size: calc(26 * var(--u));
  color: #b3170b;
}
.press-play-foot strong[data-right='true'] {
  color: #006a3b;
}
.press-ink {
  height: calc(50 * var(--u));
  padding: 0 calc(28 * var(--u)) !important;
  border-radius: calc(25 * var(--u)) !important;
  background: var(--navy) !important;
  color: #fff !important;
  font-size: calc(19 * var(--u));
  font-weight: 700;
  transition: scale 0.35s var(--spring);
}
.press-ink:hover {
  scale: 1.05;
}
.press-play-form .press-error {
  position: absolute;
  left: 0;
  bottom: calc(14 * var(--u));
}
.press-result {
  position: absolute;
  left: calc(190 * var(--u));
  top: calc(40 * var(--u));
  width: calc(590 * var(--u));
  height: calc(612 * var(--u));
  padding: calc(34 * var(--u)) calc(44 * var(--u));
  background:
    linear-gradient(
      90deg,
      transparent calc(30 * var(--u)),
      #ff8d86 0 calc(32 * var(--u)),
      transparent 0
    ),
    repeating-linear-gradient(transparent 0 calc(31 * var(--u)), #cfe0f3 0 calc(32 * var(--u))),
    #fff;
  rotate: -1.4deg;
  box-shadow:
    0 0 0 1px rgb(29 43 92 / 0.14),
    0 calc(26 * var(--u)) calc(46 * var(--u)) calc(-16 * var(--u)) rgb(29 43 92 / 0.5);
  animation: press-deal 0.6s cubic-bezier(0.2, 1.2, 0.4, 1);
}
.press-score {
  position: absolute;
  right: calc(28 * var(--u));
  top: calc(20 * var(--u));
  display: grid;
  place-content: center;
  justify-items: center;
  width: calc(206 * var(--u));
  height: calc(176 * var(--u));
  color: #d8362a !important;
  rotate: 5deg;
}
.press-score svg {
  position: absolute;
  inset: 0;
  overflow: visible;
}
.press-score path {
  fill: none;
  stroke: #ff5b4d;
  stroke-width: 6;
  stroke-linecap: round;
  stroke-dasharray: 1;
  animation: press-draw 0.8s 0.45s cubic-bezier(0.5, 0, 0.2, 1) both;
}
@keyframes press-draw {
  from {
    stroke-dashoffset: 1;
  }
}
.press-score b {
  font-size: calc(88 * var(--u));
  line-height: 0.95;
}
.press-score span {
  color: var(--navy);
  font-size: calc(18 * var(--u));
  font-style: italic;
}
.press-play .press-result h3 {
  width: calc(290 * var(--u));
  height: calc(158 * var(--u));
  margin: calc(7 * var(--u)) 0 0;
  font-size: calc(58 * var(--u));
  line-height: calc(64 * var(--u));
}
.press-result li {
  display: flex;
  align-items: center;
  gap: calc(14 * var(--u));
  height: calc(32 * var(--u));
  font-size: calc(17 * var(--u));
}
.press-result li svg {
  flex: none;
  width: calc(26 * var(--u));
  height: calc(26 * var(--u));
  fill: none;
  stroke: #ff5b4d;
  stroke-width: 3.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  animation: press-stamp 0.35s calc(1s + var(--at) * 0.12s) cubic-bezier(0.2, 1.5, 0.5, 1) both;
}
.press-result li[data-right='true'] svg {
  stroke: var(--green);
}
.press-result li span {
  overflow: hidden;
  flex: 1;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.press-result li b {
  flex: none;
}
.press-result .press-close {
  position: absolute;
  right: calc(34 * var(--u));
  bottom: calc(30 * var(--u));
}

.press-leave {
  position: absolute;
  left: 50%;
  bottom: calc(22 * var(--u));
  height: calc(36 * var(--u));
  translate: -50% 0;
  font-size: calc(17 * var(--u));
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

@container press (max-width: 640px) {
  .press-desk {
    --u: calc(100cqw / 390);
    height: calc(800 * var(--u));
  }
  .press-note {
    left: calc(16 * var(--u));
    top: calc(14 * var(--u));
    width: calc(118 * var(--u));
    height: calc(104 * var(--u));
    padding: calc(10 * var(--u));
  }
  .press-note strong {
    font-size: calc(20 * var(--u));
  }
  .press-note span {
    font-size: calc(15 * var(--u));
  }
  .press-note small {
    margin: 0;
    font-size: calc(12 * var(--u));
  }
  .press-start {
    left: auto;
    right: calc(14 * var(--u));
    top: calc(10 * var(--u));
    bottom: auto;
    width: calc(102 * var(--u));
    height: calc(102 * var(--u));
    font-size: calc(12.5 * var(--u));
  }
  .press-start svg {
    width: calc(26 * var(--u));
    height: calc(26 * var(--u));
  }
  .press-stack {
    left: calc(14 * var(--u));
    top: calc(164 * var(--u));
    width: calc(362 * var(--u));
    height: calc(368 * var(--u));
  }
  .press-field-kind {
    left: calc(8 * var(--u));
  }
  .press-tab {
    height: calc(40 * var(--u));
    padding: 0 calc(10 * var(--u));
    font-size: calc(14 * var(--u));
  }
  .press-tab:has(input:checked) {
    height: calc(44 * var(--u));
  }
  .press-number {
    left: calc(22 * var(--u));
    top: calc(24 * var(--u));
  }
  .press-field-prompt {
    left: calc(22 * var(--u));
    top: calc(60 * var(--u));
    width: calc(318 * var(--u));
  }
  .press-field-prompt textarea {
    height: calc(136 * var(--u));
    font-size: calc(27 * var(--u)) !important;
  }
  .press-motif {
    top: auto;
    bottom: calc(14 * var(--u));
    right: auto;
    left: calc(16 * var(--u));
    width: calc(92 * var(--u));
    height: calc(92 * var(--u));
  }
  .press-preview {
    left: calc(22 * var(--u));
    right: calc(16 * var(--u));
    bottom: calc(104 * var(--u));
    gap: calc(6 * var(--u));
  }
  .press-preview li {
    height: calc(28 * var(--u));
    padding: 0 calc(10 * var(--u));
    font-size: calc(14 * var(--u));
  }
  .press-flip {
    height: calc(44 * var(--u));
  }
  .press-ask {
    left: calc(20 * var(--u));
    font-size: calc(17 * var(--u)) !important;
  }
  .press-pile,
  .press-field-truth {
    inset: calc(54 * var(--u)) calc(16 * var(--u)) calc(76 * var(--u));
  }
  .press-choices {
    grid-template-columns: 1fr;
    gap: calc(7 * var(--u));
  }
  .press-choice {
    padding: calc(4 * var(--u)) calc(12 * var(--u)) calc(4 * var(--u)) calc(6 * var(--u));
  }
  .press-stamp {
    width: calc(46 * var(--u));
    height: calc(46 * var(--u));
  }
  .press-choice[data-right='true'] .press-stamp > span {
    font-size: calc(13 * var(--u));
  }
  .press-half {
    font-size: calc(42 * var(--u));
  }
  .press-pile > .press-error {
    bottom: calc(-46 * var(--u));
    width: calc(130 * var(--u));
  }
  .press-steps:has(> .press-error) .press-more {
    left: 0;
    bottom: 0;
  }
  .press-tools {
    left: calc(14 * var(--u));
    right: calc(14 * var(--u));
    top: calc(550 * var(--u));
    grid-template-columns: repeat(4, 1fr);
    width: auto;
  }
  .press-tools button {
    height: calc(40 * var(--u));
    padding: 0 calc(4 * var(--u));
    border-radius: calc(8 * var(--u));
    font-size: calc(13 * var(--u));
    text-align: center;
  }
  .press-tools button::before {
    display: none;
  }
  .press-fan {
    bottom: calc(-10 * var(--u));
    height: calc(200 * var(--u));
  }
  .press-mini {
    --step: min(52, 250 / var(--count));
    width: calc(84 * var(--u));
    height: calc(150 * var(--u));
    left: calc((var(--slot) * var(--step) - 34) * var(--u));
    top: calc((46 + var(--slot) * var(--slot) * 3) * var(--u));
  }
  .press-mini-text {
    font-size: calc(12 * var(--u));
    -webkit-line-clamp: 5;
  }
  .press-mini-points {
    display: none;
  }
  .press-play-card {
    left: calc(14 * var(--u));
    top: calc(40 * var(--u));
    width: calc(362 * var(--u));
    height: calc(640 * var(--u));
    padding: calc(24 * var(--u)) calc(22 * var(--u));
  }
  .press-play-card .press-motif {
    display: none;
  }
  .press-play h3 {
    width: 100%;
    font-size: calc(29 * var(--u));
  }
  .press-play-form {
    inset: calc(240 * var(--u)) calc(22 * var(--u)) calc(24 * var(--u));
  }
  .press-result {
    left: calc(12 * var(--u));
    top: calc(30 * var(--u));
    width: calc(366 * var(--u));
    height: calc(700 * var(--u));
    padding: calc(200 * var(--u)) calc(14 * var(--u)) 0 calc(42 * var(--u));
  }
  .press-play .press-result h3 {
    width: 100%;
    height: calc(72 * var(--u));
    margin-top: calc(24 * var(--u));
    font-size: calc(35 * var(--u));
    line-height: calc(32 * var(--u));
  }
  .press-result li {
    gap: calc(8 * var(--u));
    font-size: calc(14.5 * var(--u));
  }
  .press-offers {
    height: calc(240 * var(--u));
  }
  .press-offers[data-kind='choice'] {
    grid-template-columns: 1fr;
  }
  .press-offers[data-kind='truth'] .press-offer {
    padding: 0 !important;
    font-size: calc(36 * var(--u));
  }
  .press-rung {
    height: calc(48 * var(--u));
  }
  .press-play-form .press-error {
    bottom: calc(62 * var(--u));
  }
}
@media (prefers-reduced-motion: reduce) {
  .press *,
  .press *::before,
  .press *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};