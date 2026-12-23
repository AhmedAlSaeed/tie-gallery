var e=`.pk-stage {
  --ink: #2a2030;
  --glow: #ffd98a;
  --pale: #f2ffe9;
  --serif: 'Iowan Old Style', 'Palatino Linotype', Palatino, P052, 'Book Antiqua', Georgia, serif;
  position: relative;
  isolation: isolate;
  overflow: clip;
  container-type: inline-size;
  border-radius: 26px;
  color: var(--pale);
  background: radial-gradient(
    60% 62% at 50% 40%,
    #f6ffc9 0,
    #a6e3b4 26%,
    #3f9b88 56%,
    #123c44 100%
  );
  font-family: var(--serif);
  user-select: none;

  & :focus-visible {
    outline: 3px solid #fff;
    outline-offset: 3px;
  }
  & button {
    font: inherit;
    color: inherit;
    cursor: pointer;
    border: 0;
    background: none;
    padding: 0;
  }
  & fieldset {
    border: 0;
    margin: 0;
    padding: 0;
    min-width: 0;
  }
  & input[type='radio'] {
    position: absolute;
    opacity: 0;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    cursor: pointer;
  }
  & .pk-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    margin: 0;
  }

  & .pk-glade,
  & .pk-glade > svg,
  & .pk-rays {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  & .pk-glade {
    z-index: -1;
  }
  & .pk-rays {
    background: conic-gradient(
      from 150deg at 50% -8%,
      transparent 0 8deg,
      #fffbd055 12deg,
      transparent 17deg 23deg,
      #fffbd077 28deg,
      transparent 34deg 40deg,
      #fffbd055 45deg,
      transparent 51deg
    );
    z-index: 1;
  }
  & .pk-glade > .pk-tree {
    width: calc(50% - 152px);
  }
  & .pk-glade > .pk-tree-right {
    left: auto;
    right: 0;
    transform: scaleX(-1);
  }
  & .pk-glade > .pk-branch {
    height: 84px;
    top: 12px;
  }
  & .pk-glade > .pk-ground {
    top: auto;
    bottom: 0;
    height: 232px;
  }
  & .pk-firefly {
    position: absolute;
    width: var(--size);
    height: var(--size);
    border-radius: 50%;
    background: #fff7c2;
    box-shadow:
      0 0 8px 2px #ffe07a,
      0 0 22px 6px #ffd36a66;
    animation: pk-drift 9s ease-in-out infinite alternate;
  }

  & .pk-form {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 304px minmax(0, 1fr);
    grid-template-areas:
      'keep keep keep'
      'eyes card ears'
      'mood coat shelf';
    grid-template-rows: 186px 296px auto;
    column-gap: 26px;
    max-width: 1080px;
    margin: 0 auto;
    padding: 0 22px 20px;
  }
  & [data-tie-field] {
    display: contents;
  }
  & .pk-legend {
    display: block;
    font: 700 13px/1 var(--serif);
    letter-spacing: 0.02em;
    color: var(--glow);
    padding: 0;
  }

  & .pk-chips {
    display: flex;
    flex-wrap: wrap;
  }
  & .pk-chip {
    position: relative;
    display: grid;
    align-content: start;
    justify-items: center;
    cursor: pointer;
    border-radius: 16px;
    transition: transform 0.35s cubic-bezier(0.3, 1.8, 0.5, 1);
  }
  & .pk-chip-name {
    background: #0d1f249e;
    font-size: 13px;
    line-height: 1.2;
    padding: 2px 8px;
    border-radius: 99px;
    transition:
      background 0.2s,
      color 0.2s;
  }
  & .pk-chip-art {
    display: block;
  }
  & .pk-chip svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  & .pk-chip[data-on] .pk-chip-name {
    background: var(--glow);
    color: var(--ink);
    font-weight: 700;
  }
  & .pk-chip:has(:focus-visible),
  & .pk-stone:has(:focus-visible) {
    outline: 3px solid #fff;
    outline-offset: 2px;
  }

  & .pk-keepsake {
    grid-area: keep;
  }
  & .pk-keepsake .pk-legend {
    position: absolute;
    left: 22px;
    top: 11px;
    color: #fff3cf;
  }
  & .pk-keepsake .pk-chips {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr)) 316px repeat(3, minmax(0, 1fr));
    padding-top: 52px;
  }
  & .pk-keepsake .pk-chip:nth-child(4) {
    grid-column: 5;
  }
  & .pk-keepsake .pk-chip {
    transform-origin: 50% -20px;
    padding-top: 22px;
  }
  & .pk-keepsake .pk-chip::before {
    content: '';
    position: absolute;
    top: -8px;
    width: 2px;
    height: 38px;
    background: #ecd6a8;
  }
  & .pk-keepsake .pk-chip:nth-child(3n + 2) {
    margin-top: 16px;
  }
  & .pk-keepsake .pk-chip-art {
    width: 82px;
    height: 64px;
    filter: drop-shadow(0 6px 5px #0b1218aa);
  }
  & .pk-keepsake .pk-chip:hover {
    animation: pk-swing 1.4s ease-in-out;
  }
  & .pk-keepsake .pk-chip[data-on] .pk-chip-art {
    filter: drop-shadow(0 0 10px #ffd98a) drop-shadow(0 0 22px #ffd98acc);
  }

  & .pk-eyes {
    grid-area: eyes;
    padding-top: 26px;
  }
  & .pk-eyes .pk-legend,
  & .pk-ears .pk-legend {
    margin-bottom: 12px;
  }
  & .pk-eyes .pk-chips {
    gap: 16px 14px;
    justify-content: center;
    padding-right: 6px;
  }
  & .pk-eyes .pk-chip-art {
    width: 84px;
    height: 66px;
    overflow: hidden;
    border-radius: 52% 48% 46% 54% / 56% 50% 50% 44%;
    background: radial-gradient(circle at 50% 70%, #3a2a34 0, #0c0911 75%);
    box-shadow:
      inset 0 7px 12px #000,
      0 0 0 5px #5d3f36,
      0 0 0 7px #86583d,
      0 4px 0 8px #2a1c22;
  }
  & .pk-eyes .pk-chip {
    gap: 7px;
  }
  & .pk-eyes .pk-chip svg {
    margin-top: 4px;
  }
  & .pk-eyes .pk-chip:nth-child(2) {
    top: 10px;
  }
  & .pk-eyes .pk-chip:nth-child(4) {
    left: -8px;
  }
  & .pk-peek {
    fill: #a98672;
    transition: fill 0.25s;
  }
  & .pk-eyes .pk-chip[data-on] .pk-peek {
    fill: #ffd98a;
  }
  & .pk-eyes .pk-chip[data-on] .pk-chip-art {
    background: radial-gradient(circle at 50% 55%, #ffdf96 0, #c0702e 55%, #40201c 100%);
    box-shadow:
      inset 0 5px 9px #40201c,
      0 0 0 5px #b8793f,
      0 0 0 7px #ffd98a,
      0 0 26px 8px #ffbf5c88;
  }

  & .pk-ears {
    grid-area: ears;
    padding-top: 26px;
  }
  & .pk-ears .pk-legend {
    margin-left: 44px;
  }
  & .pk-ears .pk-chips {
    gap: 2px 8px;
    justify-content: center;
    padding-left: 6px;
  }
  & .pk-ears .pk-chip {
    width: 84px;
  }
  & .pk-ears .pk-chip-art {
    width: 84px;
    height: 80px;
  }
  & .pk-ears .pk-chip::after {
    content: '';
    order: 1;
    width: 92px;
    height: 17px;
    margin-top: -3px;
    border-radius: 40% 40% 60% 60% / 30% 30% 100% 100%;
    background: linear-gradient(#ffe3ae 0 22%, #d98a4b 24% 60%, #8d4a2d);
    box-shadow: 0 6px 8px #0b0a1488;
  }
  & .pk-ears .pk-chip-name {
    order: 2;
    margin-top: 5px;
  }
  & .pk-ears .pk-chip[data-on]::after {
    box-shadow: 0 0 22px 5px #ffc86bcc;
    background: linear-gradient(#fffbe0 0 22%, #ffc257 24% 60%, #d07a2e);
  }

  & .pk-chip:hover {
    transform: translateY(-3px);
  }
  & .pk-chip:active {
    transform: scale(0.94);
  }

  & .pk-card {
    grid-area: card;
    position: relative;
    z-index: 2;
    width: 304px;
    height: 436px;
    margin-top: -142px;
    perspective: 1100px;
  }
  & .pk-burst {
    position: absolute;
    left: 50%;
    top: 46%;
    pointer-events: none;
    z-index: 3;
  }
  & .pk-burst svg {
    position: absolute;
    width: 26px;
    height: 26px;
    margin: -13px;
    opacity: 0;
  }
  & .pk-spin,
  & .pk-tilt,
  & .pk-face {
    height: 100%;
    transform-style: preserve-3d;
  }
  & .pk-tilt {
    position: relative;
    transform: rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg));
  }
  & .pk-face,
  & .pk-back {
    position: absolute;
    inset: 0;
    border-radius: 20px;
  }
  & .pk-back {
    transform: rotateY(180deg);
    backface-visibility: hidden;
    overflow: hidden;
  }
  & .pk-back svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  & .pk-paper {
    position: absolute;
    inset: 0;
    border-radius: 20px;
    overflow: hidden;
    isolation: isolate;
    backface-visibility: hidden;
    background: radial-gradient(
      120% 60% at 50% 100%,
      color-mix(in oklab, var(--fur) 34%, #fff8e4),
      #fff8e4
    );
    box-shadow:
      inset 0 0 0 2px #fff,
      inset 0 0 0 9px color-mix(in oklab, var(--fur) 62%, #ffeab8),
      inset 0 0 0 10.5px var(--fur-deep),
      0 2px 0 1px var(--fur-deep),
      0 26px 44px -8px #06181fcc;
  }
  & .pk-window {
    position: absolute;
    left: 18px;
    right: 18px;
    top: 18px;
    width: 268px;
    height: 252px;
    border-radius: 12px;
    box-shadow: 0 0 0 2px var(--fur-deep);
  }
  & .pk-foil {
    --strength: 0.6;
    position: absolute;
    inset: 0;
    opacity: var(--strength);
    mix-blend-mode: hard-light;
    background: linear-gradient(
      112deg,
      #ff7ab8 0%,
      #ffcf5c 12%,
      #8dffa8 24%,
      #5ce1ff 36%,
      #b48cff 48%,
      #ff7ab8 60%,
      #ffcf5c 72%,
      #8dffa8 84%,
      #5ce1ff 100%
    );
    background-size: 240% 240%;
    background-position: var(--mx, 62%) var(--my, 30%);
    mask-image:
      repeating-linear-gradient(
        112deg,
        transparent 0 26px,
        #0007 44px,
        #000 58px,
        transparent 84px
      ),
      radial-gradient(circle, #000c 1.2px, transparent 1.7px);
    mask-size:
      260% 260%,
      9px 9px;
    mask-position:
      var(--mx, 62%) var(--my, 30%),
      0 0;
  }
  & .pk-card[data-rarity='Common'] .pk-foil {
    --strength: 0.34;
  }
  & .pk-card[data-rarity='Rare'] .pk-foil {
    --strength: 0.8;
  }
  & .pk-card[data-rarity='Mythic'] .pk-foil {
    --strength: 1;
  }
  & .pk-glint {
    position: absolute;
    inset: 0;
    background: radial-gradient(
      circle at var(--mx, 62%) var(--my, 30%),
      #ffffff80 0,
      #ffffff26 26%,
      transparent 52%
    );
    mix-blend-mode: soft-light;
  }
  & .pk-serial {
    position: absolute;
    inset: auto 24px 16px;
    margin: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--ink);
    font-size: 13px;
    line-height: 1;
    backface-visibility: hidden;
  }
  & .pk-serial strong {
    font-weight: 700;
  }
  & .pk-fields {
    position: absolute;
    inset: 0;
    transform-style: preserve-3d;
  }
  & .pk-stretch {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 162px;
    height: 326px;
    pointer-events: none;
    transform: translateZ(34px);
    backface-visibility: hidden;
  }
  & .pk-stretch .pk-line-label,
  & .pk-name .pk-line-label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  & .pk-body,
  & .pk-creature {
    width: 100%;
    height: 100%;
    display: block;
  }
  & .pk-creature {
    overflow: visible;
    filter: drop-shadow(0 10px 8px #10231f55);
  }
  & .pk-thumb {
    position: absolute;
    inset: 96px 40px 12px;
    pointer-events: auto;
    touch-action: none;
    cursor: grab;
    border-radius: 50% 50% 34% 34%;
  }
  & .pk-thumb:active {
    cursor: grabbing;
  }
  & .pk-thumb:focus-visible {
    outline: 3px solid var(--fur-deep);
    outline-offset: 4px;
    box-shadow: 0 0 0 4px #fff;
  }
  & .pk-thumb .pk-creature {
    position: absolute;
    inset: -96px -40px -12px;
    width: 304px;
    height: 326px;
    pointer-events: none;
  }

  & .pk-name {
    position: absolute;
    left: 22px;
    right: 22px;
    top: 272px;
    text-align: center;
    transform: translateZ(14px);
    backface-visibility: hidden;
  }
  & .pk-name input {
    width: 100%;
    border: 0;
    border-bottom: 2px dotted color-mix(in oklab, var(--fur-deep) 45%, transparent);
    background: none;
    text-align: center;
    color: var(--ink);
    font: 700 34px/1.12 var(--serif);
    letter-spacing: -0.02em;
    padding: 0;
    border-radius: 6px;
    user-select: text;
  }
  & .pk-name input:hover,
  & .pk-name input:focus {
    border-bottom-color: var(--fur-deep);
  }
  & .pk-write {
    position: relative;
    display: block;
    margin: 0 30px;
  }
  & .pk-write svg {
    position: absolute;
    right: -24px;
    bottom: 9px;
    width: 18px;
    fill: none;
    stroke: var(--fur-deep);
    stroke-width: 1.8;
    stroke-linejoin: round;
    opacity: 0.75;
    pointer-events: none;
  }
  & .pk-follow {
    display: none;
  }
  & .pk-name input::placeholder {
    color: #6b5a63;
  }
  & .pk-name input:focus-visible {
    outline: 3px solid var(--fur-deep);
    outline-offset: 1px;
  }
  & .pk-error {
    margin: 0;
    font-size: 14px;
    color: #9c1c2c;
    font-weight: 700;
  }
  & .pk-epithet,
  & .pk-quote {
    position: absolute;
    left: 24px;
    right: 24px;
    margin: 0;
    text-align: center;
    color: var(--ink);
    backface-visibility: hidden;
    text-wrap: balance;
  }
  & .pk-epithet {
    top: 313px;
    font-size: 14px;
  }
  & .pk-card:has(.pk-name [aria-invalid='true']) .pk-epithet {
    visibility: hidden;
  }
  & .pk-quote {
    top: 343px;
    font: italic 16px/1.3 var(--serif);
  }
  & .pk-dials {
    position: absolute;
    left: 18px;
    right: 18px;
    top: 332px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    transform: translateZ(14px);
    backface-visibility: hidden;
  }
  & .pk-dials .pk-line {
    display: grid;
    justify-items: center;
    color: var(--ink);
  }
  & .pk-dials .pk-line-label {
    order: 2;
    font-size: 13px;
    line-height: 1;
  }
  & .pk-shell {
    position: relative;
    display: block;
    width: 54px;
    height: 51px;
  }
  & .pk-shell svg {
    width: 54px;
    height: 54px;
    display: block;
    filter: drop-shadow(0 3px 2px #2a203055);
  }
  & .pk-shell input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: ew-resize;
    z-index: 1;
    touch-action: pan-y;
  }
  & .pk-shell:has(:focus-visible) {
    outline: 3px solid var(--fur-deep);
    border-radius: 50%;
  }
  & .pk-shell output {
    position: absolute;
    right: -10px;
    bottom: 0;
    min-width: 22px;
    padding: 2px 5px;
    text-align: center;
    border-radius: 99px;
    background: var(--ink);
    color: #fff8e4;
    font: 700 12px/1.2 var(--serif);
  }

  & .pk-squash {
    transform-box: view-box;
    transform-origin: 160px 330px;
    transform: rotate(var(--sway, 0deg))
      scale(calc(1 - var(--squash, 0) * 0.8), calc(1 + var(--squash, 0)));
  }
  & .pk-lean {
    transform-box: view-box;
    transform-origin: 160px 330px;
    transition: transform 0.5s cubic-bezier(0.3, 1.7, 0.5, 1);
  }
  & .pk-look {
    transform: translate(var(--look-x, 0), var(--look-y, 0));
  }
  & .pk-creature .pk-breathe {
    transform-box: view-box;
    transform-origin: 160px 330px;
    animation: pk-breathe 3.6s ease-in-out infinite;
  }
  & .pk-blink {
    transform-box: fill-box;
    transform-origin: 50% 50%;
  }
  & .pk-creature .pk-blink {
    animation: pk-blink 5.2s infinite;
  }
  & .pk-eyes .pk-chip .pk-blink {
    animation: pk-blink 6.7s infinite;
  }
  & .pk-eyes .pk-chip:nth-child(2) .pk-blink {
    animation-delay: -2.1s;
  }
  & .pk-eyes .pk-chip:nth-child(3) .pk-blink {
    animation-delay: -4.4s;
  }
  & .pk-eyes .pk-chip:nth-child(4) .pk-blink {
    animation-delay: -1.2s;
  }
  & .pk-eyes .pk-chip:nth-child(5) .pk-blink {
    animation-delay: -3.3s;
  }
  & .pk-creature .pk-ears-sway {
    transform-origin: 0 10px;
    animation: pk-sway 4.4s ease-in-out infinite;
  }

  & .pk-mood {
    grid-area: mood;
    align-self: end;
  }
  & .pk-mood .pk-chips {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    padding-top: 12px;
  }
  & .pk-mood .pk-chip:nth-child(even) {
    top: 12px;
  }
  & .pk-mood .pk-chip-art {
    width: 58px;
    height: 54px;
    filter: drop-shadow(0 5px 4px #061a1baa);
  }
  & .pk-mood .pk-chip-name {
    padding-inline: 5px;
  }
  & .pk-mood .pk-chip[data-on] .pk-chip-art {
    filter: drop-shadow(0 0 8px #ffe39a) drop-shadow(0 0 16px #ffc75c);
    transform: translateY(-4px) scale(1.08);
  }
  & .pk-mood .pk-chip-art {
    transition: transform 0.35s cubic-bezier(0.3, 1.8, 0.5, 1);
  }

  & .pk-coat {
    grid-area: coat;
    padding-top: 44px;
    position: relative;
    z-index: 3;
  }
  & .pk-coat .pk-legend {
    position: absolute;
    clip-path: inset(50%);
  }
  & .pk-brook {
    position: relative;
    margin: 0 -12px;
    padding: 24px 12px 8px;
    border-radius: 30px;
    background:
      radial-gradient(60% 18px at 30% 74%, #c9fff188, transparent),
      radial-gradient(50% 12px at 74% 52%, #c9fff166, transparent),
      linear-gradient(#5cc3bd, #1d6f80);
    box-shadow:
      inset 0 6px 12px #0b3a4488,
      0 0 0 5px #24594a;
  }
  & .pk-sign {
    position: absolute;
    top: -20px;
    left: 50%;
    width: 188px;
    translate: -50% 0;
    display: flex;
    align-items: center;
    gap: 7px;
    height: 36px;
    padding: 0 12px;
    border-radius: 9px;
    background: linear-gradient(#f0cb93, #d3a062);
    box-shadow:
      inset 0 0 0 2px #8a5a30,
      0 4px 0 #6d4120,
      0 8px 12px #06181f88;
    color: var(--ink);
  }
  & .pk-sign svg {
    width: 16px;
    flex: none;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.4;
    stroke-linecap: round;
  }
  & .pk-sign input {
    min-width: 0;
    width: 100%;
    border: 0;
    outline: 0;
    background: none;
    color: inherit;
    font: 700 16px/1 var(--serif);
    user-select: text;
  }
  & .pk-sign input::placeholder {
    color: #4d3420;
    opacity: 1;
  }
  & .pk-sign:has(:focus-visible) {
    outline: 3px solid #fff;
    outline-offset: 2px;
  }
  & .pk-stones {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    min-height: 116px;
    align-content: start;
  }
  & .pk-stone {
    position: relative;
    display: grid;
    justify-items: center;
    border-radius: 14px;
    cursor: pointer;
    padding-bottom: 4px;
  }
  & .pk-stone svg {
    width: 44px;
    height: 38px;
    display: block;
    filter: drop-shadow(0 3px 2px #06303a99);
    transition: transform 0.35s cubic-bezier(0.3, 1.8, 0.5, 1);
  }
  & .pk-stone:hover svg {
    transform: translateY(-3px);
  }
  & .pk-stone[data-on] svg {
    transform: translateY(-5px) scale(1.14);
    filter: drop-shadow(0 0 2px #fff) drop-shadow(0 0 9px #fff6c0);
  }
  & .pk-stone span {
    font-size: 11.5px;
    line-height: 1.2;
    font-weight: 700;
    color: #fff;
    text-shadow: 0 1px 3px #07333c;
  }
  & .pk-none {
    grid-column: 1 / -1;
    margin: 0;
    padding: 34px 0;
    text-align: center;
    font-size: 16px;
  }

  & .pk-shelf {
    grid-area: shelf;
    align-self: end;
    display: grid;
    gap: 14px;
  }
  & .pk-deck {
    display: flex;
    justify-content: center;
    padding-left: 14px;
  }
  & .pk-mini {
    position: relative;
    width: 82px;
    height: 108px;
    margin-left: -14px;
    border-radius: 11px;
    background: linear-gradient(var(--dusk), var(--dawn) 66%);
    border: 4px solid #fff4d8;
    box-shadow: 0 8px 14px #06181faa;
    color: var(--ink);
    transition: transform 0.35s cubic-bezier(0.3, 1.6, 0.5, 1);
    transform-origin: 50% 130%;
  }
  & .pk-mini:nth-child(odd) {
    transform: rotate(-5deg);
  }
  & .pk-mini:nth-child(even) {
    transform: rotate(3deg) translateY(-5px);
  }
  & .pk-mini:hover,
  & .pk-mini:focus-visible {
    transform: translateY(-14px) rotate(0deg) scale(1.06);
    z-index: 2;
  }
  & .pk-mini svg {
    position: absolute;
    inset: 0 0 20px;
    width: 100%;
    height: calc(100% - 20px);
  }
  & .pk-mini span {
    position: absolute;
    inset: auto 0 0;
    background: #fff4d8;
    font-size: 13px;
    line-height: 20px;
    font-weight: 700;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  & .pk-actions {
    display: flex;
    gap: 10px;
    justify-content: center;
  }
  & .pk-press,
  & .pk-pro {
    height: 46px;
    border-radius: 14px;
    font-weight: 700;
    font-size: 17px;
  }
  & .pk-press {
    padding: 0 22px;
    color: #3a1a0c;
    background: linear-gradient(#ffe39a, #ffb347);
    box-shadow:
      inset 0 2px 0 #fff8d8,
      0 4px 0 #b05f1c,
      0 12px 20px #06181f99;
    transition: transform 0.12s;
  }
  & .pk-press:active {
    transform: translateY(3px);
    box-shadow:
      inset 0 2px 0 #fff8d8,
      0 1px 0 #b05f1c;
  }
  & .pk-pro {
    padding: 0 16px;
    background: #0d2f33;
    box-shadow: inset 0 0 0 2px #7fc7a8;
  }
  & .pk-pro[aria-pressed='true'] {
    background: #d8ffe6;
    color: #0d2f33;
  }

  &[data-resting='true'] * {
    animation-play-state: paused !important;
  }
}

@container (max-width: 900px) {
  .pk-stage .pk-form {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-areas:
      'keep keep'
      'card card'
      'eyes ears'
      'mood shelf'
      'coat coat';
    grid-template-rows: none;
    gap: 22px 16px;
  }
  .pk-stage .pk-card {
    margin: 34px auto 0;
  }
  .pk-stage .pk-keepsake .pk-chips {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
  .pk-stage .pk-keepsake .pk-chip:nth-child(4) {
    grid-column: auto;
  }
  .pk-stage .pk-eyes .pk-chips,
  .pk-stage .pk-ears .pk-chips {
    padding: 0;
  }
  .pk-stage .pk-ears .pk-legend {
    margin-left: 0;
  }
}

@container (max-width: 620px) {
  .pk-stage .pk-follow {
    display: block;
    position: sticky;
    top: 0;
    height: 0;
    z-index: 6;
    pointer-events: none;
  }
  .pk-stage .pk-follow > div {
    position: absolute;
    inset: 0 0 auto;
    height: 84px;
    display: flex;
    align-items: center;
    gap: 14px;
    padding-inline: 18px;
    border-bottom: 5px solid #fff4d8;
    background: linear-gradient(100deg, var(--dawn), var(--dusk) 80%);
    box-shadow: 0 8px 18px #06181f99;
    color: var(--ink);
    transform: translateY(-110px);
    visibility: hidden;
    transition:
      transform 0.35s cubic-bezier(0.2, 0.9, 0.3, 1),
      visibility 0.35s;
  }
  .pk-stage .pk-follow[data-shown] > div {
    transform: none;
    visibility: visible;
    pointer-events: auto;
  }
  .pk-stage .pk-follow svg {
    flex: none;
    width: 84px;
    height: 78px;
    display: block;
  }
  .pk-stage .pk-follow span {
    min-width: 0;
    padding: 3px 14px;
    border-radius: 999px;
    background: #fff4d8;
    font-size: 18px;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .pk-stage :is(input, button, [role='slider'], [role='searchbox']) {
    scroll-margin-top: 130px;
  }
  .pk-stage .pk-form {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: 'keep' 'card' 'shelf' 'coat' 'mood' 'eyes' 'ears';
    padding-inline: 12px;
  }
  .pk-stage .pk-keepsake .pk-chip-art {
    width: 100%;
    max-width: 62px;
    height: 50px;
  }
  .pk-stage .pk-keepsake .pk-chip-name {
    font-size: 12px;
    padding-inline: 2px;
    text-align: center;
  }
  .pk-stage .pk-eyes .pk-chips,
  .pk-stage .pk-ears .pk-chips {
    justify-content: center;
  }
}

@keyframes pk-drift {
  from {
    transform: translate(-14px, 10px);
    opacity: 0.25;
  }
  50% {
    opacity: 1;
  }
  to {
    transform: translate(22px, -26px);
    opacity: 0.4;
  }
}
@keyframes pk-breathe {
  50% {
    transform: scale(1.014, 0.982);
  }
}
@keyframes pk-blink {
  0%,
  94%,
  100% {
    transform: scaleY(1);
  }
  97% {
    transform: scaleY(0.08);
  }
}
@keyframes pk-sway {
  50% {
    transform: rotate(3deg);
  }
}
@keyframes pk-swing {
  25% {
    transform: rotate(7deg);
  }
  55% {
    transform: rotate(-5deg);
  }
  80% {
    transform: rotate(2deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .pk-stage *,
  .pk-stage *::before,
  .pk-stage *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};