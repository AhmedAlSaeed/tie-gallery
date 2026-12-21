var e=`.jnf-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.12fr 0.88fr;
  overflow: hidden;
  border-radius: 20px;
  background: #fbf8f1;
  color: #171717;
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  box-shadow: 0 24px 60px rgba(20, 20, 20, 0.16);
  box-sizing: border-box;
}

.jnf-stage *,
.jnf-stage *::before,
.jnf-stage *::after {
  box-sizing: border-box;
}

.jnf-poster {
  container-type: inline-size;
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 28px 34px 22px;
  background-color: #f0e9d8;
  background-image:
    radial-gradient(rgba(20, 20, 20, 0.13) 0.6px, transparent 0.7px),
    linear-gradient(115deg, rgba(255, 255, 255, 0.28), transparent 40%);
  background-size:
    4px 4px,
    100% 100%;
  overflow: hidden;
  isolation: isolate;
}

.jnf-poster::after {
  content: '';
  position: absolute;
  inset: 12px;
  border: 1px solid rgba(20, 20, 20, 0.28);
  pointer-events: none;
}

.jnf-poster-top {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 10px;
  border-bottom: 2px solid #141414;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.jnf-wordmark {
  position: relative;
  z-index: 3;
  display: flex;
  align-items: flex-start;
  margin: 14px 0 0 -0.04em;
  color: #141414;
  font-size: 23cqi;
  font-weight: 900;
  letter-spacing: -0.085em;
  line-height: 0.76;
  text-transform: uppercase;
  font-stretch: condensed;
}

.jnf-year {
  margin-left: 0.02em;
  color: #e94f2e;
  font-size: 0.98em;
  letter-spacing: -0.1em;
}

.jnf-ribbon {
  position: relative;
  z-index: 2;
  flex: 1;
  display: flex;
  align-items: center;
  min-height: 170px;
  margin: -1.4rem -1.7rem 0 -1.9rem;
  filter: drop-shadow(0 8px 0 rgba(20, 20, 20, 0.08));
}

.jnf-ribbon svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.jnf-poster-meta {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr 1fr 1.1fr;
  gap: 14px;
  padding-top: 12px;
  border-top: 2px solid #141414;
}

.jnf-poster-meta span {
  display: block;
  margin-bottom: 5px;
  color: #e94f2e;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.jnf-poster-meta p {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.25;
}

.jnf-meta-note p {
  color: #141414;
  font-weight: 500;
}

.jnf-poster-rule {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
  padding-top: 8px;
  border-top: 1px solid rgba(20, 20, 20, 0.35);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(20, 20, 20, 0.7);
}

.jnf-register {
  display: flex;
  flex-direction: column;
  padding: 30px 36px 24px;
  background: radial-gradient(circle at 100% 0%, rgba(233, 79, 46, 0.09), transparent 38%), #fbf8f1;
}

.jnf-register-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 14px;
  border-bottom: 1px solid #ddd5c6;
  color: #6f695d;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

.jnf-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #141414;
}

.jnf-status::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #0d706b;
}

.jnf-intro {
  padding: 20px 0 16px;
}

.jnf-intro h3 {
  margin: 0 0 6px;
  font-size: 25px;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1.1;
}

.jnf-intro p {
  margin: 0;
  max-width: 34ch;
  color: #6d6558;
  font-size: 13px;
  line-height: 1.5;
}

.jnf-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: auto;
}

.jnf-form > [data-tie-live] {
  position: absolute;
}

.jnf-fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.jnf-fieldset legend,
.jnf-field label {
  display: block;
  margin-bottom: 6px;
  color: #4f493f;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.jnf-passes {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.jnf-pass {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding: 10px 10px 9px;
  border: 1px solid #d9d0c0;
  border-radius: 10px;
  background: #fffdf8;
  cursor: pointer;
  transition:
    background 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    transform 160ms ease;
}

.jnf-pass:hover {
  border-color: #171717;
  transform: translateY(-1px);
}

.jnf-pass input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.jnf-pass:has(input:focus-visible) {
  outline: 2px solid #e94f2e;
  outline-offset: 2px;
}

.jnf-pass.is-active {
  border-color: #171717;
  background: #171717;
  color: #fbf8f1;
}

.jnf-pass-top {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.jnf-price {
  font-size: 10px;
  font-weight: 600;
  opacity: 0.72;
}

.jnf-pass-sub {
  font-size: 10px;
  line-height: 1.25;
  color: #6f6759;
}

.jnf-pass.is-active .jnf-pass-sub,
.jnf-pass.is-active .jnf-price {
  color: #cfc5b3;
  opacity: 1;
}

.jnf-field {
  display: flex;
  flex-direction: column;
}

.jnf-field input {
  width: 100%;
  height: 42px;
  padding: 0 13px;
  border: 1px solid #d9d0c0;
  border-radius: 10px;
  background: #fffdf8;
  color: #171717;
  font: inherit;
  font-size: 14px;
  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.jnf-field input::placeholder {
  color: #aaa292;
}

.jnf-field input:focus-visible {
  outline: none;
  border-color: #171717;
  box-shadow: 0 0 0 3px rgba(233, 79, 46, 0.18);
}

.jnf-field input[aria-invalid='true'] {
  border-color: #c63c22;
}

.jnf-error {
  margin: 5px 0 0;
  color: #b5361d;
  font-size: 13px;
  line-height: 1.35;
}

.jnf-error:empty {
  display: none;
}

.jnf-submit {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 50px;
  margin-top: 2px;
  padding: 0 18px 0 20px;
  border: 0;
  border-radius: 999px;
  background: #171717;
  color: #fbf8f1;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.01em;
  cursor: pointer;
  transition:
    background 160ms ease,
    transform 160ms ease;
}

.jnf-submit:hover {
  background: #e94f2e;
  transform: translateY(-1px);
}

.jnf-submit:focus-visible,
.jnf-again:focus-visible {
  outline: 2px solid #e94f2e;
  outline-offset: 3px;
}

.jnf-submit:disabled {
  opacity: 0.55;
  cursor: progress;
}

.jnf-submit svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 180ms ease;
}

.jnf-submit:hover svg {
  transform: translateX(3px);
}

.jnf-fineprint {
  margin: 0;
  text-align: center;
  color: #8c8476;
  font-size: 10px;
  line-height: 1.4;
}

.jnf-register-foot {
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 18px;
  color: #aaa292;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.jnf-ticket {
  display: flex;
  flex-direction: column;
  flex: 1;
  margin-top: 20px;
  padding: 20px;
  border: 1px solid #171717;
  border-radius: 14px;
  background: #fffdf8;
  box-shadow: 6px 6px 0 #e94f2e;
  animation: jnf-rise 260ms ease both;
}

.jnf-ticket-head {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 12px;
  border-bottom: 1px dashed #b8af9f;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.jnf-ticket-head span:last-child {
  color: #0d706b;
}

.jnf-ticket-kicker {
  margin: 20px 0 4px;
  color: #6f6759;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.jnf-ticket-name {
  margin: 0 0 18px;
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.05em;
  line-height: 0.98;
}

.jnf-ticket-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  padding: 14px 0;
  border-top: 1px solid #e0d8c8;
  border-bottom: 1px solid #e0d8c8;
}

.jnf-ticket-grid span,
.jnf-ticket-code span {
  display: block;
  margin-bottom: 4px;
  color: #8c8476;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.jnf-ticket-grid strong {
  display: block;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.25;
}

.jnf-ticket-code {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
}

.jnf-ticket-code strong {
  font-size: 15px;
  letter-spacing: 0.08em;
  font-variant-numeric: tabular-nums;
}

.jnf-barcode {
  flex: 0 0 92px;
  height: 32px;
  background: repeating-linear-gradient(
    90deg,
    #171717 0 2px,
    transparent 2px 4px,
    #171717 4px 5px,
    transparent 5px 8px,
    #171717 8px 11px,
    transparent 11px 13px
  );
}

.jnf-ticket-mail {
  margin: 0 0 16px;
  color: #6f695d;
  font-size: 13px;
  line-height: 1.4;
  word-break: break-word;
}

.jnf-again {
  align-self: flex-start;
  min-height: 40px;
  padding: 0 16px;
  border: 1px solid #171717;
  border-radius: 999px;
  background: transparent;
  color: #171717;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition:
    background 160ms ease,
    color 160ms ease;
}

.jnf-again:hover {
  background: #171717;
  color: #fbf8f1;
}

@keyframes jnf-rise {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 900px) {
  .jnf-stage {
    grid-template-columns: 1fr;
  }

  .jnf-poster {
    min-height: 420px;
  }

  .jnf-ribbon {
    min-height: 130px;
  }
}

@media (max-width: 600px) {
  .jnf-poster {
    min-height: 0;
    padding: 22px 20px 18px;
  }

  .jnf-poster::after {
    inset: 8px;
  }

  .jnf-poster-top {
    font-size: 10px;
    letter-spacing: 0.09em;
  }

  .jnf-poster-meta {
    grid-template-columns: 1fr 1fr;
  }

  .jnf-meta-note {
    display: none;
  }

  .jnf-ribbon {
    margin: -0.8rem -1.1rem 0 -1.2rem;
    min-height: 100px;
  }

  .jnf-register {
    padding: 24px 20px 18px;
  }

  .jnf-passes {
    grid-template-columns: 1fr;
  }

  .jnf-pass {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 10px 12px;
  }

  .jnf-ticket-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .jnf-ticket {
    box-shadow: 4px 4px 0 #e94f2e;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jnf-stage.jnf-stage * {
    transition: none;
    animation: none;
  }
}

.jnf-roles {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 14px;
}

.jnf-role {
  min-height: 30px;
  padding: 0 12px;
  border: 1.5px solid currentColor;
  border-radius: 3px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

.jnf-role.is-on {
  background: currentColor;
}

.jnf-role.is-on > * {
  color: Canvas;
}

.jnf-role:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

.jnf-locked,
.jnf-served {
  margin: 0;
  font-size: 12px;
}
`;export{e as default};