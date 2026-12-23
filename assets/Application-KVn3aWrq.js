var e=`.app-stage {
  width: 100%;
  max-width: 1040px;
  display: grid;
  grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
  overflow: hidden;
  border-radius: 24px;
  background: #f7f3ea;
  color: #1f2a24;
  box-shadow: 0 26px 70px rgba(24, 36, 30, 0.24);
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
}

.app-rail {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 28px;
  padding: 34px 32px;
  background:
    radial-gradient(circle at 18% 8%, rgba(126, 176, 140, 0.28), transparent 34%),
    linear-gradient(160deg, #1d3a2f 0%, #142a23 60%, #0e1e19 100%);
  color: #e9f0df;
}

.app-rail-top,
.app-rail-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(233, 240, 223, 0.66);
}

.app-mark {
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid rgba(233, 240, 223, 0.4);
  color: #e9f0df;
  font-family: 'Iowan Old Style', Georgia, serif;
  font-size: 16px;
  letter-spacing: 0;
  text-transform: none;
}

.app-rail-copy h2 {
  margin: 0 0 16px;
  font-family: 'Iowan Old Style', 'Palatino Linotype', Georgia, serif;
  font-size: clamp(32px, 3.4vw, 46px);
  font-weight: 500;
  line-height: 1.02;
  letter-spacing: -0.02em;
}

.app-rail-copy h2 em {
  color: #a9d3aa;
  font-weight: 400;
}

.app-rail-copy p {
  margin: 0;
  max-width: 34ch;
  font-size: 13px;
  line-height: 1.65;
  color: rgba(233, 240, 223, 0.72);
}

.app-rail-art {
  position: relative;
  height: 128px;
  border-top: 1px solid rgba(233, 240, 223, 0.18);
  border-bottom: 1px solid rgba(233, 240, 223, 0.18);
  overflow: hidden;
}

.app-orb {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(169, 211, 170, 0.5);
  background: radial-gradient(circle at 35% 30%, rgba(169, 211, 170, 0.35), transparent 62%);
}

.app-orb-a {
  width: 76px;
  height: 76px;
  left: 22px;
  top: 24px;
}

.app-orb-b {
  width: 46px;
  height: 46px;
  left: 98px;
  top: 38px;
  border-color: rgba(240, 216, 168, 0.5);
}

.app-orb-c {
  width: 92px;
  height: 92px;
  right: 20px;
  top: 18px;
  border-style: dashed;
  background: none;
}

.app-rule {
  position: absolute;
  left: 32px;
  right: 32px;
  top: 50%;
  height: 1px;
  background: rgba(233, 240, 223, 0.22);
}

.app-rail-caption {
  position: absolute;
  left: 32px;
  bottom: 12px;
  font-size: 9px;
  letter-spacing: 0.18em;
  color: rgba(233, 240, 223, 0.5);
}

.app-rail-foot {
  flex-direction: column;
  align-items: flex-start;
}

.app-sync-note {
  display: flex;
  align-items: center;
  gap: 8px;
  line-height: 1.5;
  letter-spacing: 0.08em;
  color: rgba(233, 240, 223, 0.76);
}

.app-sync-note i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #a9d3aa;
  box-shadow: 0 0 0 4px rgba(169, 211, 170, 0.16);
}

.app-panel {
  padding: 34px 34px 32px;
}

.app-head {
  position: relative;
  margin-bottom: 20px;
}

.app-kicker {
  display: block;
  margin-bottom: 8px;
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #6b7d6c;
}

.app-head h2 {
  margin: 0 0 8px;
  font-family: 'Iowan Old Style', Georgia, serif;
  font-size: clamp(26px, 2.6vw, 34px);
  font-weight: 500;
  letter-spacing: -0.01em;
}

.app-head p {
  margin: 0;
  max-width: 46ch;
  font-size: 12.5px;
  line-height: 1.55;
  color: #66736a;
}

.app-status {
  position: absolute;
  top: 0;
  right: 0;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid #d6d3c4;
  background: #fbf9f2;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #3f5546;
}

.app-status i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #8fa88f;
}

.app-status-pending i,
.app-status-saving i {
  background: #c29a4b;
}

.app-status-saved i {
  background: #4d9a67;
}

.app-status-error {
  border-color: #d8a69e;
  color: #8c3b2f;
}

.app-status-error i {
  background: #b54a3b;
}

.app-status-unavailable {
  color: #7a776d;
}

.app-restored {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 18px;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid #cddcbf;
  background: #eef4e6;
}

.app-restored strong {
  display: block;
  font-size: 12px;
  color: #243c2e;
}

.app-restored span {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  color: #62735f;
}

.app-discard,
.app-clear,
.app-again {
  border: 0;
  background: none;
  cursor: pointer;
  font: inherit;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #365342;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.app-form {
  display: grid;
  gap: 15px;
}

.app-field {
  display: grid;
  gap: 6px;
}

.app-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.app-field label,
.app-field legend {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #3f4f43;
}

.app-private {
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid #d8b9a2;
  background: #fbf0e5;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8a5536;
}

.app-field input:not([type='radio']),
.app-field textarea {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #d8d4c4;
  border-radius: 10px;
  background: #fffdf8;
  padding: 11px 12px;
  font: inherit;
  font-size: 14px;
  color: #1f2a24;
  outline: none;
  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.app-field input:not([type='radio']):focus,
.app-field textarea:focus {
  border-color: #4d7a5e;
  box-shadow: 0 0 0 3px rgba(77, 122, 94, 0.16);
}

.app-field textarea {
  resize: vertical;
  min-height: 96px;
  line-height: 1.5;
}

.app-hint {
  margin: 0;
  font-size: 11px;
  line-height: 1.45;
  color: #7d8378;
}

.app-error {
  font-size: 11px;
  color: #a13f31;
}

.app-fieldset {
  display: block;
  margin: 0;
  padding: 0;
  border: 0;
  display: grid;
  gap: 8px;
}

.app-tracks {
  display: grid;
  gap: 6px;
}

.app-track {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 11px;
  border: 1px solid #dcd8c8;
  border-radius: 10px;
  background: #fffdf8;
  font-size: 12px;
  color: #3b4a3e;
  cursor: pointer;
}

.app-track input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.app-track-mark {
  width: 14px;
  height: 14px;
  flex: none;
  border-radius: 50%;
  border: 1.5px solid #aeb6a6;
  background: #fffdf8;
}

.app-track-on {
  border-color: #4d7a5e;
  background: #f0f6ea;
}

.app-track-on .app-track-mark {
  border-color: #4d7a5e;
  box-shadow: inset 0 0 0 3px #fffdf8;
  background: #4d7a5e;
}

.app-actions {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 4px;
}

.app-submit {
  border: 0;
  border-radius: 999px;
  padding: 12px 20px;
  background: #1d3a2f;
  color: #f2f4e8;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

.app-submit:disabled {
  opacity: 0.55;
  cursor: default;
}

.app-submitted {
  padding: 16px 0 8px;
}

.app-submitted:focus-visible {
  outline: 3px solid var(--example-focus, #227154);
  outline-offset: 10px;
  border-radius: 10px;
}

.app-submitted h2 {
  margin: 0 0 12px;
  font-family: 'Iowan Old Style', Georgia, serif;
  font-size: clamp(28px, 2.8vw, 38px);
  font-weight: 500;
}

.app-submitted p {
  margin: 0 0 18px;
  max-width: 44ch;
  font-size: 13px;
  line-height: 1.6;
  color: #56635a;
}

.app-receipt {
  display: inline-flex;
  flex-direction: column;
  gap: 3px;
  margin-bottom: 20px;
  padding: 12px 16px;
  border: 1px solid #dcd8c8;
  border-radius: 12px;
  background: #fffdf8;
}

.app-receipt span {
  font-size: 9px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #7d8378;
}

.app-receipt strong {
  font-family: 'Iowan Old Style', Georgia, serif;
  font-size: 18px;
  font-weight: 500;
}

.app-again {
  display: block;
  text-decoration: none;
}

@media (max-width: 760px) {
  .app-stage {
    grid-template-columns: 1fr;
  }

  .app-rail-art {
    display: none;
  }

  .app-panel {
    padding: 26px 22px;
  }

  .app-status {
    position: static;
    margin-top: 12px;
  }
}
.app-track:has(input:focus-visible) {
  outline: 3px solid #227154;
  outline-offset: 2px;
}
@media (max-width: 480px) {
  .app-stage {
    grid-template-columns: minmax(0, 1fr);
    border-radius: 16px;
  }
  .app-rail,
  .app-panel {
    padding: 20px 16px;
  }
  .app-rail {
    gap: 16px;
  }
  .app-rail-copy h2 {
    font-size: clamp(1.8rem, 9vw, 2.6rem);
  }
  .app-rail-top,
  .app-rail-foot,
  .app-actions,
  .app-restored {
    flex-wrap: wrap;
  }
  .app-actions button {
    width: 100%;
    min-height: 44px;
  }
}
`;export{e as default};