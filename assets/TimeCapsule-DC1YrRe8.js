var e=`.time-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
  overflow: hidden;
  border-radius: 4px;
  border: 1px solid #9c8354;
  background: #1b2238;
  color: #28314a;
  font-family: 'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif;
  box-shadow: 0 22px 55px rgba(18, 20, 32, 0.42);
}

.time-stage,
.time-stage * {
  box-sizing: border-box;
}

.time-art {
  position: relative;
  min-width: 0;
  overflow: hidden;
  padding: 24px 26px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: radial-gradient(circle at 50% 38%, #2c3858 0%, #1c243c 48%, #141a2d 100%);
  color: #f3e6cd;
}

.time-sky {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.time-star {
  position: absolute;
  border-radius: 50%;
  background: #f1d391;
  box-shadow: 0 0 6px rgba(241, 211, 145, 0.8);
  animation: time-twinkle 4.6s ease-in-out infinite alternate;
}

.time-star:nth-child(2n) {
  animation-duration: 6.8s;
}

.time-star:nth-child(3n) {
  animation-delay: 1.4s;
}

.time-constellation {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.5;
}

.time-art-head,
.time-art-foot,
.time-scene {
  position: relative;
  z-index: 1;
}

.time-art-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(200, 165, 95, 0.4);
}

.time-kicker {
  display: block;
  font-family: 'Avenir Next', 'Helvetica Neue', sans-serif;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: #8c6f42;
}

.time-art .time-kicker {
  color: #e2c481;
}

.time-edition {
  font-size: 11px;
  font-style: italic;
  letter-spacing: 0.06em;
  color: #c8a55f;
  white-space: nowrap;
}

.time-scene {
  flex: 1 1 auto;
  min-height: 330px;
  margin-top: 4px;
}

.time-letter {
  position: absolute;
  top: 2px;
  left: 50%;
  z-index: 1;
  width: 74%;
  height: 244px;
  transform: translateX(-50%) rotate(-2.4deg);
  padding: 15px 18px;
  overflow: hidden;
  border: 1px solid #c9b088;
  border-radius: 2px;
  background:
    repeating-linear-gradient(180deg, transparent 0 25px, rgba(140, 111, 66, 0.18) 25px 26px),
    #f6ecd7;
  color: #3b3428;
  box-shadow: 0 10px 26px rgba(4, 7, 16, 0.42);
}

.time-letter-top {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(140, 111, 66, 0.35);
  font-family: 'Avenir Next', 'Helvetica Neue', sans-serif;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #816a45;
}

.time-letter-body {
  margin: 11px 0 10px;
  font-family: 'Segoe Script', 'Bradley Hand', 'Apple Chancery', 'Iowan Old Style', cursive;
  font-size: 13px;
  line-height: 1.6;
  color: #3d3529;
  overflow-wrap: anywhere;
}

.time-letter-sign {
  margin: 0;
  font-family: 'Segoe Script', 'Bradley Hand', 'Apple Chancery', 'Iowan Old Style', cursive;
  font-size: 11px;
  text-align: right;
  color: #6a5738;
}

.time-envelope {
  position: absolute;
  bottom: 0;
  left: 50%;
  z-index: 2;
  display: block;
  width: 88%;
  height: auto;
  transform: translateX(-50%) rotate(1.2deg);
  filter: drop-shadow(0 14px 18px rgba(3, 6, 14, 0.45));
}

.time-postmark {
  fill: #8c6f42;
  font-family: 'Avenir Next', sans-serif;
  font-size: 6.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
}

.time-seal-initials {
  fill: #fbf0da;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.time-art-foot {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid rgba(200, 165, 95, 0.4);
}

.time-art-key {
  display: block;
  font-family: 'Avenir Next', 'Helvetica Neue', sans-serif;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #8c6f42;
}

.time-art .time-art-key {
  color: #c8a55f;
}

.time-art-foot strong {
  display: block;
  margin-top: 4px;
  font-size: 13px;
  font-weight: 500;
  color: #f3e6cd;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.time-panel {
  position: relative;
  min-width: 0;
  padding: 34px 34px 30px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-left: 1px solid #b89d6c;
  background:
    radial-gradient(circle at 76% 12%, rgba(255, 255, 255, 0.55), transparent 34%),
    repeating-linear-gradient(0deg, rgba(120, 90, 50, 0.035) 0 1px, transparent 1px 4px), #f4e8cf;
}

.time-panel::before {
  content: '';
  position: absolute;
  inset: 12px;
  border: 1px solid rgba(184, 157, 108, 0.55);
  pointer-events: none;
}

.time-head {
  margin-bottom: 14px;
}

.time-head h2,
.time-sealed h2 {
  margin: 8px 0 8px;
  font-size: clamp(29px, 3.2vw, 42px);
  line-height: 0.98;
  font-weight: 400;
  letter-spacing: -0.02em;
  color: #232b3f;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.time-head p {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: #675a45;
}

.time-form {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.time-form [data-tie-grid] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.time-field {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.time-field label,
.time-fieldset legend {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 0;
  font-family: 'Avenir Next', 'Helvetica Neue', sans-serif;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #816a45;
}

.time-count {
  font-weight: 500;
  color: #a45d3a;
}

.time-field input[type='text'],
.time-field input[type='date'],
.time-field textarea {
  width: 100%;
  padding: 8px 9px;
  border: 1px solid #c7ad7d;
  border-radius: 1px;
  background: rgba(255, 251, 241, 0.7);
  color: #2d2a24;
  font: inherit;
  font-size: 13px;
  line-height: 1.45;
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease;
}

.time-field textarea {
  resize: vertical;
  min-height: 86px;
}

.time-field input::placeholder,
.time-field textarea::placeholder {
  color: #a39173;
  font-style: italic;
}

.time-field input:focus,
.time-field textarea:focus {
  outline: none;
  border-color: #9f3028;
  box-shadow: 0 0 0 2px rgba(159, 48, 40, 0.15);
}

.time-field [aria-invalid='true'] {
  border-color: #b3261e;
}

.time-error {
  min-height: 14px;
  margin: 0;
  font-family: 'Avenir Next', 'Helvetica Neue', sans-serif;
  font-size: 10px;
  line-height: 1.35;
  color: #a3271d;
}

.time-fieldset .time-error:empty {
  display: none;
}

.time-date-row {
  display: flex;
  align-items: stretch;
  flex-wrap: wrap;
  gap: 8px;
}

.time-date-row input[type='date'] {
  flex: 1 1 150px;
  min-width: 0;
  color-scheme: light;
}

.time-chips {
  display: flex;
  gap: 4px;
  align-items: stretch;
}

.time-chip {
  appearance: none;
  min-width: 38px;
  padding: 5px 8px;
  border: 1px solid #c7ad7d;
  border-radius: 1px;
  background: rgba(255, 250, 238, 0.6);
  color: #6c5534;
  font-family: 'Avenir Next', 'Helvetica Neue', sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition:
    background 160ms ease,
    border-color 160ms ease,
    color 160ms ease;
}

.time-chip:hover {
  background: #9f3028;
  border-color: #9f3028;
  color: #fff5df;
}

.time-chip:focus-visible,
.time-submit:focus-visible,
.time-clear:focus-visible,
.time-seal-option:focus-within {
  outline: 2px solid #9f3028;
  outline-offset: 2px;
}

.time-fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.time-fieldset legend {
  margin-bottom: 6px;
}

.time-seals {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.time-seal-option {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 10px;
  border: 1px solid #c7ad7d;
  border-radius: 1px;
  background: rgba(255, 250, 238, 0.5);
  font-family: 'Avenir Next', 'Helvetica Neue', sans-serif;
  font-size: 11px;
  color: #4e412d;
  cursor: pointer;
  transition:
    border-color 160ms ease,
    background 160ms ease;
}

.time-seal-option input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.time-seal-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.25);
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.18);
}

.time-seal-option:hover {
  border-color: #9f3028;
}

.time-seal-active {
  border-color: #9f3028;
  background: rgba(159, 48, 40, 0.1);
  box-shadow: inset 0 0 0 1px rgba(159, 48, 40, 0.25);
}

.time-actions {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 2px;
}

.time-submit {
  appearance: none;
  flex: 1 1 auto;
  min-height: 45px;
  padding: 11px 18px;
  border: 1px solid #6e201a;
  border-radius: 2px;
  background: #9f3028;
  color: #fff4de;
  font-family: 'Avenir Next', 'Helvetica Neue', sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 5px 14px rgba(120, 35, 28, 0.25);
  transition:
    background 160ms ease,
    transform 160ms ease,
    box-shadow 160ms ease;
}

.time-submit:hover {
  background: #b54237;
  transform: translateY(-1px);
  box-shadow: 0 8px 18px rgba(120, 35, 28, 0.32);
}

.time-clear {
  appearance: none;
  padding: 8px 2px;
  border: 0;
  border-bottom: 1px solid transparent;
  background: transparent;
  color: #816a45;
  font-family: 'Avenir Next', 'Helvetica Neue', sans-serif;
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

.time-clear:hover {
  color: #9f3028;
  border-bottom-color: #9f3028;
}

.time-sealed {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.time-sealed:focus-visible {
  outline: 2px solid var(--example-focus, #9f3028);
  outline-offset: 10px;
  border-radius: 2px;
}

.time-sealed-card {
  position: relative;
  margin-top: 14px;
  padding: 20px 18px 18px;
  border: 1px solid #c7ad7d;
  border-radius: 2px;
  background: rgba(255, 251, 240, 0.75);
  box-shadow: 0 8px 20px rgba(120, 90, 50, 0.12);
}

.time-sealed-seal {
  position: absolute;
  top: -22px;
  right: 16px;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: #fff3dc;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.06em;
  box-shadow:
    0 5px 12px rgba(40, 25, 15, 0.35),
    inset 0 0 0 3px rgba(255, 245, 225, 0.22);
  animation: time-stamp 480ms cubic-bezier(0.2, 1.4, 0.4, 1) both;
}

.time-sealed-top {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  padding-right: 58px;
}

.time-sealed-top strong {
  display: block;
  margin-top: 3px;
  font-size: 15px;
  font-weight: 600;
  color: #2d2a24;
  overflow-wrap: anywhere;
}

.time-sealed-meta {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin: 14px 0;
  padding: 11px 0;
  border-top: 1px solid rgba(184, 157, 108, 0.55);
  border-bottom: 1px solid rgba(184, 157, 108, 0.55);
}

.time-sealed-meta dt {
  font-family: 'Avenir Next', 'Helvetica Neue', sans-serif;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #8c6f42;
}

.time-sealed-meta dd {
  margin: 4px 0 0;
  font-size: 12px;
  line-height: 1.35;
  color: #3b3428;
  overflow-wrap: anywhere;
}

.time-sealed-quote {
  margin: 0;
  padding: 2px 0 2px 13px;
  border-left: 2px solid #c7ad7d;
  font-size: 13px;
  line-height: 1.55;
  font-style: italic;
  color: #4b402e;
  overflow-wrap: anywhere;
}

.time-sealed-note {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: #675a45;
}

.time-again {
  width: 100%;
  flex: none;
}

@keyframes time-twinkle {
  from {
    opacity: 0.35;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1.15);
  }
}

@keyframes time-stamp {
  from {
    opacity: 0;
    transform: scale(1.55) rotate(-8deg);
  }
  to {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}

@media (max-width: 880px) {
  .time-stage {
    grid-template-columns: minmax(0, 1fr);
  }

  .time-art {
    padding: 20px 22px 22px;
  }

  .time-scene {
    min-height: 310px;
  }

  .time-panel {
    border-left: 0;
    border-top: 1px solid #b89d6c;
    padding: 30px 28px 26px;
  }
}

@media (max-width: 560px) {
  .time-art {
    padding: 16px 14px 18px;
  }

  .time-letter {
    width: 84%;
  }

  .time-envelope {
    width: 96%;
  }

  .time-scene {
    min-height: 280px;
  }

  .time-panel {
    padding: 26px 18px 22px;
  }

  .time-panel::before {
    inset: 7px;
  }

  .time-form [data-tie-grid],
  .time-sealed-top,
  .time-sealed-meta {
    grid-template-columns: minmax(0, 1fr);
  }

  .time-sealed-top {
    padding-right: 0;
  }

  .time-sealed-seal {
    position: static;
    margin-bottom: 12px;
  }

  .time-sealed-card {
    margin-top: 4px;
  }

  .time-actions {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  .time-art-foot {
    grid-template-columns: repeat(auto-fit, minmax(92px, 1fr));
  }

  .time-head h2,
  .time-sealed h2 {
    font-size: 30px;
  }
}

@media (max-width: 360px) {
  .time-art-head {
    flex-direction: column;
    gap: 4px;
  }

  .time-date-row {
    flex-direction: column;
  }

  .time-chips {
    justify-content: flex-start;
  }

  .time-letter {
    width: 92%;
    padding: 12px;
  }

  .time-envelope {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .time-star,
  .time-sealed-seal {
    animation: none;
  }
}
`;export{e as default};