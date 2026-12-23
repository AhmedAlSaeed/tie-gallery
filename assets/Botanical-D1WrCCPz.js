var e=`.bot-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
  overflow: hidden;
  border-radius: 18px;
  border: 1px solid #cbbb97;
  background: #f6f0e1;
  color: #25261e;
  font-family: 'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif;
  box-shadow: 0 26px 64px rgba(41, 37, 22, 0.22);
  box-sizing: border-box;
}

.bot-stage *,
.bot-stage *::before,
.bot-stage *::after {
  box-sizing: border-box;
}

.bot-sheet {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 24px 30px 20px;
  background-color: #f1e7d0;
  background-image:
    radial-gradient(rgba(99, 77, 39, 0.14) 0.65px, transparent 0.8px),
    radial-gradient(circle at 16% 12%, rgba(255, 255, 255, 0.5), transparent 42%),
    linear-gradient(148deg, #f6eedb 0%, #eadfc4 100%);
  background-size:
    4px 4px,
    100% 100%,
    100% 100%;
  overflow: hidden;
}

.bot-sheet::after {
  content: '';
  position: absolute;
  inset: 12px;
  border: 1px solid rgba(93, 72, 37, 0.28);
  pointer-events: none;
}

.bot-sheet-head {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 9px;
  border-bottom: 1.5px solid #3c4a34;
  color: #3c4a34;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.bot-sheet-title {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
}

.bot-sheet-title h2 {
  margin: 0;
  color: #203b2b;
  font-size: clamp(28px, 3.4vw, 42px);
  font-weight: 500;
  letter-spacing: 0.02em;
  line-height: 0.92;
}

.bot-sheet-latin {
  color: #7e6841;
  font-size: 10px;
  font-style: italic;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.bot-plate {
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 0;
  margin: 8px 0 6px;
}

.bot-illustration {
  display: block;
  width: 100%;
  height: clamp(260px, 32vw, 450px);
  margin: 0 auto;
}

.bot-plate[data-bloom='true'] .bot-bloom-glow {
  opacity: 0.95;
}

.bot-plate[data-bloom='false'] .bot-bloom-main {
  opacity: 0.72;
}

.bot-bloom-glow,
.bot-bloom-main {
  transition:
    opacity 0.45s ease,
    transform 0.45s ease;
}

.bot-plate[data-bloom='true'] .bot-bloom-main {
  transform: translate(308px, 102px) scale(1.035);
  transform-origin: 308px 102px;
}

.bot-plate-caption {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 0 4px;
  color: #6d5c3e;
  font-size: 10px;
  letter-spacing: 0.07em;
}

.bot-plate-caption span:last-child {
  color: #7d642b;
  font-style: italic;
}

.bot-plate-caption span[data-bloom='true'] {
  color: #2d6244;
}

.bot-label-card {
  position: relative;
  z-index: 1;
  padding: 12px 14px 11px;
  border: 1px solid #bfa97c;
  border-radius: 2px;
  background: linear-gradient(180deg, rgba(255, 253, 243, 0.86), rgba(247, 238, 216, 0.9));
  box-shadow: 0 8px 18px rgba(80, 58, 25, 0.12);
}

.bot-label-card-head {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 6px;
  border-bottom: 1px dashed #c1ac82;
  color: #786543;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.bot-label-taxon {
  margin: 8px 0 6px;
  color: #243d2c;
  font-size: 19px;
  font-style: italic;
  line-height: 1.15;
}

.bot-label-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding-bottom: 7px;
  border-bottom: 1px dashed #cbb995;
}

.bot-label-grid span,
.bot-label-grid strong {
  display: block;
}

.bot-label-grid span {
  color: #887452;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.bot-label-grid strong {
  margin-top: 2px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.25;
}

.bot-label-note {
  margin: 7px 0 0;
  color: #5e5138;
  font-size: 11px;
  font-style: italic;
  line-height: 1.4;
}

.bot-passport {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 25px 29px 20px;
  background: #fbf7ec;
}

.bot-passport::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(circle at 92% 9%, rgba(178, 146, 87, 0.14), transparent 30%),
    repeating-linear-gradient(0deg, transparent 0 30px, rgba(93, 74, 41, 0.045) 30px 31px);
}

.bot-passport-head {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #d7c9ad;
}

.bot-kicker {
  display: block;
  color: #806c48;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

.bot-passport-head h3 {
  margin: 5px 0 0;
  color: #223d2d;
  font-size: clamp(25px, 2.8vw, 34px);
  font-weight: 500;
  letter-spacing: 0.01em;
  line-height: 0.95;
}

.bot-wrap-toggle {
  display: inline-flex;
  padding: 2px;
  border: 1px solid #cfbf9f;
  border-radius: 999px;
  background: #f4edde;
}

.bot-wrap-toggle button {
  border: 0;
  border-radius: 999px;
  padding: 5px 10px;
  background: transparent;
  color: #7c6a49;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
}

.bot-wrap-toggle button.is-active {
  background: #2d5942;
  color: #fdf9ed;
  box-shadow: 0 2px 7px rgba(34, 61, 45, 0.28);
}

.bot-intro {
  position: relative;
  z-index: 1;
  margin: 13px 0 15px;
  color: #625640;
  font-size: 12px;
  line-height: 1.5;
}

.bot-form {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  margin: 0;
}

.bot-form [data-tie-section-title] {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.bot-form [data-tie-section] {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.bot-form > [data-tie-field],
.bot-form [data-tie-section] > [data-tie-field] {
  margin-bottom: 12px;
}

.bot-frame {
  position: relative;
  display: grid;
  gap: 5px;
  min-width: 0;
  padding: 11px 13px 10px 14px;
  border: 1px solid #d1c1a0;
  border-radius: 3px;
  background: rgba(255, 252, 243, 0.7);
  transition:
    border-color 0.24s ease,
    background 0.24s ease,
    box-shadow 0.24s ease,
    padding 0.24s ease;
}

.bot-frame[data-wrap='ornate'] {
  border: 1px solid #b79e6f;
  border-left: 3px double #2d5942;
  background: linear-gradient(135deg, rgba(255, 252, 242, 0.95), rgba(246, 237, 216, 0.78));
  box-shadow:
    0 5px 15px rgba(69, 51, 22, 0.08),
    inset 0 0 0 1px rgba(255, 255, 255, 0.6);
}

.bot-frame[data-wrap='ornate']::before {
  content: '';
  position: absolute;
  top: 4px;
  right: 4px;
  bottom: 4px;
  left: 4px;
  border: 1px solid rgba(183, 158, 111, 0.36);
  border-radius: 2px;
  pointer-events: none;
}

.bot-frame[data-wrap='minimal'] {
  padding: 0 0 9px;
  border: 0;
  border-bottom: 1px solid #d8ccb3;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}

.bot-frame[data-invalid='true'] {
  border-color: #a34835;
  background: rgba(252, 239, 233, 0.82);
}

.bot-frame[data-wrap='minimal'][data-invalid='true'] {
  background: transparent;
  border-bottom-color: #a34835;
}

.bot-frame-head {
  display: flex;
  align-items: center;
  gap: 7px;
  position: relative;
  z-index: 1;
}

.bot-frame-index {
  color: #8b744c;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
}

.bot-frame[data-wrap='minimal'] .bot-frame-index,
.bot-frame[data-wrap='minimal'] .bot-frame-sprig,
.bot-frame[data-wrap='minimal'] .bot-frame-bloom {
  display: none;
}

.bot-label {
  color: #2e3c2e;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  cursor: pointer;
}

.bot-frame[data-wrap='minimal'] .bot-label {
  font-size: 10.5px;
  letter-spacing: 0.05em;
  text-transform: none;
}

.bot-frame-sprig {
  position: absolute;
  top: 8px;
  right: 10px;
  width: 16px;
  height: 25px;
  color: #719173;
  opacity: 0.75;
  pointer-events: none;
}

.bot-frame-sprig svg {
  display: block;
  width: 100%;
  height: 100%;
}

.bot-frame-bloom {
  position: absolute;
  right: 28px;
  top: 6px;
  width: 20px;
  height: 20px;
  color: #d9b06d;
  opacity: 0;
  transform: scale(0.55) rotate(-15deg);
  transition:
    opacity 0.3s ease,
    transform 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.25);
  pointer-events: none;
}

.bot-frame-bloom svg {
  display: block;
  width: 100%;
  height: 100%;
}

.bot-frame[data-valid='true'] .bot-frame-bloom {
  opacity: 0.95;
  transform: scale(1) rotate(0deg);
}

.bot-desc {
  position: relative;
  z-index: 1;
  margin: 0;
  color: #806f52;
  font-size: 10.5px;
  font-style: italic;
  line-height: 1.35;
}

.bot-frame[data-wrap='minimal'] .bot-desc {
  margin-top: 2px;
  color: #8c7c61;
  font-size: 10px;
}

.bot-control {
  position: relative;
  z-index: 1;
  min-width: 0;
}

.bot-input,
.bot-select,
.bot-textarea {
  display: block;
  width: 100%;
  min-width: 0;
  border: 1px solid #cbb992;
  border-radius: 2px;
  padding: 8px 9px;
  background: #fffdf6;
  color: #25261e;
  font-family: 'Cormorant Garamond', 'Palatino Linotype', Georgia, serif;
  font-size: 15px;
  line-height: 1.25;
  outline: none;
  transition:
    border-color 0.18s ease,
    box-shadow 0.18s ease;
}

.bot-frame[data-wrap='minimal'] .bot-input,
.bot-frame[data-wrap='minimal'] .bot-select,
.bot-frame[data-wrap='minimal'] .bot-textarea {
  border-color: transparent;
  border-bottom: 1px solid #c5b593;
  border-radius: 0;
  padding: 6px 2px;
  background: transparent;
}

.bot-input::placeholder,
.bot-textarea::placeholder {
  color: #a6977c;
  font-style: italic;
}

.bot-input:focus-visible,
.bot-select:focus-visible,
.bot-textarea:focus-visible {
  border-color: #2d5942;
  box-shadow: 0 0 0 3px rgba(45, 89, 66, 0.14);
}

.bot-frame[data-wrap='minimal'] .bot-input:focus-visible,
.bot-frame[data-wrap='minimal'] .bot-select:focus-visible,
.bot-frame[data-wrap='minimal'] .bot-textarea:focus-visible {
  box-shadow: 0 2px 0 0 #2d5942;
  border-color: transparent;
  border-bottom-color: #2d5942;
}

.bot-frame[data-invalid='true'] .bot-input,
.bot-frame[data-invalid='true'] .bot-select,
.bot-frame[data-invalid='true'] .bot-textarea {
  border-color: #a34835;
  background: #fffaf4;
}

.bot-textarea {
  resize: vertical;
  min-height: 72px;
}

.bot-select-wrap {
  position: relative;
}

.bot-select {
  appearance: none;
  padding-right: 28px;
  cursor: pointer;
}

.bot-select-arrow {
  position: absolute;
  top: 50%;
  right: 10px;
  color: #7a643d;
  font-size: 15px;
  line-height: 1;
  transform: translateY(-58%);
  pointer-events: none;
}

.bot-frame[data-wrap='minimal'] .bot-select-arrow {
  right: 2px;
}

.bot-fault {
  margin-top: 3px;
}

.bot-handwritten {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin: 0;
  color: #922d2b;
  font-family: 'Bradley Hand', 'Segoe Print', 'Comic Sans MS', cursive;
  font-size: 11.5px;
  line-height: 1.35;
  letter-spacing: 0.01em;
  text-decoration: underline;
  text-decoration-color: rgba(146, 45, 43, 0.5);
  text-decoration-style: wavy;
  text-underline-offset: 3px;
  transform: rotate(-0.7deg);
  transform-origin: left center;
}

.bot-handwritten-nib {
  flex: none;
  font-size: 15px;
  line-height: 1;
  transform: rotate(-18deg);
}

.bot-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 4px;
}

.bot-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  flex: 1 1 170px;
  border: 0;
  border-radius: 2px;
  padding: 11px 14px;
  background: #234c38;
  color: #fbf4e2;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 8px 18px rgba(32, 65, 48, 0.2);
  transition:
    background 0.18s ease,
    transform 0.18s ease;
}

.bot-submit:hover:not(:disabled) {
  background: #1b3f2d;
  transform: translateY(-1px);
}

.bot-submit:disabled {
  opacity: 0.62;
  cursor: wait;
}

.bot-submit svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.bot-secondary {
  border: 1px solid #c6b28d;
  border-radius: 2px;
  padding: 10px 13px;
  background: #f8f1e1;
  color: #5f5036;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    border-color 0.18s ease,
    background 0.18s ease;
}

.bot-secondary:hover {
  border-color: #8d7651;
  background: #f0e6d2;
}

.bot-fineprint {
  position: relative;
  z-index: 1;
  margin: 12px 0 0;
  color: #89795d;
  font-size: 10px;
  font-style: italic;
  line-height: 1.4;
}

.bot-filed {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  flex: 1;
  margin-top: 16px;
  padding: 18px 18px 17px;
  border: 1px solid #bca678;
  background:
    radial-gradient(circle at 88% 14%, rgba(207, 177, 113, 0.22), transparent 28%),
    linear-gradient(145deg, #fffaf0, #f1e6cd);
  box-shadow: 0 14px 30px rgba(69, 51, 22, 0.12);
}

.bot-filed:focus-visible {
  outline: 2px solid var(--example-focus, #2d5942);
  outline-offset: 4px;
}

.bot-filed-stamp {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid #cdbb96;
  color: #375a43;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.bot-filed-stamp strong {
  border: 1.5px solid #456c51;
  padding: 4px 8px;
  color: #244b36;
  font-size: 11px;
  letter-spacing: 0.12em;
}

.bot-filed-kicker {
  margin: 15px 0 2px;
  color: #897554;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.bot-filed-taxon {
  margin: 0;
  color: #223d2d;
  font-size: clamp(25px, 3vw, 36px);
  font-style: italic;
  line-height: 1.05;
}

.bot-filed-collector {
  margin: 6px 0 0;
  color: #61523a;
  font-size: 13px;
}

.bot-filed-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 16px;
  padding: 12px 0;
  border-top: 1px dashed #c8b791;
  border-bottom: 1px dashed #c8b791;
}

.bot-filed-grid span,
.bot-filed-grid strong {
  display: block;
}

.bot-filed-grid span {
  color: #887554;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.bot-filed-grid strong {
  margin-top: 3px;
  font-size: 13px;
}

.bot-filed-notes {
  margin: 13px 0 16px;
  color: #5e5038;
  font-size: 12.5px;
  font-style: italic;
  line-height: 1.5;
}

.bot-again {
  align-self: flex-start;
  margin-top: auto;
}

.bot-passport-foot {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-top: 16px;
  padding-top: 10px;
  border-top: 1px solid #ded2b9;
  color: #99896d;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

@media (max-width: 860px) {
  .bot-stage {
    grid-template-columns: minmax(0, 1fr);
  }

  .bot-sheet {
    padding: 22px 24px 18px;
  }

  .bot-illustration {
    height: clamp(190px, 44vw, 270px);
  }

  .bot-passport {
    padding: 22px 24px 18px;
  }
}

@media (max-width: 520px) {
  .bot-stage {
    border-radius: 14px;
  }

  .bot-sheet,
  .bot-passport {
    padding: 18px 15px 15px;
  }

  .bot-sheet::after {
    inset: 7px;
  }

  .bot-sheet-head {
    gap: 8px;
    font-size: 10px;
    letter-spacing: 0.09em;
  }

  .bot-sheet-title {
    flex-wrap: wrap;
    gap: 4px;
  }

  .bot-illustration {
    height: 190px;
  }

  .bot-label-grid,
  .bot-filed-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .bot-wrap-toggle button {
    padding: 5px 8px;
    font-size: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bot-bloom-glow,
  .bot-bloom-main,
  .bot-frame,
  .bot-frame-bloom,
  .bot-submit,
  .bot-secondary {
    transition: none;
  }
}
.bot-wrap-toggle button[aria-pressed='true'] {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.bot-filed-notes {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
@media (max-width: 480px) {
  .bot-wrap-toggle {
    width: 100%;
  }
  .bot-wrap-toggle button {
    flex: 1;
    min-height: 42px;
  }
}
`;export{e as default};