var e=`.ks-stage {
  --navy: #0f3a5c;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  container-type: inline-size;
  height: 690px;
  border-radius: 26px;
  color: var(--navy);
  background: linear-gradient(#58bdf2 0, #a3ddfa 38%, #e6f8fe 66%);
  font-family:
    'Avenir Next', Avenir, 'Century Gothic', 'URW Gothic', Futura, ui-sans-serif, sans-serif;
  user-select: none;

  & :focus-visible {
    outline: 3px solid var(--navy);
    outline-offset: 3px;
    box-shadow: 0 0 0 3px #fff;
  }
  & .ks-coast,
  & .ks-coast > *,
  & .ks-air,
  & .ks-flight {
    position: absolute;
  }
  & .ks-coast {
    inset: 0;
    z-index: -1;
    pointer-events: none;
  }
  & .ks-coast svg {
    display: block;
  }
  & .ks-sun {
    right: -120px;
    top: -170px;
    width: 460px;
    height: 460px;
    border-radius: 50%;
    background: radial-gradient(circle, #fffef0 0 22%, #fff7c8aa 26%, #fff7c800 68%);
  }
  & .ks-clouds {
    left: 0;
    top: 0;
    width: 100%;
    height: 46%;
    display: flex;
    will-change: transform;
  }
  & .ks-clouds svg {
    flex: none;
    width: 100%;
    height: 100%;
  }
  & .ks-sea {
    left: 0;
    top: 64%;
    width: 100%;
    height: 25%;
  }
  & .ks-boats {
    left: 33%;
    top: calc(64% - 54px);
    width: 230px;
    animation: ks-bob 5s ease-in-out infinite alternate;
  }
  & .ks-land,
  & .ks-grass {
    left: 0;
    bottom: 0;
    width: 100%;
    height: 38%;
  }
  & .ks-flyer {
    left: calc(14.7% - 78px);
    top: calc(70.7% - 27px);
    width: 94px;
    height: 125px;
    overflow: visible;
  }
  & .ks-scarf {
    transform-origin: 46px 52px;
    animation: ks-flap 0.9s ease-in-out infinite alternate;
  }
  & .ks-gulls {
    left: 33%;
    top: 42%;
    width: 130px;
    animation: ks-bob 7s ease-in-out infinite alternate;
  }
  & .ks-clump {
    transform: skewX(calc(var(--wind) * -4deg));
    transform-origin: 0 2px;
    transition: transform 0.8s;
    animation: ks-sway 1.6s ease-in-out infinite alternate;
  }

  & .ks-form {
    height: 100%;
  }
  & .ks-air {
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
  }
  & .ks-flight {
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  & .ks-thread {
    stroke: #fff;
    stroke-width: 4;
    stroke-dasharray: 13 10;
    filter: drop-shadow(0 2px 0 #2a86bd66);
  }
  & .ks-kite {
    pointer-events: auto;
    cursor: grab;
    touch-action: none;
  }
  & .ks-kite:active {
    cursor: grabbing;
  }
  & .ks-label {
    position: absolute;
    clip-path: inset(50%);
    width: 1px;
    height: 1px;
    overflow: hidden;
  }
  & .ks-grip {
    position: absolute;
    left: -22px;
    top: -22px;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    cursor: grab;
    touch-action: none;
    will-change: transform;
  }
  & .ks-grip:active {
    cursor: grabbing;
  }
  & .ks-grip svg {
    position: absolute;
    inset: 5px;
    transition: transform 0.25s cubic-bezier(0.3, 1.8, 0.5, 1);
  }
  & .ks-grip:hover svg {
    transform: scale(1.2) rotate(30deg);
  }
  & .ks-tag {
    position: absolute;
    left: 44px;
    top: 9px;
    padding: 4px 10px 3px;
    border-radius: 99px;
    background: #fff;
    color: var(--navy);
    font-size: 15px;
    line-height: 1.25;
    font-weight: 700;
    white-space: nowrap;
    box-shadow: 0 3px 0 #0f3a5c26;
    pointer-events: none;
  }

  & .ks-note {
    position: absolute;
    left: 34px;
    top: 32px;
    width: 300px;
  }
  & .ks-mood {
    margin: 0;
    font-size: 50px;
    line-height: 1.02;
    font-weight: 700;
    letter-spacing: -0.045em;
    text-wrap: balance;
  }
  & .ks-spec {
    margin: 14px 0 20px;
    font-size: 16px;
    line-height: 1.4;
    max-width: 250px;
  }
  & .ks-go {
    font: inherit;
    font-size: 17px;
    font-weight: 700;
    color: #fff;
    background: var(--navy);
    border: 0;
    border-radius: 99px;
    padding: 12px 24px;
    cursor: pointer;
    outline: 2px dashed #ffffffb0;
    outline-offset: -6px;
    box-shadow: 0 6px 0 #0f3a5c33;
    transition: transform 0.12s;
  }
  & .ks-go:hover {
    background: #16507d;
  }
  & .ks-go:active {
    transform: translateY(3px);
    box-shadow: none;
  }
  & [data-invalid='false'] > .ks-error {
    display: none;
  }
  & .ks-error {
    position: absolute;
    left: 34px;
    top: 290px;
    width: 236px;
    margin: 0;
    padding: 9px 13px;
    border-radius: 4px 14px 14px;
    background: #fff;
    color: #b3261e;
    font-size: 15px;
    line-height: 1.35;
    font-weight: 700;
  }

  & .ks-washline {
    position: absolute;
    left: 27%;
    right: 20%;
    bottom: 22px;
  }
  & .ks-swatches {
    position: relative;
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    justify-items: center;
  }
  & .ks-swatches::before {
    content: '';
    position: absolute;
    left: -44px;
    right: -44px;
    top: -16px;
    height: 28px;
    border-bottom: 3px solid #fff;
    border-radius: 0 0 50% 50% / 0 0 100% 100%;
    filter: drop-shadow(0 2px 0 #c79a5a55);
  }
  & .ks-swatch {
    position: relative;
    display: grid;
    justify-items: center;
    cursor: pointer;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 700;
  }
  & .ks-swatch:nth-child(2),
  & .ks-swatch:nth-child(5) {
    top: 3px;
  }
  & .ks-swatch:nth-child(1),
  & .ks-swatch:nth-child(6) {
    top: -3px;
  }
  & .ks-swatch input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    margin: 0;
    cursor: pointer;
  }
  & .ks-swatch svg {
    width: 76px;
    max-width: 100%;
    overflow: visible;
    filter: drop-shadow(0 6px 4px #a8793c55);
  }
  & .ks-swatch-cloth {
    transform-origin: 42px 8px;
    transition: transform 0.4s cubic-bezier(0.3, 1.7, 0.5, 1);
    transform: skewX(calc(var(--wind) * -1.7deg));
  }
  & .ks-swatch span {
    margin-top: 5px;
    padding: 2px 9px 1px;
    border-radius: 99px;
  }
  & .ks-swatch:hover .ks-swatch-cloth {
    transform: skewX(calc(var(--wind) * -1.7deg - 5deg));
  }
  & .ks-swatch[data-on] span {
    background: var(--navy);
    color: #fff;
  }
  & .ks-swatch[data-on] .ks-swatch-cloth {
    transform: skewX(calc(var(--wind) * -1.7deg)) scale(1.1, 1.14);
  }
  & .ks-swatch:has(:focus-visible) {
    outline: 3px solid var(--navy);
    box-shadow: 0 0 0 6px #fff;
  }

  & .ks-mast {
    position: absolute;
    right: 128px;
    bottom: 34px;
    width: 24px;
    height: 214px;
  }
  & .ks-pole {
    width: 24px;
    height: 100%;
  }
  & .ks-sock {
    position: absolute;
    left: 14px;
    top: -6px;
    width: 128px;
    height: 58px;
    transform-origin: 0 29px;
    transition: transform 0.5s cubic-bezier(0.3, 1.6, 0.5, 1);
    cursor: grab;
    touch-action: none;
    border-radius: 12px;
  }
  & .ks-sock svg {
    display: block;
    width: 100%;
    filter: drop-shadow(0 5px 3px #0f3a5c2e);
  }
  & .ks-sock-cloth {
    transform-origin: 6px 30px;
    animation: ks-flap 0.7s ease-in-out infinite alternate;
  }
  & .ks-force {
    position: absolute;
    left: 24px;
    bottom: 6px;
    margin: 0;
    width: 104px;
    font-size: 14px;
    line-height: 1.15;
    font-weight: 700;
  }
  & .ks-force b {
    display: block;
    font-size: 46px;
    line-height: 0.95;
    letter-spacing: -0.05em;
  }

  &[data-resting='true'] * {
    animation-play-state: paused !important;
  }
}

@container (max-width: 860px) {
  .ks-stage .ks-washline {
    left: 24%;
    right: 24%;
  }
  .ks-stage .ks-swatches {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@container (max-width: 640px) {
  .ks-stage .ks-form {
    font-size: 14px;
  }
  .ks-stage .ks-note {
    left: 20px;
    right: 20px;
    top: 20px;
    width: auto;
  }
  .ks-stage .ks-mood {
    font-size: 36px;
  }
  .ks-stage .ks-spec {
    margin: 6px 0 12px;
    max-width: none;
    font-size: 15px;
  }
  .ks-stage .ks-error {
    left: 20px;
    top: 176px;
  }
  .ks-stage .ks-sea {
    top: 54%;
    height: 34%;
  }
  .ks-stage .ks-boats {
    top: calc(54% - 54px);
    left: 38%;
  }
  .ks-stage .ks-flyer {
    left: 10px;
    top: calc(60.1% - 27px);
  }
  .ks-stage .ks-force {
    left: -112px;
    bottom: 0;
    text-align: right;
  }
  .ks-stage .ks-clouds {
    width: 986px;
  }
  .ks-stage .ks-land,
  .ks-stage .ks-grass {
    height: 46%;
  }
  .ks-stage .ks-washline {
    left: 16px;
    right: 16px;
    bottom: 12px;
  }
  .ks-stage .ks-swatches::before {
    left: -20px;
    right: -20px;
  }
  .ks-stage .ks-mast {
    right: 96px;
    bottom: 262px;
    height: 82px;
  }
}
@media (max-width: 760px) {
  .ks-stage {
    height: 860px;
  }
}

@keyframes ks-bob {
  to {
    transform: translate(7px, 5px);
  }
}
@keyframes ks-flap {
  from {
    transform: skewY(-3deg);
  }
  to {
    transform: skewY(4deg) scaleX(0.97);
  }
}
@keyframes ks-sway {
  to {
    transform: skewX(calc(var(--wind) * -6.2deg - 2deg));
  }
}
@media (prefers-reduced-motion: reduce) {
  .ks-stage * {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};