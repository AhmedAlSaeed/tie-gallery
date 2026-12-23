var e=`.reel {
  --ink: #071114;
  --lime: #d6ff4f;
  --chalk: #f1f7f3;
  --type: 'Avenir Next Condensed', 'Noto Sans', 'Roboto Condensed', 'Arial Narrow', sans-serif;
  --spring: linear(0, 0.36 9%, 1.02 24%, 1.17 32%, 1.12 41%, 0.98 56%, 0.965 63%, 1);
  --example-focus: #d6ff4f;
  --example-halo: #071114;
  container: reel / inline-size;
  width: 100%;
  color: var(--chalk);
  font-family: var(--type);
  font-stretch: condensed;
}
.reel *,
.reel *::before,
.reel *::after {
  box-sizing: border-box;
}
.reel :is(button, input) {
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: none;
  color: inherit;
  font-family: var(--type);
  font-stretch: inherit;
  letter-spacing: 0;
  text-transform: none;
}
.reel button {
  cursor: pointer;
}
.reel :is(p, h3, dl, dd, dt) {
  margin: 0;
  padding: 0;
  color: inherit;
  font-family: var(--type);
}
.reel-sheet {
  position: absolute;
}
.reel-hidden {
  position: absolute;
  overflow: hidden;
  width: 1px;
  height: 1px;
  clip-path: inset(50%);
}
.reel-stage {
  --u: calc(100cqw / 970);
  --shade: #04191f;
  position: relative;
  height: calc(690 * var(--u));
  overflow: clip;
  background: var(--ink);
}
.reel-stage[data-scene='copper'] {
  --shade: #230a24;
}
.reel-stage[data-scene='bakery'] {
  --shade: #12082e;
}
.reel-stage[data-scene='lift'] {
  --shade: #03110b;
}
.reel-stage[data-scene='tigers'] {
  --shade: #22070b;
}
.reel-stage[data-scene='choir'] {
  --shade: #070b2e;
}

.reel-scene {
  position: absolute;
  inset: 0;
  overflow: clip;
  transform-origin: 0 0;
  transition:
    transform 0.9s cubic-bezier(0.3, 0, 0.1, 1),
    border-radius 0.9s;
}
.reel-under,
.reel-under svg,
.reel-layers,
.reel-layer,
.reel-layer svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.reel-under {
  filter: brightness(0.35);
}
.reel-layers {
  animation: reel-cut 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
}
@keyframes reel-cut {
  from {
    opacity: 0;
    scale: 1.06;
  }
}
.reel-layer {
  will-change: transform;
  transition: transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.reel-layer svg {
  overflow: visible;
}
.reel-shade {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      transparent 46%,
      color-mix(in srgb, var(--shade) 84%, transparent) 60%,
      var(--ink) 76%
    ),
    linear-gradient(
      90deg,
      color-mix(in srgb, var(--shade) 92%, transparent) 6%,
      color-mix(in srgb, var(--shade) 55%, transparent) 36%,
      transparent 58%
    ),
    linear-gradient(color-mix(in srgb, var(--shade) 75%, transparent), transparent 14%);
  transition: opacity 0.5s;
}

.reel-front {
  position: absolute;
  inset: 0;
  transition:
    opacity 0.4s,
    translate 0.7s cubic-bezier(0.3, 0, 0.1, 1);
}
.reel-stage[data-ending='true'] .reel-front {
  opacity: 0;
  translate: 0 calc(40 * var(--u));
}
.reel-form {
  display: contents;
}
.reel-field-search {
  position: absolute;
  right: calc(306 * var(--u));
  top: calc(22 * var(--u));
  z-index: 2;
}
.reel-search {
  position: relative;
  display: block;
  width: calc(176 * var(--u));
}
.reel-search input:focus {
  outline: calc(2 * var(--u)) solid var(--lime) !important;
  outline-offset: 2px;
  box-shadow: none !important;
}
.reel-search svg {
  position: absolute;
  left: calc(13 * var(--u));
  top: calc(10 * var(--u));
  width: calc(18 * var(--u));
  height: calc(18 * var(--u));
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
}
.reel-search input {
  width: 100%;
  height: calc(38 * var(--u));
  padding: 0 calc(12 * var(--u)) 0 calc(40 * var(--u));
  border-radius: calc(19 * var(--u));
  background: rgb(7 17 20 / 0.62);
  color: var(--chalk);
  font-size: calc(16 * var(--u));
  font-weight: 600;
  box-shadow: inset 0 0 0 1px rgb(241 247 243 / 0.24);
}
.reel-search input::placeholder {
  color: #cddad4;
  opacity: 1;
}
.reel-search input::-webkit-search-cancel-button {
  filter: invert(1);
}
.reel-field-filter {
  position: absolute;
  right: calc(36 * var(--u));
  top: calc(22 * var(--u));
  z-index: 2;
}
.reel-filter {
  display: flex;
  height: calc(38 * var(--u));
  padding: calc(4 * var(--u));
  border-radius: calc(19 * var(--u));
  background: rgb(7 17 20 / 0.72);
  box-shadow: inset 0 0 0 1px rgb(241 247 243 / 0.24);
}
.reel-filter label {
  position: relative;
  display: grid;
  place-items: center;
  padding: 0 calc(15 * var(--u));
  border-radius: calc(15 * var(--u));
  font-size: calc(15.5 * var(--u));
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}
.reel-filter label:has(input:checked) {
  background: var(--lime);
  color: var(--ink);
}
.reel-filter input,
.reel-tile input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.reel-copy {
  position: absolute;
  left: calc(36 * var(--u));
  top: calc(18 * var(--u));
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  width: calc(500 * var(--u));
  height: calc(374 * var(--u));
  pointer-events: none;
}
.reel-copy button {
  pointer-events: auto;
}
.reel-title {
  animation: reel-rise 0.6s cubic-bezier(0.2, 0.9, 0.2, 1);
}
@keyframes reel-rise {
  from {
    opacity: 0;
    translate: 0 calc(22 * var(--u));
  }
}
.reel-title p:first-child {
  margin-bottom: calc(8 * var(--u));
  color: var(--lime);
  font-size: calc(17 * var(--u));
  font-weight: 700;
}
.reel-title p:last-child {
  max-width: calc(330 * var(--u));
  margin-top: calc(12 * var(--u));
  font-size: calc(17.5 * var(--u));
  font-weight: 500;
  line-height: 1.35;
}
.reel-lockup {
  display: block;
  font-family:
    Impact, 'Avenir Next Condensed', 'Noto Sans', 'Roboto Condensed', 'Arial Narrow', sans-serif !important;
  font-size: calc(var(--size) * var(--fit, 1) * var(--u));
  font-stretch: extra-condensed;
  font-weight: 900;
  line-height: 0.86;
  text-wrap: balance;
  text-transform: uppercase;
  --size: 104;
}
.reel-lockup[data-scene='salt'] {
  --size: 116;
  letter-spacing: -0.02em;
}
.reel-lockup[data-scene='copper'] {
  --size: 112;
  color: #ffd68a;
  font-style: italic;
}
.reel-lockup[data-scene='bakery'] {
  --size: 100;
  padding-bottom: 0.12em;
  color: #ffe08a;
  text-transform: none;
  letter-spacing: -0.035em;
}
.reel-lockup[data-scene='lift'] {
  --size: 88;
  color: #e6ffa8;
  letter-spacing: 0.01em;
}
.reel-lockup[data-scene='tigers'] {
  --size: 112;
  color: #ffb04a;
}
.reel-lockup[data-scene='choir'] {
  --size: 112;
  color: #ffd9c9;
  letter-spacing: 0.02em;
}

.reel-now {
  display: flex;
  align-items: center;
  gap: calc(14 * var(--u));
  height: calc(66 * var(--u));
  margin-top: calc(18 * var(--u));
}
.reel-now p {
  display: grid;
  gap: calc(1 * var(--u));
  min-width: calc(140 * var(--u));
}
.reel-now small {
  font-size: calc(14.5 * var(--u));
  font-weight: 500;
}
.reel-now strong {
  font-size: calc(22 * var(--u));
  font-weight: 800;
  line-height: 1.15;
}
.reel-ring {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: calc(64 * var(--u));
  height: calc(64 * var(--u));
}
.reel-ring svg {
  position: absolute;
  inset: 0;
  overflow: visible;
  rotate: -90deg;
}
.reel-ring circle {
  fill: none;
  stroke: rgb(241 247 243 / 0.22);
  stroke-width: 10;
}
.reel-ring .reel-ring-done {
  stroke: var(--lime);
  stroke-dasharray: 1;
  transition: stroke-dashoffset 0.8s cubic-bezier(0.3, 0, 0.1, 1);
}
.reel-ring b {
  font-size: calc(22 * var(--u));
  font-weight: 800;
}
.reel-ring small {
  font-size: calc(15 * var(--u));
  font-weight: 600;
}
.reel-go {
  flex: none;
  height: calc(42 * var(--u));
  padding: 0 calc(20 * var(--u)) !important;
  border-radius: calc(21 * var(--u)) !important;
  background: var(--lime) !important;
  color: var(--ink) !important;
  font-size: calc(17 * var(--u));
  font-weight: 800;
  transition: scale 0.4s var(--spring);
}
.reel-go:hover {
  scale: 1.05;
}
.reel-go:active {
  scale: 0.96;
}
.reel-quiet {
  flex: none;
  height: calc(42 * var(--u));
  padding: 0 calc(8 * var(--u)) !important;
  font-size: calc(16 * var(--u));
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 0.25em;
}

.reel-episodes {
  position: absolute;
  left: calc(36 * var(--u));
  right: calc(36 * var(--u));
  top: calc(406 * var(--u));
}
.reel [data-tie-field] {
  display: contents;
}
.reel-row {
  display: flex;
  gap: calc(20 * var(--u));
}
.reel-season {
  flex: var(--count) 1 0;
  max-width: calc(var(--count) * 150 * var(--u));
  animation: reel-rise 0.5s cubic-bezier(0.2, 0.9, 0.2, 1);
}
.reel-season-name {
  display: block;
  margin-bottom: calc(7 * var(--u));
  font-size: calc(14 * var(--u));
  font-weight: 700;
}
.reel-tiles {
  display: flex;
  gap: calc(8 * var(--u));
}
.reel-tile {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  cursor: pointer;
}
.reel-frame {
  position: relative;
  display: block;
  overflow: hidden;
  height: calc(62 * var(--u));
  border-radius: calc(7 * var(--u));
  background: var(--shade);
  transition: scale 0.4s var(--spring);
}
.reel-tile:hover .reel-frame {
  scale: 1.05;
}
.reel-tile:active .reel-frame {
  scale: 0.96;
}
.reel-frame > svg:first-child {
  width: 100%;
  height: 100%;
}
.reel-frame::after {
  position: absolute;
  inset: 0;
  background: var(--ink);
  opacity: 0;
  content: '';
  transition: opacity 0.3s;
}
.reel-tile[data-seen='true'] .reel-frame::after {
  opacity: 0.62;
}
.reel-tick {
  position: absolute;
  left: calc(50% - 15 * var(--u));
  top: calc(50% - 15 * var(--u));
  z-index: 1;
  width: calc(30 * var(--u));
  height: calc(30 * var(--u));
  fill: none;
  stroke: var(--lime);
  stroke-width: 3.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.reel-tick path {
  stroke-dasharray: 1.1;
  stroke-dashoffset: 1.1;
  opacity: 0;
  transition: stroke-dashoffset 0.35s ease-out;
}
.reel-tile[data-seen='true'] .reel-tick path {
  stroke-dashoffset: 0;
  opacity: 1;
}
.reel-name {
  display: block;
  overflow: hidden;
  margin-top: calc(5 * var(--u));
  font-size: calc(14 * var(--u));
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.reel-name b {
  color: var(--lime);
  font-weight: 800;
}

.reel-strip {
  position: absolute;
  left: calc(36 * var(--u));
  right: calc(36 * var(--u));
  bottom: calc(14 * var(--u));
  display: flex;
  gap: calc(12 * var(--u));
}
.reel-poster {
  position: relative;
  overflow: hidden;
  width: calc(139.6 * var(--u));
  height: calc(140 * var(--u));
  border-radius: calc(9 * var(--u)) !important;
  background: var(--shade) !important;
  text-align: left;
  transform: translateX(var(--shift));
  transition:
    scale 0.4s var(--spring),
    box-shadow 0.2s;
  touch-action: pan-y;
}
.reel-strip[data-dragging='true'] .reel-poster {
  transition: transform 0.3s cubic-bezier(0.2, 1.1, 0.4, 1);
}
.reel-poster[data-held='true'] {
  z-index: 2;
  scale: 1.06;
  rotate: 2deg;
  box-shadow: 0 calc(16 * var(--u)) calc(30 * var(--u)) rgb(0 0 0 / 0.6);
  transition: none !important;
  cursor: grabbing;
}
.reel-poster:hover {
  scale: 1.03;
}
.reel-poster[aria-current='true'] {
  box-shadow:
    0 0 0 calc(2 * var(--u)) var(--ink),
    0 0 0 calc(5 * var(--u)) var(--lime);
}
.reel-poster > svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.reel-poster::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 30%, rgb(4 10 12 / 0.88) 82%);
  content: '';
}
.reel-poster .reel-lockup {
  --fit: 0.255;
  position: absolute;
  left: calc(10 * var(--u));
  right: calc(8 * var(--u));
  bottom: calc(17 * var(--u));
  z-index: 1;
  line-height: 0.92;
}
.reel-place {
  position: absolute;
  left: calc(9 * var(--u));
  top: calc(4 * var(--u));
  z-index: 1;
  font-size: calc(26 * var(--u));
  font-weight: 900;
  text-shadow: 0 1px calc(6 * var(--u)) rgb(0 0 0 / 0.75);
}
.reel-bar {
  position: absolute;
  right: calc(10 * var(--u));
  bottom: calc(8 * var(--u));
  left: calc(10 * var(--u));
  z-index: 1;
  height: calc(4 * var(--u));
  border-radius: calc(2 * var(--u));
  background: rgb(241 247 243 / 0.32);
}
.reel-bar::after {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--lime);
  transform: scaleX(var(--done));
  transform-origin: 0 0;
  transition: transform 0.6s cubic-bezier(0.3, 0, 0.1, 1);
  content: '';
}

.reel-stage[data-empty='true'] .reel-scene {
  filter: grayscale(1) brightness(0.45);
}
.reel-none {
  position: absolute;
  left: calc(36 * var(--u));
  top: calc(210 * var(--u));
  display: grid;
  gap: calc(16 * var(--u));
  justify-items: start;
}
.reel-none h3 {
  width: calc(480 * var(--u));
  font-size: calc(84 * var(--u));
  font-stretch: extra-condensed;
  font-weight: 900;
  line-height: 0.9;
  text-transform: uppercase;
}
.reel-none p {
  font-size: calc(18 * var(--u));
}

.reel-stage[data-ending='true'] .reel-scene {
  border-radius: calc(26 * var(--u));
  transform: translate(calc(44 * var(--u)), calc(94 * var(--u))) scale(0.52);
}
.reel-stage[data-ending='true'] .reel-shade {
  opacity: 0;
}
.reel-credits {
  position: absolute;
  inset: 0;
  overflow: clip;
}
.reel-roll {
  position: absolute;
  left: calc(590 * var(--u));
  top: calc(92 * var(--u));
  width: calc(340 * var(--u));
  text-align: center;
  animation: reel-roll 7s cubic-bezier(0.25, 0.4, 0.4, 1) both;
}
@keyframes reel-roll {
  from {
    transform: translateY(calc(600 * var(--u)));
  }
}
.reel-roll dl {
  display: grid;
  gap: calc(17 * var(--u));
}
.reel-roll dt {
  font-size: calc(15 * var(--u));
  font-weight: 500;
}
.reel-roll dd {
  font-size: calc(27 * var(--u));
  font-stretch: extra-condensed;
  font-weight: 800;
  line-height: 1.1;
}
.reel-roll p {
  margin-top: calc(30 * var(--u));
  color: var(--lime);
  font-size: calc(19 * var(--u));
  font-weight: 600;
  line-height: 1.35;
  text-wrap: balance;
}
.reel-end {
  position: absolute;
  left: calc(44 * var(--u));
  top: calc(478 * var(--u));
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: calc(16 * var(--u)) calc(14 * var(--u));
  width: calc(500 * var(--u));
  animation: reel-rise 0.7s 0.7s both;
}
.reel-end strong {
  width: 100%;
  font-size: calc(46 * var(--u));
  font-stretch: extra-condensed;
  font-weight: 900;
  line-height: 1;
}

@container reel (max-width: 640px) {
  .reel-stage {
    --u: calc(100cqw / 390);
    height: calc(800 * var(--u));
  }
  .reel-layers,
  .reel-under {
    left: calc(-290 * var(--u));
    width: calc(700 * var(--u));
    height: calc(498 * var(--u));
  }
  .reel-shade {
    background:
      linear-gradient(
        transparent 14%,
        color-mix(in srgb, var(--shade) 80%, transparent) 36%,
        var(--ink) 58%
      ),
      linear-gradient(color-mix(in srgb, var(--shade) 85%, transparent), transparent 16%);
  }
  .reel-field-search {
    right: auto;
    left: calc(14 * var(--u));
    top: calc(12 * var(--u));
  }
  .reel-search {
    width: calc(362 * var(--u));
  }
  .reel-search input {
    height: calc(44 * var(--u));
    border-radius: calc(22 * var(--u));
  }
  .reel-search svg {
    top: calc(13 * var(--u));
  }
  .reel-field-filter {
    left: calc(14 * var(--u));
    right: auto;
    top: calc(64 * var(--u));
  }
  .reel-filter {
    width: calc(362 * var(--u));
    height: calc(44 * var(--u));
    border-radius: calc(22 * var(--u));
  }
  .reel-filter label {
    flex: 1;
    border-radius: calc(18 * var(--u));
  }
  .reel-copy {
    left: calc(16 * var(--u));
    top: calc(158 * var(--u));
    width: calc(358 * var(--u));
    height: calc(320 * var(--u));
  }
  .reel-title .reel-lockup {
    --fit: 0.7;
  }
  .reel-title p:last-child {
    margin-top: calc(8 * var(--u));
  }
  .reel-now {
    flex-wrap: wrap;
    height: auto;
    gap: calc(10 * var(--u));
  }
  .reel-now p {
    flex: 1;
  }
  .reel-now .reel-go {
    height: calc(46 * var(--u));
  }
  .reel-episodes {
    left: 0;
    right: 0;
    top: calc(496 * var(--u));
    overflow-x: auto;
    padding: calc(4 * var(--u)) calc(16 * var(--u)) calc(8 * var(--u));
    scrollbar-width: none;
  }
  .reel-row {
    width: max-content;
  }
  .reel-tile {
    flex: 0 0 calc(104 * var(--u));
  }
  .reel-strip {
    left: 0;
    right: 0;
    bottom: calc(10 * var(--u));
    overflow-x: auto;
    padding: calc(8 * var(--u)) calc(16 * var(--u));
    scrollbar-width: none;
  }
  .reel-poster {
    flex: none;
    width: calc(124 * var(--u));
    touch-action: pan-x;
  }
  .reel-poster .reel-lockup {
    --fit: 0.23;
  }
  .reel-none {
    left: calc(16 * var(--u));
  }
  .reel-none h3 {
    width: calc(340 * var(--u));
    font-size: calc(64 * var(--u));
  }
  .reel-stage[data-ending='true'] .reel-scene {
    transform: translate(calc(30 * var(--u)), calc(20 * var(--u))) scale(0.85);
    clip-path: inset(0 0 62% 0 round calc(20 * var(--u)));
  }
  .reel-roll {
    left: calc(25 * var(--u));
    top: calc(300 * var(--u));
  }
  .reel-roll dl {
    gap: calc(8 * var(--u));
  }
  .reel-roll dd {
    font-size: calc(21 * var(--u));
  }
  .reel-roll p {
    margin-top: calc(12 * var(--u));
    font-size: calc(16 * var(--u));
  }
  .reel-end {
    left: 0;
    right: 0;
    top: auto;
    bottom: 0;
    width: auto;
    padding: calc(20 * var(--u)) calc(20 * var(--u));
    background: var(--ink);
  }
  .reel-end strong {
    font-size: calc(32 * var(--u));
  }
}
@media (prefers-reduced-motion: reduce) {
  .reel *,
  .reel *::before,
  .reel *::after {
    animation: none !important;
    transition: none !important;
  }
  .reel-layer {
    transform: none !important;
  }
}
`;export{e as default};