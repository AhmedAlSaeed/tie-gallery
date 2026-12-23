var e=`.rsv-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
  overflow: hidden;
  border-radius: 18px;
  background: #f6efe1;
  color: #2a1d17;
  font-family: 'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif;
  box-shadow: 0 24px 60px rgba(30, 15, 10, 0.28);
  box-sizing: border-box;
}

.rsv-stage *,
.rsv-stage *::before,
.rsv-stage *::after {
  box-sizing: border-box;
}

.rsv-art {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 28px 30px 22px;
  background:
    radial-gradient(circle at 50% 42%, rgba(201, 121, 61, 0.22), transparent 48%),
    radial-gradient(circle at 0% 100%, rgba(0, 0, 0, 0.35), transparent 55%),
    linear-gradient(155deg, #451e1c 0%, #2b1213 70%);
  color: #f3e6cf;
  overflow: hidden;
}

.rsv-art::before {
  content: '';
  position: absolute;
  inset: 11px;
  border: 1px solid rgba(232, 216, 186, 0.28);
  pointer-events: none;
}

.rsv-art-top {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.rsv-monogram {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid rgba(232, 216, 186, 0.7);
  border-radius: 50%;
  color: #e8d8ba;
  font-size: 13px;
  letter-spacing: 0.08em;
  font-style: italic;
}

.rsv-est {
  color: rgba(232, 216, 186, 0.66);
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-align: right;
  text-transform: uppercase;
}

.rsv-illustration {
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 180px;
  margin: 2px -14px 0;
}

.rsv-illustration svg {
  display: block;
  width: 100%;
  max-width: 310px;
  height: auto;
}

.rsv-art-copy {
  position: relative;
  z-index: 2;
  margin-top: auto;
}

.rsv-kicker {
  display: inline-block;
  margin-bottom: 9px;
  color: #d7a45c;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.19em;
  text-transform: uppercase;
}

.rsv-name {
  margin: 0 0 12px;
  font-size: clamp(2.9rem, 6.2vw, 4.6rem);
  font-weight: 400;
  letter-spacing: -0.035em;
  line-height: 0.86;
}

.rsv-name em {
  font-weight: 400;
  color: #d7a45c;
}

.rsv-art-copy p {
  max-width: 35ch;
  margin: 0 0 16px;
  color: rgba(243, 230, 207, 0.72);
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 13px;
  line-height: 1.6;
}

.rsv-art-foot {
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  gap: 5px 14px;
  padding-top: 12px;
  border-top: 1px solid rgba(232, 216, 186, 0.22);
  color: rgba(232, 216, 186, 0.62);
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.rsv-panel {
  display: flex;
  flex-direction: column;
  padding: 26px 34px 20px;
  background:
    radial-gradient(circle at 100% 0%, rgba(215, 164, 92, 0.14), transparent 32%),
    linear-gradient(90deg, rgba(42, 29, 23, 0.04) 1px, transparent 1px) 0 0 / 26px 26px,
    #f6efe1;
}

.rsv-panel-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 11px;
  border-bottom: 1px solid #d8c8ae;
  color: #665039;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.rsv-intro {
  padding: 15px 0 12px;
}

.rsv-intro h3 {
  margin: 0 0 4px;
  font-size: 25px;
  font-weight: 400;
  letter-spacing: -0.025em;
  line-height: 1.05;
}

.rsv-intro p {
  margin: 0;
  color: #665039;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 13px;
  line-height: 1.5;
}

.rsv-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: auto;
}

.rsv-fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.rsv-fieldset legend,
.rsv-label,
.rsv-field label {
  display: block;
  margin-bottom: 6px;
  color: #6d5c47;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.rsv-dates {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 7px;
}

.rsv-date {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  padding: 8px 4px 7px;
  border: 1px solid #d8c8ae;
  border-radius: 4px;
  background: rgba(255, 252, 245, 0.7);
  cursor: pointer;
  transition:
    background 150ms ease,
    border-color 150ms ease,
    color 150ms ease;
}

.rsv-date input,
.rsv-time input,
.rsv-seat input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.rsv-date:has(input:focus-visible),
.rsv-time:has(input:focus-visible),
.rsv-seat:has(input:focus-visible) {
  outline: 2px solid #a45232;
  outline-offset: 2px;
}

.rsv-date:hover,
.rsv-time:hover,
.rsv-seat:hover {
  border-color: #6b4030;
}

.rsv-date > span {
  color: #665039;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.rsv-date strong {
  font-size: 23px;
  font-weight: 400;
  line-height: 1;
}

.rsv-date small {
  color: #665039;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.rsv-date.is-active {
  border-color: #3e1b1b;
  background: #3e1b1b;
  color: #f6e8cf;
}

.rsv-date.is-active > span,
.rsv-date.is-active small {
  color: #d7a45c;
}

.rsv-times {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 7px;
}

.rsv-time {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 7px 8px;
  border: 1px solid #d8c8ae;
  border-radius: 4px;
  background: rgba(255, 252, 245, 0.7);
  cursor: pointer;
  transition:
    border-color 150ms ease,
    background 150ms ease;
}

.rsv-time strong {
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 13px;
  font-weight: 700;
}

.rsv-time small {
  color: #665039;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 10px;
  line-height: 1.25;
}

.rsv-time.is-active {
  border-color: #6b4030;
  background: #e9dcc3;
  box-shadow: inset 0 0 0 1px #6b4030;
}

.rsv-form [data-tie-grid]:has(.rsv-seating) {
  display: grid;
  grid-template-columns: 0.34fr 0.66fr;
  gap: 16px;
  align-items: start;
}

.rsv-stepper {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px;
  border: 1px solid #d8c8ae;
  border-radius: 999px;
  background: rgba(255, 252, 245, 0.7);
}

.rsv-stepper button {
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: #3e1b1b;
  font: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
}

.rsv-stepper button:hover:not(:disabled) {
  background: #e9dcc3;
}

.rsv-stepper button:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.rsv-stepper output {
  min-width: 22px;
  text-align: center;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 13px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.rsv-seating {
  min-width: 0;
}

.rsv-seats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.rsv-seat {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 6px 7px;
  border: 1px solid #d8c8ae;
  border-radius: 4px;
  background: rgba(255, 252, 245, 0.7);
  cursor: pointer;
  transition:
    border-color 150ms ease,
    background 150ms ease;
}

.rsv-seat strong {
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.2;
}

.rsv-seat small {
  color: #665039;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 10px;
  line-height: 1.25;
}

.rsv-seat.is-active {
  border-color: #6b4030;
  background: #e9dcc3;
  box-shadow: inset 0 0 0 1px #6b4030;
}

.rsv-form [data-tie-grid] {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.rsv-field {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.rsv-field label span {
  margin-left: 6px;
  color: #a49177;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: none;
}

.rsv-field input,
.rsv-field textarea {
  width: 100%;
  padding: 10px 11px;
  border: 1px solid #d8c8ae;
  border-radius: 4px;
  background: rgba(255, 252, 245, 0.86);
  color: #2a1d17;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 13px;
  line-height: 1.4;
  resize: vertical;
  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.rsv-field input {
  height: 39px;
  padding: 0 11px;
}

.rsv-field input::placeholder,
.rsv-field textarea::placeholder {
  color: #b2a48f;
}

.rsv-field input:focus-visible,
.rsv-field textarea:focus-visible {
  outline: none;
  border-color: #6b4030;
  box-shadow: 0 0 0 3px rgba(164, 82, 50, 0.16);
}

.rsv-field input[aria-invalid='true'] {
  border-color: #a33c2a;
}

.rsv-error {
  margin: 4px 0 0;
  color: #a33c2a;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 10px;
  line-height: 1.3;
}

.rsv-error:empty {
  display: none;
}

.rsv-submit {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid #3e1b1b;
  border-radius: 4px;
  background: #3e1b1b;
  color: #f6e8cf;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition:
    background 160ms ease,
    color 160ms ease;
}

.rsv-submit:hover {
  background: #5a2924;
}

.rsv-submit:focus-visible,
.rsv-again:focus-visible,
.rsv-stepper button:focus-visible {
  outline: 2px solid #a45232;
  outline-offset: 2px;
}

.rsv-note {
  margin: 0;
  text-align: center;
  color: #665039;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 10px;
  line-height: 1.4;
}

.rsv-panel-foot {
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 15px;
  color: #ab9a82;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.rsv-confirm {
  display: flex;
  flex-direction: column;
  flex: 1;
  margin-top: 20px;
  padding: 22px;
  border: 1px solid #3e1b1b;
  border-radius: 6px;
  background:
    linear-gradient(90deg, rgba(62, 27, 27, 0.05) 1px, transparent 1px) 0 0 / 22px 22px,
    #fbf5e8;
  box-shadow: 5px 5px 0 #3e1b1b;
  animation: rsv-rise 260ms ease both;
}

.rsv-confirm:focus-visible {
  outline: 2px solid var(--example-focus, #a45232);
  outline-offset: 7px;
}

.rsv-confirm-head {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 10px;
  margin-bottom: 16px;
  border-bottom: 1px dashed #c5b290;
  color: #665039;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.rsv-confirm-head span:last-child {
  color: #3e1b1b;
}

.rsv-confirm h3 {
  margin: 0 0 8px;
  font-size: clamp(1.8rem, 4.2vw, 2.5rem);
  font-weight: 400;
  letter-spacing: -0.03em;
  line-height: 1;
}

.rsv-confirm > p {
  max-width: 42ch;
  margin: 0 0 16px;
  color: #7e6c58;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 13px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.rsv-receipt {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  margin-bottom: 14px;
  border: 1px solid #ddcdb3;
  background: #ddcdb3;
}

.rsv-receipt > div {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 11px;
  background: #fffaf0;
}

.rsv-receipt span,
.rsv-confirm-notes span,
.rsv-confirm-code span {
  color: #665039;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.rsv-receipt strong {
  font-size: 13px;
  font-weight: 400;
}

.rsv-confirm-notes {
  margin-bottom: 13px;
  padding: 10px 11px;
  border: 1px solid #ddcdb3;
  background: #fffaf0;
}

.rsv-confirm-notes p {
  margin: 4px 0 0;
  color: #5e4c39;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 13px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}

.rsv-confirm-code {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  padding: 10px 0;
  border-top: 1px solid #ddcdb3;
  border-bottom: 1px solid #ddcdb3;
}

.rsv-confirm-code strong {
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 13px;
  letter-spacing: 0.08em;
}

.rsv-again {
  align-self: flex-start;
  min-height: 38px;
  padding: 0 15px;
  border: 1px solid #3e1b1b;
  border-radius: 4px;
  background: transparent;
  color: #3e1b1b;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, sans-serif;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.rsv-again:hover {
  background: #3e1b1b;
  color: #f6efe1;
}

@keyframes rsv-rise {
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
  .rsv-stage {
    grid-template-columns: 1fr;
  }

  .rsv-art {
    padding: 24px 26px 20px;
  }

  .rsv-illustration {
    display: none;
  }

  .rsv-name br {
    display: none;
  }

  .rsv-name em {
    margin-left: 0.15em;
  }

  .rsv-panel {
    padding: 24px 26px 18px;
  }
}

@media (max-width: 600px) {
  .rsv-art {
    padding: 22px 18px 18px;
    min-height: 250px;
  }

  .rsv-name {
    font-size: 3rem;
  }

  .rsv-panel {
    padding: 20px 18px 16px;
  }

  .rsv-dates,
  .rsv-times {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .rsv-form [data-tie-grid]:has(.rsv-seating) {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .rsv-seats {
    grid-template-columns: 1fr;
  }

  .rsv-seat {
    flex-direction: row;
    align-items: baseline;
    gap: 6px;
  }

  .rsv-form [data-tie-grid],
  .rsv-receipt {
    grid-template-columns: 1fr;
  }

  .rsv-confirm {
    padding: 18px;
    box-shadow: 4px 4px 0 #3e1b1b;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rsv-stage.rsv-stage * {
    transition: none;
    animation: none;
  }
}
`;export{e as default};