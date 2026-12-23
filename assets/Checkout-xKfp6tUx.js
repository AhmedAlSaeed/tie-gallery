var e=`.cko-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 0.86fr) minmax(0, 1.14fr);
  overflow: hidden;
  border-radius: 22px;
  background: #f3efe4;
  color: #1b211d;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  box-shadow: 0 24px 60px rgba(18, 30, 24, 0.22);
  box-sizing: border-box;
}

.cko-stage *,
.cko-stage *::before,
.cko-stage *::after {
  box-sizing: border-box;
}

.cko-visual {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 26px 28px 22px;
  background:
    radial-gradient(circle at 62% 38%, rgba(216, 227, 127, 0.16), transparent 40%),
    radial-gradient(circle at 8% 94%, rgba(255, 255, 255, 0.1), transparent 45%),
    linear-gradient(160deg, #1b2a23 0%, #101914 72%);
  color: #f1eddf;
  overflow: hidden;
}

.cko-visual::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: radial-gradient(rgba(255, 255, 255, 0.11) 0.6px, transparent 0.7px);
  background-size: 5px 5px;
  opacity: 0.35;
}

.cko-brand {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.cko-mark {
  width: 14px;
  height: 14px;
  border: 1.5px solid #d9e37f;
  border-radius: 50%;
  position: relative;
}

.cko-mark::after {
  content: '';
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: #d9e37f;
}

.cko-edition {
  margin-left: auto;
  color: #a9b3a6;
  font-weight: 500;
  letter-spacing: 0.12em;
}

.cko-art-wrap {
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 230px;
  margin: 6px -12px 2px;
}

.cko-art {
  display: block;
  width: 100%;
  max-width: 440px;
  height: auto;
}

.cko-badge {
  position: absolute;
  right: 6px;
  top: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 84px;
  height: 84px;
  border: 1px solid rgba(217, 227, 127, 0.6);
  border-radius: 50%;
  color: #d9e37f;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  line-height: 1.35;
  text-align: center;
  text-transform: uppercase;
  transform: rotate(9deg);
  background: rgba(15, 24, 20, 0.6);
}

.cko-visual-copy {
  position: relative;
  z-index: 2;
  margin-top: auto;
}

.cko-tag {
  display: inline-block;
  margin-bottom: 8px;
  color: #d9e37f;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.19em;
  text-transform: uppercase;
}

.cko-product {
  margin: 0 0 10px;
  font-size: clamp(2.8rem, 6vw, 4.4rem);
  font-weight: 800;
  letter-spacing: -0.065em;
  line-height: 0.9;
}

.cko-visual-copy p {
  max-width: 36ch;
  margin: 0 0 16px;
  color: #b9c2b5;
  font-size: 13px;
  line-height: 1.55;
}

.cko-spec-row {
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-top: 13px;
  border-top: 1px solid rgba(241, 237, 223, 0.18);
}

.cko-spec-row span {
  padding: 5px 9px;
  border: 1px solid rgba(241, 237, 223, 0.2);
  border-radius: 999px;
  color: #d6d2c2;
  font-size: 10px;
  letter-spacing: 0.04em;
}

.cko-panel {
  display: flex;
  flex-direction: column;
  padding: 24px 32px 20px;
  background:
    radial-gradient(circle at 100% 0%, rgba(217, 227, 127, 0.25), transparent 32%), #f3efe4;
}

.cko-steps {
  display: flex;
  align-items: center;
  gap: 18px;
  padding-bottom: 13px;
  border-bottom: 1px solid #d6cebc;
  color: #60594c;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.cko-step {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.cko-step i {
  font-style: normal;
  font-weight: 600;
  opacity: 0.7;
}

.cko-step.is-active {
  color: #1b211d;
}

.cko-step.is-active i {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #1b211d;
  color: #d9e37f;
  font-size: 10px;
  opacity: 1;
}

.cko-step.is-done {
  color: #485247;
}

.cko-heading {
  padding: 16px 0 14px;
}

.cko-heading h3 {
  margin: 0 0 5px;
  font-size: 27px;
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1.05;
}

.cko-heading p {
  margin: 0;
  color: #60594c;
  font-size: 13px;
  line-height: 1.45;
}

.cko-bag {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 13px;
  border: 1px solid #d8d0be;
  border-radius: 14px;
  background: #fbf8f0;
}

.cko-thumb {
  flex: 0 0 50px;
  width: 50px;
  height: 50px;
}

.cko-thumb svg {
  display: block;
  width: 100%;
  height: 100%;
}

.cko-bag-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.cko-bag-info strong {
  font-size: 13px;
  font-weight: 700;
}

.cko-bag-info span {
  color: #60594c;
  font-size: 10.5px;
}

.cko-bag-info .cko-unit {
  color: #3e463d;
  font-weight: 600;
}

.cko-qty {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-left: auto;
  padding: 3px;
  border: 1px solid #d8d0be;
  border-radius: 999px;
  background: #fffdf8;
}

.cko-qty button {
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: #1b211d;
  font: inherit;
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
}

.cko-qty button:hover:not(:disabled) {
  background: #e7e0ce;
}

.cko-qty button:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.cko-qty output {
  min-width: 18px;
  text-align: center;
  font-size: 13px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.cko-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 0;
}

.cko-form > [data-tie-path='qty'] {
  margin-bottom: 2px;
}

.cko-form > [data-tie-live] {
  position: absolute;
}

.cko-form [data-tie-grid] {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.cko-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.cko-span {
  grid-column: 1 / -1;
}

.cko-field {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.cko-field label,
.cko-fieldset legend {
  display: block;
  margin-bottom: 5px;
  color: #615c50;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.cko-field input {
  width: 100%;
  height: 38px;
  padding: 0 12px;
  border: 1px solid #d6cebc;
  border-radius: 9px;
  background: #fffdf8;
  color: #1b211d;
  font: inherit;
  font-size: 13px;
  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.cko-field input::placeholder {
  color: #b1a998;
}

.cko-field input:focus-visible {
  outline: none;
  border-color: #1b211d;
  box-shadow: 0 0 0 3px rgba(154, 168, 77, 0.3);
}

.cko-field input[aria-invalid='true'] {
  border-color: #b24732;
}

.cko-error {
  margin: 4px 0 0;
  color: #a63d28;
  font-size: 10.5px;
  line-height: 1.3;
}

.cko-error:empty {
  display: none;
}

.cko-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.cko-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.cko-bag-qty {
  display: flex;
  margin-left: auto;
}

.cko-fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.cko-shipping {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.cko-ship {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 11px;
  border: 1px solid #d6cebc;
  border-radius: 10px;
  background: #fffdf8;
  cursor: pointer;
  transition:
    border-color 150ms ease,
    background 150ms ease;
}

.cko-ship:hover {
  border-color: #1b211d;
}

.cko-ship input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.cko-ship:has(input:focus-visible) {
  outline: 2px solid #1b211d;
  outline-offset: 2px;
}

.cko-ship.is-active {
  border-color: #1b211d;
  background: #e9e4d2;
  box-shadow: inset 0 0 0 1px #1b211d;
}

.cko-ship-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.cko-ship-main strong {
  font-size: 13px;
  font-weight: 700;
}

.cko-ship-main small {
  color: #60594c;
  font-size: 10px;
}

.cko-ship-price {
  font-size: 10.5px;
  font-weight: 700;
}

.cko-totals {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding-top: 10px;
  border-top: 1px solid #d6cebc;
  font-size: 13px;
  color: #686256;
}

.cko-totals > div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.cko-grand {
  align-items: baseline;
  padding-top: 4px;
  color: #1b211d;
  font-size: 13px;
  font-weight: 700;
}

.cko-grand strong {
  font-size: 20px;
  letter-spacing: -0.03em;
}

.cko-submit {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 46px;
  padding: 0 16px 0 18px;
  border: 0;
  border-radius: 12px;
  background: #1b211d;
  color: #f4f0e4;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition:
    background 160ms ease,
    transform 160ms ease;
}

.cko-submit:hover {
  background: #33453a;
  transform: translateY(-1px);
}

.cko-submit:focus-visible,
.cko-again:focus-visible,
.cko-qty button:focus-visible {
  outline: 2px solid #7e8a37;
  outline-offset: 2px;
}

.cko-submit:disabled {
  opacity: 0.55;
  cursor: progress;
}

.cko-submit-total {
  padding: 5px 9px;
  border-radius: 999px;
  background: #d9e37f;
  color: #1b211d;
  font-size: 13px;
  font-weight: 700;
}

.cko-note {
  margin: 0;
  text-align: center;
  color: #60594c;
  font-size: 10px;
  line-height: 1.4;
}

.cko-panel-foot {
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 14px;
  color: #aca494;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.cko-confirm {
  display: flex;
  flex-direction: column;
  flex: 1;
  margin-top: 18px;
  padding: 22px;
  border: 1px solid #1b211d;
  border-radius: 18px;
  background: #fbf8f0;
  box-shadow: 5px 5px 0 #d9e37f;
  animation: cko-rise 240ms ease both;
}

.cko-confirm:focus-visible {
  outline: 2px solid var(--example-focus, #7e8a37);
  outline-offset: 7px;
}

.cko-check {
  width: 46px;
  height: 46px;
  margin-bottom: 14px;
}

.cko-check svg {
  display: block;
  width: 100%;
  height: 100%;
  fill: #1b211d;
  stroke: #d9e37f;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.cko-confirm h3 {
  margin: 0 0 8px;
  font-size: clamp(1.6rem, 3.6vw, 2.2rem);
  font-weight: 800;
  letter-spacing: -0.05em;
  line-height: 1;
}

.cko-confirm > p {
  max-width: 42ch;
  margin: 0 0 18px;
  color: #716a5c;
  font-size: 13px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.cko-receipt {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  margin-bottom: 18px;
  border: 1px solid #ddd5c3;
  border-radius: 12px;
  overflow: hidden;
  background: #ddd5c3;
}

.cko-receipt > div {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 11px 12px;
  background: #fffdf8;
}

.cko-receipt span {
  color: #60594c;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.cko-receipt strong {
  font-size: 13px;
  font-weight: 700;
}

.cko-again {
  align-self: flex-start;
  min-height: 38px;
  padding: 0 15px;
  border: 1px solid #1b211d;
  border-radius: 999px;
  background: transparent;
  color: #1b211d;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.cko-again:hover {
  background: #1b211d;
  color: #f3efe4;
}

@keyframes cko-rise {
  from {
    opacity: 0;
    transform: translateY(9px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 900px) {
  .cko-stage {
    grid-template-columns: 1fr;
  }

  .cko-visual {
    padding: 24px 24px 20px;
  }

  .cko-art-wrap {
    min-height: 190px;
  }

  .cko-art {
    max-width: 340px;
  }

  .cko-product {
    font-size: clamp(2.6rem, 9vw, 4rem);
  }
}

@media (max-width: 560px) {
  .cko-visual {
    padding: 20px 18px 18px;
  }

  .cko-art-wrap {
    min-height: 160px;
    margin: 0 -8px;
  }

  .cko-badge {
    right: 0;
    top: 8px;
    width: 68px;
    height: 68px;
    font-size: 10px;
  }

  .cko-panel {
    padding: 20px 18px 16px;
  }

  .cko-grid,
  .cko-form [data-tie-grid],
  .cko-shipping,
  .cko-receipt {
    grid-template-columns: 1fr;
  }

  .cko-steps {
    gap: 10px;
    font-size: 10px;
  }

  .cko-bag {
    flex-wrap: wrap;
  }

  .cko-bag-qty,
  .cko-qty {
    margin-left: 0;
  }

  .cko-confirm {
    padding: 18px;
    box-shadow: 4px 4px 0 #d9e37f;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cko-stage.cko-stage * {
    transition: none;
    animation: none;
  }
}

.cko-agent {
  display: grid;
  gap: 12px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px dashed rgba(27, 33, 29, 0.25);
  font-size: 12.5px;
  line-height: 1.45;
}

.cko-agent h4 {
  margin: 0 0 6px;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.cko-agent ul {
  margin: 4px 0 0;
  padding-left: 18px;
}

.cko-agent-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.cko-agent-btn {
  padding: 6px 12px;
  border: 1px solid #1b211d;
  border-radius: 999px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.cko-agent-btn:hover {
  background: rgba(27, 33, 29, 0.08);
}

.cko-agent-result {
  margin-top: 8px;
}

.cko-agent-json {
  max-height: 150px;
  margin: 0 0 8px;
  padding: 8px;
  overflow: auto;
  border-radius: 8px;
  background: rgba(27, 33, 29, 0.07);
  font-size: 11px;
}

.cko-agent-note {
  min-height: 1.4em;
  margin: 6px 0 0;
}
`;export{e as default};