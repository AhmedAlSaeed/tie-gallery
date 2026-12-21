var e=`.brf-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr);
  overflow: hidden;
  border: 2px solid #141414;
  border-radius: 5px;
  background: #eeede6;
  color: #141414;
  font-family: 'SFMono-Regular', 'IBM Plex Mono', Menlo, Consolas, monospace;
  box-shadow: 9px 9px 0 #141414;
  box-sizing: border-box;
}

.brf-stage *,
.brf-stage *::before,
.brf-stage *::after {
  box-sizing: border-box;
}

.brf-left {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 25px 28px 22px;
  background-color: #d6ff3f;
  background-image:
    linear-gradient(rgba(20, 20, 20, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(20, 20, 20, 0.08) 1px, transparent 1px);
  background-size: 28px 28px;
  overflow: hidden;
}

.brf-left::after {
  content: '';
  position: absolute;
  inset: 10px;
  border: 1px solid rgba(20, 20, 20, 0.4);
  pointer-events: none;
}

.brf-left-top {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 11px;
  border-bottom: 1.5px solid #141414;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.brf-logo {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 10px;
}

.brf-logo i {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 19px;
  height: 19px;
  border: 1.5px solid #141414;
  border-radius: 50%;
  font-style: normal;
  font-size: 10px;
  background: #141414;
  color: #d6ff3f;
}

.brf-left-top > span:last-child {
  color: rgba(20, 20, 20, 0.65);
  font-weight: 500;
  letter-spacing: 0.05em;
  text-align: right;
}

.brf-hero {
  position: relative;
  z-index: 2;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-top: 24px;
}

.brf-index {
  display: inline-block;
  margin-bottom: 10px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.brf-title {
  display: flex;
  flex-direction: column;
  margin: 0;
  font-size: clamp(2.7rem, 6.1vw, 4.7rem);
  font-weight: 800;
  letter-spacing: -0.085em;
  line-height: 0.86;
  text-transform: uppercase;
}

.brf-slash {
  color: transparent;
  -webkit-text-stroke: 1.5px #141414;
  margin-left: 0.06em;
}

.brf-diagram {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  min-height: 155px;
  margin: 8px -12px 2px 0;
}

.brf-diagram svg {
  display: block;
  width: 100%;
  max-width: 320px;
  height: auto;
}

.brf-left-copy {
  position: relative;
  z-index: 2;
  margin-top: auto;
}

.brf-left-copy > p {
  max-width: 38ch;
  margin: 0 0 15px;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 13px;
  line-height: 1.55;
}

.brf-left-meta {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding-top: 11px;
  border-top: 1.5px solid #141414;
}

.brf-left-meta span {
  display: block;
  margin-bottom: 3px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.65;
}

.brf-left-meta strong {
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 13px;
  font-weight: 700;
}

.brf-panel {
  display: flex;
  flex-direction: column;
  padding: 24px 30px 18px;
  background:
    linear-gradient(rgba(20, 20, 20, 0.035) 1px, transparent 1px) 0 0 / 100% 24px,
    #eeede6;
}

.brf-panel-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 11px;
  border-bottom: 1.5px solid #141414;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.brf-rule {
  flex: 1;
  height: 1px;
  background: #141414;
  opacity: 0.35;
}

.brf-heading {
  padding: 14px 0 12px;
}

.brf-heading h3 {
  margin: 0 0 4px;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1.05;
}

.brf-heading p {
  margin: 0;
  color: #747168;
  font-size: 10px;
  line-height: 1.5;
}

.brf-form {
  display: flex;
  flex-direction: column;
  gap: 13px;
  margin-top: auto;
}

.brf-form [data-tie-grid] {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 16px;
}

.brf-span {
  grid-column: 1 / -1;
}

.brf-field {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.brf-field label,
.brf-fieldset legend {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 4px;
  padding: 0;
  color: #36352f;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.brf-field label > span,
.brf-fieldset legend > span {
  color: #858175;
  font-weight: 500;
}

.brf-field input,
.brf-field textarea {
  width: 100%;
  padding: 5px 0 7px;
  border: 0;
  border-bottom: 1.5px solid #9e9a8c;
  border-radius: 0;
  background: transparent;
  color: #141414;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 13px;
  line-height: 1.4;
  resize: vertical;
  transition:
    border-color 140ms ease,
    box-shadow 140ms ease;
}

.brf-field textarea {
  min-height: 54px;
  padding-top: 8px;
  border: 1.5px solid #9e9a8c;
  border-radius: 3px;
  padding: 8px 10px;
  background: rgba(255, 255, 255, 0.34);
}

.brf-field input::placeholder,
.brf-field textarea::placeholder {
  color: #999588;
}

.brf-field input:focus-visible,
.brf-field textarea:focus-visible {
  outline: none;
  border-color: #141414;
  box-shadow: 0 2px 0 #141414;
}

.brf-field textarea:focus-visible {
  box-shadow: 3px 3px 0 #141414;
}

.brf-field input[aria-invalid='true'],
.brf-field textarea[aria-invalid='true'] {
  border-color: #a52f1c;
}

.brf-error {
  margin: 4px 0 0;
  color: #a52f1c;
  font-size: 10px;
  line-height: 1.4;
}

.brf-error:empty {
  display: none;
}

.brf-fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.brf-services {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.brf-service {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 9px 6px 6px;
  border: 1.5px solid #9e9a8c;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.3);
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10.5px;
  font-weight: 600;
  cursor: pointer;
  transition:
    border-color 140ms ease,
    background 140ms ease;
}

.brf-service input,
.brf-pill input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.brf-service:has(input:focus-visible),
.brf-pill:has(input:focus-visible) {
  outline: 2px solid #141414;
  outline-offset: 2px;
}

.brf-service:hover,
.brf-pill:hover {
  border-color: #141414;
}

.brf-service.is-on {
  border-color: #141414;
  background: #141414;
  color: #d6ff3f;
}

.brf-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 15px;
  height: 15px;
  border: 1.5px solid currentColor;
  border-radius: 2px;
}

.brf-box svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0;
}

.brf-service.is-on .brf-box svg {
  opacity: 1;
}

.brf-form [data-tie-grid]:has(.brf-fieldset) {
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: 16px;
}

.brf-pills {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.brf-pills--stack {
  grid-template-columns: 1fr;
}

.brf-pill {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding: 6px 8px;
  border: 1.5px solid #9e9a8c;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.3);
  cursor: pointer;
  transition:
    border-color 140ms ease,
    background 140ms ease;
}

.brf-pill strong {
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.2;
}

.brf-pill small {
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  line-height: 1.2;
  color: #5c594f;
}

.brf-pill.is-on {
  border-color: #141414;
  background: #d6ff3f;
  box-shadow: inset 0 0 0 1px #141414;
}

.brf-pill--row {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 5px 8px;
}

.brf-pill--row::after {
  content: '';
  width: 8px;
  height: 8px;
  border: 1.5px solid #141414;
  border-radius: 50%;
  background: transparent;
}

.brf-pill--row.is-on::after {
  background: #141414;
  box-shadow: inset 0 0 0 2px #d6ff3f;
}

.brf-submit-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 1px;
}

.brf-submit {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  min-height: 42px;
  padding: 0 13px 0 16px;
  border: 1.5px solid #141414;
  border-radius: 3px;
  background: #141414;
  color: #d6ff3f;
  font: inherit;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.03em;
  cursor: pointer;
  transition:
    background 140ms ease,
    transform 140ms ease;
}

.brf-submit:hover {
  background: #2b2b27;
  transform: translateY(-1px);
}

.brf-submit:focus-visible,
.brf-again:focus-visible {
  outline: 2px solid #141414;
  outline-offset: 3px;
}

.brf-submit:disabled {
  opacity: 0.55;
  cursor: progress;
}

.brf-submit svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.brf-submit-row p {
  margin: 0;
  color: #888477;
  font-size: 10px;
  line-height: 1.4;
}

.brf-panel-foot {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 14px;
  color: #938f81;
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.brf-receipt {
  display: flex;
  flex-direction: column;
  flex: 1;
  margin-top: 18px;
  padding: 22px;
  border: 1.5px solid #141414;
  border-radius: 3px;
  background: #f6f5ee;
  box-shadow: 5px 5px 0 #d6ff3f;
  animation: brf-rise 220ms ease both;
}

.brf-receipt-top {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 1.5px solid #141414;
}

.brf-receipt-mark {
  display: inline-flex;
  flex: 0 0 34px;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #141414;
  color: #d6ff3f;
  font-size: 15px;
}

.brf-receipt-top .brf-index {
  margin-bottom: 4px;
  color: #6c695e;
}

.brf-receipt-top h3 {
  margin: 0;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: clamp(1.5rem, 3.4vw, 2.1rem);
  font-weight: 800;
  letter-spacing: -0.05em;
  line-height: 1;
  overflow-wrap: anywhere;
}

.brf-receipt-lede {
  max-width: 46ch;
  margin: 13px 0 15px;
  color: #6f6c61;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 13px;
  line-height: 1.5;
}

.brf-receipt-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  margin-bottom: 12px;
  border: 1px solid #c9c6b7;
  background: #c9c6b7;
}

.brf-receipt-grid > div {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 9px 10px;
  background: #fffef9;
  min-width: 0;
}

.brf-receipt-grid span,
.brf-receipt-services > span {
  color: #858176;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.brf-receipt-grid strong {
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 13px;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.brf-receipt-services {
  margin-bottom: 16px;
}

.brf-receipt-services > div {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 6px;
}

.brf-receipt-services > div span {
  padding: 5px 8px;
  border: 1px solid #141414;
  border-radius: 2px;
  background: #d6ff3f;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  font-size: 10px;
  font-weight: 700;
}

.brf-again {
  align-self: flex-start;
  margin-top: auto;
  min-height: 36px;
  padding: 0 14px;
  border: 1.5px solid #141414;
  border-radius: 3px;
  background: transparent;
  color: #141414;
  font: inherit;
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;
}

.brf-again:hover {
  background: #141414;
  color: #d6ff3f;
}

@keyframes brf-rise {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 900px) {
  .brf-stage {
    grid-template-columns: 1fr;
  }

  .brf-hero {
    padding-top: 18px;
  }

  .brf-diagram {
    display: none;
  }

  .brf-left-copy {
    margin-top: 18px;
  }

  .brf-panel {
    padding: 22px 24px 16px;
  }
}

@media (max-width: 600px) {
  .brf-stage {
    box-shadow: 5px 5px 0 #141414;
  }

  .brf-left {
    padding: 20px 18px 18px;
  }

  .brf-left::after {
    inset: 6px;
  }

  .brf-left-top {
    font-size: 10px;
  }

  .brf-left-top > span:last-child {
    display: none;
  }

  .brf-title {
    font-size: clamp(2.5rem, 15vw, 3.6rem);
  }

  .brf-panel {
    padding: 19px 16px 15px;
  }

  .brf-form [data-tie-grid] {
    grid-template-columns: 1fr;
  }

  .brf-form [data-tie-span] {
    grid-column: span 1;
  }

  .brf-span {
    grid-column: auto;
  }

  .brf-pills {
    grid-template-columns: 1fr;
  }

  .brf-submit-row {
    flex-direction: column;
    align-items: stretch;
    gap: 7px;
  }

  .brf-submit {
    justify-content: space-between;
  }

  .brf-receipt {
    padding: 17px;
    box-shadow: 4px 4px 0 #d6ff3f;
  }

  .brf-receipt-grid {
    grid-template-columns: 1fr;
  }

  .brf-receipt-grid .brf-span {
    grid-column: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .brf-stage.brf-stage * {
    transition: none;
    animation: none;
  }
}

.brf-roles {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-bottom: 14px;
}

.brf-role {
  min-height: 30px;
  padding: 0 12px;
  border: 1.5px solid #141414;
  border-radius: 3px;
  background: transparent;
  color: #141414;
  font: inherit;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

.brf-role.is-on {
  background: #141414;
  color: #d6ff3f;
}

.brf-role:focus-visible {
  outline: 2px solid #141414;
  outline-offset: 2px;
}

.brf-locked {
  margin: 0;
  font-size: 12px;
}

.brf-served {
  margin-top: 14px;
  border: 1.5px solid #141414;
  border-radius: 3px;
  padding: 8px 10px;
}

.brf-served summary {
  cursor: pointer;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.brf-served pre {
  margin: 8px 0 0;
  font-size: 11px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
`;export{e as default};