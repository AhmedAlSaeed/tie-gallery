var e=`.lgn-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.04fr);
  overflow: hidden;
  border-radius: 26px;
  background: #f4f5fa;
  color: #161b34;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  box-shadow:
    0 28px 70px rgba(13, 17, 46, 0.26),
    0 0 0 1px rgba(17, 22, 52, 0.08);
  box-sizing: border-box;
}

.lgn-stage *,
.lgn-stage *::before,
.lgn-stage *::after {
  box-sizing: border-box;
}

.lgn-brand {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 27px 30px 23px;
  background:
    radial-gradient(circle at 80% 15%, rgba(255, 143, 184, 0.18), transparent 34%),
    radial-gradient(circle at 16% 86%, rgba(81, 98, 255, 0.35), transparent 42%),
    linear-gradient(155deg, #12152f 0%, #0b0e21 70%);
  color: #f6f2ea;
  overflow: hidden;
}

.lgn-brand-top {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.lgn-logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.03em;
}

.lgn-logo svg {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: #ffbd93;
  stroke-width: 1.5;
  stroke-linecap: round;
}

.lgn-logo circle:last-child {
  fill: #ffbd93;
  stroke: none;
}

.lgn-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: rgba(246, 242, 234, 0.62);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.lgn-status i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #87e6c1;
  box-shadow: 0 0 0 3px rgba(135, 230, 193, 0.16);
}

.lgn-art {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.lgn-art svg {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 118%;
  max-width: 560px;
  height: auto;
  transform: translate(-50%, -53%);
}

.lgn-orbits {
  transform-origin: 242px 242px;
  animation: lgn-drift 34s linear infinite;
}

.lgn-brand-copy {
  position: relative;
  z-index: 2;
  margin-top: auto;
  padding-top: 210px;
}

.lgn-eyebrow {
  display: inline-block;
  margin-bottom: 9px;
  color: #ffbd93;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

.lgn-headline {
  margin: 0 0 12px;
  font-size: clamp(2.7rem, 6.2vw, 4.3rem);
  font-weight: 700;
  letter-spacing: -0.065em;
  line-height: 0.92;
}

.lgn-headline em {
  color: #ffbd93;
  font-style: normal;
}

.lgn-brand-copy p {
  max-width: 30ch;
  margin: 0 0 18px;
  color: rgba(246, 242, 234, 0.66);
  font-size: 13px;
  line-height: 1.55;
}

.lgn-brand-foot {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-top: 13px;
  border-top: 1px solid rgba(246, 242, 234, 0.14);
  color: rgba(246, 242, 234, 0.45);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.lgn-panel {
  display: flex;
  flex-direction: column;
  padding: 25px 38px 19px;
  background:
    radial-gradient(circle at 100% 0%, rgba(255, 189, 147, 0.2), transparent 30%),
    radial-gradient(circle at 0% 100%, rgba(81, 98, 255, 0.08), transparent 38%), #f4f5fa;
}

.lgn-panel-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #dfe2ee;
  color: #858aa0;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.lgn-demo-pill {
  padding: 4px 9px;
  border: 1px solid #cfd3e3;
  border-radius: 999px;
  background: #fff;
  color: #3b4263;
  font-size: 10px;
  letter-spacing: 0.08em;
}

.lgn-form-wrap {
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1;
  width: 100%;
  max-width: 380px;
  margin: 0 auto;
  padding: 18px 0 8px;
}

.lgn-intro {
  padding-bottom: 17px;
}

.lgn-intro .lgn-eyebrow {
  color: #5b65d6;
}

.lgn-intro h3 {
  margin: 0 0 6px;
  font-size: clamp(1.9rem, 3.6vw, 2.35rem);
  font-weight: 700;
  letter-spacing: -0.055em;
  line-height: 1.02;
}

.lgn-intro p {
  margin: 0;
  max-width: 38ch;
  color: #72788f;
  font-size: 13px;
  line-height: 1.5;
}

.lgn-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.lgn-form > [data-tie-live] {
  position: absolute;
}

.lgn-field {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.lgn-field label,
.lgn-label-row label {
  display: block;
  margin-bottom: 5px;
  color: #3d435e;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.lgn-label-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.lgn-forgot {
  padding: 0 0 5px;
  border: 0;
  background: transparent;
  color: #5b65d6;
  font: inherit;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
}

.lgn-forgot:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.lgn-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.lgn-input-wrap > svg {
  position: absolute;
  left: 13px;
  width: 18px;
  height: 18px;
  fill: none;
  stroke: #989eb5;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  pointer-events: none;
}

.lgn-input-wrap input {
  width: 100%;
  height: 46px;
  padding: 0 46px 0 39px;
  border: 1px solid #d8dcea;
  border-radius: 12px;
  background: #fff;
  color: #161b34;
  font: inherit;
  font-size: 13px;
  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.lgn-input-wrap input::placeholder {
  color: #a5aabc;
}

.lgn-input-wrap input:focus-visible {
  outline: none;
  border-color: #2e3cff;
  box-shadow: 0 0 0 4px rgba(46, 60, 255, 0.12);
}

.lgn-input-wrap input[aria-invalid='true'] {
  border-color: #cf4a48;
}

.lgn-reveal {
  position: absolute;
  right: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #7f859c;
  cursor: pointer;
}

.lgn-reveal:hover {
  background: #eef0f8;
  color: #2a3152;
}

.lgn-reveal svg {
  width: 17px;
  height: 17px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.lgn-error {
  margin: 4px 0 0;
  color: #ba3837;
  font-size: 10px;
  line-height: 1.35;
}

.lgn-error:empty {
  display: none;
}

.lgn-notice {
  margin: 0;
  padding: 8px 10px;
  border: 1px solid #cfd4f4;
  border-radius: 9px;
  background: #eef0ff;
  color: #3c46b7;
  font-size: 10px;
  line-height: 1.4;
}

.lgn-field .lgn-notice {
  margin-top: 12px;
}

.lgn-remember-frame {
  display: flex;
  flex-direction: column;
}

.lgn-remember {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  color: #5e647b;
  font-size: 10.5px;
  font-weight: 500;
  cursor: pointer;
  user-select: none;
}

.lgn-remember input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.lgn-check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 17px;
  height: 17px;
  border: 1.5px solid #b6bcce;
  border-radius: 5px;
  background: #fff;
  transition:
    background 130ms ease,
    border-color 130ms ease;
}

.lgn-check svg {
  width: 11px;
  height: 11px;
  fill: none;
  stroke: #fff;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0;
}

.lgn-remember input:checked + .lgn-check {
  border-color: #161b34;
  background: #161b34;
}

.lgn-remember input:checked + .lgn-check svg {
  opacity: 1;
}

.lgn-remember input:focus-visible + .lgn-check {
  outline: 2px solid #2e3cff;
  outline-offset: 2px;
}

.lgn-submit {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 47px;
  padding: 0 14px 0 18px;
  border: 0;
  border-radius: 12px;
  background: #161b34;
  color: #f6f2ea;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition:
    background 160ms ease,
    transform 160ms ease,
    box-shadow 160ms ease;
}

.lgn-submit:hover {
  background: #232b55;
  transform: translateY(-1px);
  box-shadow: 0 8px 18px rgba(22, 27, 52, 0.2);
}

.lgn-submit:focus-visible,
.lgn-passkey:focus-visible,
.lgn-signout:focus-visible,
.lgn-reveal:focus-visible,
.lgn-forgot:focus-visible {
  outline: 2px solid #2e3cff;
  outline-offset: 3px;
}

.lgn-submit svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 160ms ease;
}

.lgn-submit:hover svg {
  transform: translateX(3px);
}

.lgn-divider {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #9da2b5;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.lgn-divider::before,
.lgn-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #dfe2ee;
}

.lgn-passkey {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  min-height: 43px;
  border: 1px solid #d8dcea;
  border-radius: 12px;
  background: #fff;
  color: #2a3152;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition:
    border-color 150ms ease,
    background 150ms ease;
}

.lgn-passkey:hover {
  border-color: #b8bfdb;
  background: #fbfbff;
}

.lgn-passkey svg {
  width: 19px;
  height: 19px;
  fill: none;
  stroke: #5b65d6;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.lgn-panel-foot {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 14px;
  color: #9ea3b4;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.lgn-success {
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  padding: 22px 0 8px;
  animation: lgn-rise 240ms ease both;
}

.lgn-success:focus-visible {
  outline: 2px solid var(--example-focus, #2e3cff);
  outline-offset: 6px;
  border-radius: 12px;
}

.lgn-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  margin-bottom: 15px;
  border-radius: 16px;
  background: linear-gradient(140deg, #ffbd93, #ff7aa5 55%, #5d63ff);
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.02em;
  box-shadow: 0 8px 20px rgba(93, 99, 255, 0.24);
}

.lgn-success .lgn-eyebrow {
  color: #5b65d6;
}

.lgn-success h3 {
  margin: 0 0 8px;
  font-size: clamp(1.9rem, 3.8vw, 2.45rem);
  font-weight: 700;
  letter-spacing: -0.055em;
  line-height: 1;
  overflow-wrap: anywhere;
}

.lgn-success > p {
  margin: 0 0 16px;
  color: #72788f;
  font-size: 13px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.lgn-success > p strong {
  color: #2a3152;
  font-weight: 600;
}

.lgn-session {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  margin-bottom: 10px;
  border: 1px solid #dfe2ee;
  border-radius: 12px;
  overflow: hidden;
  background: #dfe2ee;
}

.lgn-session > div {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px 11px;
  background: #fff;
}

.lgn-session span {
  color: #8c91a6;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.lgn-session strong {
  font-size: 10.5px;
  font-weight: 600;
  line-height: 1.3;
}

.lgn-success-art {
  margin: 2px 0 12px;
}

.lgn-success-art svg {
  display: block;
  width: 100%;
  max-width: 210px;
  height: auto;
}

.lgn-signout {
  align-self: flex-start;
  min-height: 38px;
  padding: 0 15px;
  border: 1px solid #161b34;
  border-radius: 999px;
  background: transparent;
  color: #161b34;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.lgn-signout:hover {
  background: #161b34;
  color: #f6f2ea;
}

@keyframes lgn-drift {
  to {
    transform: rotate(360deg);
  }
}

@keyframes lgn-rise {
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
  .lgn-stage {
    grid-template-columns: 1fr;
  }

  .lgn-brand {
    min-height: 300px;
    padding: 24px 26px 20px;
  }

  .lgn-art svg {
    width: 78%;
    max-width: 420px;
    transform: translate(-50%, -55%);
  }

  .lgn-brand-copy {
    padding-top: 116px;
  }

  .lgn-panel {
    padding: 24px 28px 18px;
  }

  .lgn-form-wrap,
  .lgn-success {
    padding-top: 22px;
    padding-bottom: 16px;
  }
}

@media (max-width: 560px) {
  .lgn-stage {
    border-radius: 20px;
  }

  .lgn-brand {
    min-height: 250px;
    padding: 20px 18px 17px;
  }

  .lgn-status {
    font-size: 10px;
    letter-spacing: 0.08em;
  }

  .lgn-art svg {
    width: 90%;
    max-width: 320px;
    top: 56%;
  }

  .lgn-brand-copy {
    padding-top: 108px;
  }

  .lgn-headline {
    font-size: clamp(2rem, 11vw, 2.7rem);
    margin-bottom: 8px;
  }

  .lgn-brand-copy p {
    margin-bottom: 12px;
    font-size: 13px;
  }

  .lgn-brand-foot {
    font-size: 10px;
    letter-spacing: 0.1em;
  }

  .lgn-panel {
    padding: 20px 17px 15px;
  }

  .lgn-form-wrap,
  .lgn-success {
    padding-top: 18px;
  }

  .lgn-session {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lgn-stage.lgn-stage * {
    transition: none;
    animation: none;
  }
}
`;export{e as default};