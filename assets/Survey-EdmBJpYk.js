var e=`.srv-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
  overflow: hidden;
  border: 3px solid #161616;
  border-radius: 28px;
  background: #ffd84a;
  color: #161616;
  font-family: 'Arial Rounded MT Bold', 'Nunito', 'Trebuchet MS', sans-serif;
  box-shadow: 9px 9px 0 #161616;
  box-sizing: border-box;
}

.srv-stage *,
.srv-stage *::before,
.srv-stage *::after {
  box-sizing: border-box;
}

.srv-left {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 25px 26px 20px;
  background:
    radial-gradient(circle at 90% 8%, rgba(255, 250, 240, 0.55), transparent 28%),
    radial-gradient(circle at 10% 95%, rgba(255, 107, 107, 0.3), transparent 35%), #ffd84a;
  overflow: hidden;
}

.srv-topline {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.srv-dot {
  width: 10px;
  height: 10px;
  border: 2px solid #161616;
  border-radius: 50%;
  background: #ff6b6b;
}

.srv-chip {
  margin-left: auto;
  padding: 5px 9px;
  border: 2px solid #161616;
  border-radius: 999px;
  background: #fffaf0;
  font-size: 10px;
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.srv-hero {
  position: relative;
  padding-top: 26px;
}

.srv-title {
  max-width: 11ch;
  margin: 0;
  font-size: clamp(2.7rem, 5.7vw, 4.35rem);
  font-weight: 900;
  letter-spacing: -0.065em;
  line-height: 0.9;
}

.srv-highlight {
  display: inline-block;
  padding: 0.01em 0.14em 0.05em;
  border: 2.5px solid #161616;
  border-radius: 0.28em;
  background: #2545ff;
  color: #fffaf0;
  transform: rotate(-1.5deg);
  box-shadow: 3px 3px 0 #161616;
}

.srv-lede {
  max-width: 25ch;
  margin: 18px 0 0;
  font-family: 'Trebuchet MS', 'Segoe UI', sans-serif;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.45;
}

.srv-sticker {
  position: absolute;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 2.5px solid #161616;
  background: #fffaf0;
  color: #161616;
  font-weight: 900;
  box-shadow: 3px 3px 0 #161616;
  animation: srv-wiggle 4s ease-in-out infinite;
}

.srv-sticker--star {
  top: 10px;
  right: 6px;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: #7de2c3;
  font-size: 19px;
  transform: rotate(10deg);
}

.srv-sticker--note {
  right: 4px;
  bottom: 4px;
  padding: 7px 10px;
  border-radius: 8px;
  background: #ff6b6b;
  color: #161616;
  font-size: 10px;
  letter-spacing: 0.04em;
  transform: rotate(-4deg);
  animation-delay: -1.6s;
}

.srv-art {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  min-height: 170px;
  margin: 6px -10px 2px;
}

.srv-art svg {
  display: block;
  width: 100%;
  max-width: 360px;
  height: auto;
}

.srv-left-foot {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding-top: 12px;
  border-top: 2px solid rgba(22, 22, 22, 0.85);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.srv-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 26px 30px 18px;
  border-left: 3px solid #161616;
  background:
    radial-gradient(circle at 100% 0%, rgba(255, 216, 74, 0.28), transparent 26%), #fffdf7;
}

.srv-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
}

.srv-eyebrow {
  display: inline-block;
  margin-bottom: 5px;
  color: #2545ff;
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.srv-card-head h3 {
  margin: 0;
  font-size: 23px;
  font-weight: 900;
  letter-spacing: -0.045em;
  line-height: 1.05;
}

.srv-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 52px;
  height: 30px;
  border: 2px solid #161616;
  border-radius: 999px;
  background: #ffd84a;
  font-family: 'Trebuchet MS', 'Segoe UI', sans-serif;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.05em;
}

.srv-progress {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 5px;
  margin: 13px 0 17px;
}

.srv-progress span {
  height: 6px;
  border: 1.5px solid #161616;
  border-radius: 999px;
  background: #fffdf7;
  transition: background 180ms ease;
}

.srv-progress span.is-on {
  background: #2545ff;
}

.srv-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.srv-question {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.srv-question legend,
.srv-note-label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 9px;
  padding: 0;
  color: #161616;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: -0.01em;
  line-height: 1.25;
}

.srv-num {
  display: inline-flex;
  flex: 0 0 25px;
  align-items: center;
  justify-content: center;
  height: 25px;
  border: 2px solid #161616;
  border-radius: 50%;
  background: #7de2c3;
  font-family: 'Trebuchet MS', 'Segoe UI', sans-serif;
  font-size: 10px;
  font-weight: 900;
}

.srv-optional {
  margin-left: auto;
  color: #8a857a;
  font-family: 'Trebuchet MS', 'Segoe UI', sans-serif;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.srv-fuels {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.srv-fuel {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  padding: 9px 10px;
  border: 2px solid #161616;
  border-radius: 14px;
  background: #fffdf7;
  cursor: pointer;
  transition:
    transform 130ms ease,
    box-shadow 130ms ease,
    background 130ms ease;
}

.srv-fuel input,
.srv-style input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.srv-fuel:has(input:focus-visible),
.srv-style:has(input:focus-visible) {
  outline: 3px solid #2545ff;
  outline-offset: 2px;
}

.srv-fuel:hover {
  transform: translate(-1px, -1px);
  box-shadow: 3px 3px 0 #161616;
}

.srv-fuel.is-active {
  transform: translate(-2px, -2px);
  box-shadow: 4px 4px 0 #161616;
  background: #2545ff;
  color: #fffaf0;
}

.srv-fuel--coral.is-active {
  background: #ff6b6b;
  color: #161616;
}

.srv-fuel--mint.is-active {
  background: #7de2c3;
  color: #161616;
}

.srv-fuel--sky.is-active {
  background: #8fd5ff;
  color: #161616;
}

.srv-fuel--lilac.is-active {
  background: #c8b6ff;
  color: #161616;
}

.srv-icon {
  flex: 0 0 36px;
  width: 36px;
  height: 36px;
  color: #161616;
}

.srv-icon--small {
  flex-basis: 26px;
  width: 26px;
  height: 26px;
}

.srv-fuel-copy,
.srv-style span:last-child {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.srv-fuel strong,
.srv-style strong {
  font-size: 13px;
  font-weight: 800;
  line-height: 1.2;
}

.srv-fuel small,
.srv-style small {
  font-family: 'Trebuchet MS', 'Segoe UI', sans-serif;
  font-size: 10px;
  font-weight: 600;
  line-height: 1.3;
  color: #787268;
}

.srv-fuel.is-active small {
  color: inherit;
  opacity: 0.78;
}

.srv-tick {
  position: absolute;
  top: 7px;
  right: 7px;
  width: 13px;
  height: 13px;
  border: 1.5px solid #161616;
  border-radius: 50%;
  background: #fffdf7;
}

.srv-fuel.is-active .srv-tick {
  background: #161616;
  box-shadow: inset 0 0 0 3px #fffdf7;
}

.srv-styles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.srv-style {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 9px 10px;
  border: 2px solid #161616;
  border-radius: 14px;
  background: #fffdf7;
  cursor: pointer;
  transition:
    transform 130ms ease,
    box-shadow 130ms ease,
    background 130ms ease;
}

.srv-style:hover {
  transform: translate(-1px, -1px);
  box-shadow: 3px 3px 0 #161616;
}

.srv-style.is-active {
  transform: translate(-2px, -2px);
  box-shadow: 4px 4px 0 #161616;
}

.srv-style--cobalt.is-active {
  background: #2545ff;
  color: #fffaf0;
}

.srv-style--yellow.is-active {
  background: #ffd84a;
  color: #161616;
}

.srv-style--pink.is-active {
  background: #ffb3d1;
  color: #161616;
}

.srv-style.is-active small {
  color: inherit;
  opacity: 0.76;
}

.srv-question textarea {
  width: 100%;
  min-height: 62px;
  padding: 10px 12px;
  border: 2px solid #161616;
  border-radius: 13px;
  background: #fffdf7;
  color: #161616;
  font-family: 'Trebuchet MS', 'Segoe UI', sans-serif;
  font-size: 13px;
  line-height: 1.45;
  resize: vertical;
  transition: box-shadow 140ms ease;
}

.srv-question textarea::placeholder {
  color: #9a9487;
}

.srv-question textarea:focus-visible {
  outline: none;
  box-shadow: 4px 4px 0 #161616;
}

.srv-error {
  margin: 7px 0 0;
  padding: 6px 9px;
  border: 2px solid #161616;
  border-radius: 8px;
  background: #ffb3d1;
  color: #161616;
  font-family: 'Trebuchet MS', 'Segoe UI', sans-serif;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.35;
}

.srv-submit {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 48px;
  padding: 0 14px 0 18px;
  border: 2.5px solid #161616;
  border-radius: 15px;
  background: #2545ff;
  color: #fffaf0;
  font: inherit;
  font-size: 13px;
  font-weight: 900;
  letter-spacing: 0.01em;
  cursor: pointer;
  box-shadow: 4px 4px 0 #161616;
  transition:
    transform 130ms ease,
    box-shadow 130ms ease,
    background 130ms ease;
}

.srv-submit:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 #161616;
  background: #1c36dd;
}

.srv-submit:active {
  transform: translate(1px, 1px);
  box-shadow: 2px 2px 0 #161616;
}

.srv-submit:focus-visible,
.srv-again:focus-visible {
  outline: 3px solid #161616;
  outline-offset: 3px;
}

.srv-submit-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #ffd84a;
  color: #161616;
  font-size: 15px;
  line-height: 1;
}

.srv-fineprint {
  margin: -6px 0 0;
  text-align: center;
  color: #918b7f;
  font-family: 'Trebuchet MS', 'Segoe UI', sans-serif;
  font-size: 10px;
  font-weight: 600;
}

.srv-card-foot {
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 14px;
  color: #a39c8f;
  font-family: 'Trebuchet MS', 'Segoe UI', sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.srv-result {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-top: 16px;
  padding: 22px 21px;
  border: 2.5px solid #161616;
  border-radius: 20px;
  background: #ffd84a;
  box-shadow: 5px 5px 0 #161616;
  overflow: hidden;
  animation: srv-pop 240ms ease both;
}

.srv-result:focus-visible {
  outline: 3px solid var(--example-focus, #2545ff);
  outline-offset: 7px;
}

.srv-result h3 {
  position: relative;
  z-index: 1;
  margin: 0 0 10px;
  font-size: clamp(1.9rem, 4.4vw, 2.8rem);
  font-weight: 900;
  letter-spacing: -0.06em;
  line-height: 0.94;
}

.srv-result-blurb {
  position: relative;
  z-index: 1;
  max-width: 40ch;
  margin: 0 0 14px;
  font-family: 'Trebuchet MS', 'Segoe UI', sans-serif;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.55;
}

.srv-result-tags {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 14px;
}

.srv-result-tags span {
  padding: 6px 10px;
  border: 2px solid #161616;
  border-radius: 999px;
  background: #fffaf0;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.03em;
}

.srv-result-note {
  position: relative;
  z-index: 1;
  margin-bottom: 12px;
  padding: 10px 12px;
  border: 2px solid #161616;
  border-radius: 12px;
  background: rgba(255, 250, 240, 0.65);
}

.srv-result-note span {
  display: block;
  margin-bottom: 3px;
  color: #534d40;
  font-family: 'Trebuchet MS', 'Segoe UI', sans-serif;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.srv-result-note p {
  margin: 0;
  font-family: 'Trebuchet MS', 'Segoe UI', sans-serif;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.45;
  overflow-wrap: anywhere;
}

.srv-result-art {
  position: absolute;
  right: -8px;
  top: 8px;
  width: 150px;
  opacity: 0.9;
  pointer-events: none;
}

.srv-result-art svg {
  display: block;
  width: 100%;
  height: auto;
}

.srv-again {
  position: relative;
  z-index: 1;
  align-self: flex-start;
  min-height: 40px;
  margin-top: auto;
  padding: 0 15px;
  border: 2px solid #161616;
  border-radius: 999px;
  background: #fffaf0;
  color: #161616;
  font: inherit;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 3px 3px 0 #161616;
  transition:
    transform 130ms ease,
    box-shadow 130ms ease;
}

.srv-again:hover {
  transform: translate(-1px, -1px);
  box-shadow: 4px 4px 0 #161616;
}

.srv-confetti {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.srv-confetti span {
  position: absolute;
  display: block;
  width: 11px;
  height: 11px;
  border: 1.5px solid #161616;
  border-radius: 2px;
  background: #ff6b6b;
}

.srv-confetti span:nth-child(1) {
  top: 15%;
  right: 12%;
  transform: rotate(18deg);
}

.srv-confetti span:nth-child(2) {
  top: 29%;
  right: 26%;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #2545ff;
}

.srv-confetti span:nth-child(3) {
  top: 52%;
  right: 8%;
  background: #7de2c3;
  transform: rotate(-22deg);
}

.srv-confetti span:nth-child(4) {
  bottom: 25%;
  right: 19%;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #ffb3d1;
}

.srv-confetti span:nth-child(5) {
  top: 9%;
  right: 40%;
  width: 7px;
  height: 7px;
  background: #2545ff;
  transform: rotate(34deg);
}

.srv-confetti span:nth-child(6) {
  bottom: 11%;
  right: 7%;
  background: #ff6b6b;
  transform: rotate(10deg);
}

@keyframes srv-wiggle {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -4px;
  }
}

@keyframes srv-pop {
  from {
    opacity: 0;
    transform: scale(0.96) rotate(-0.6deg);
  }
  to {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}

@media (max-width: 900px) {
  .srv-stage {
    grid-template-columns: 1fr;
  }

  .srv-left {
    padding: 22px 24px 18px;
  }

  .srv-title {
    max-width: 14ch;
  }

  .srv-art {
    display: none;
  }

  .srv-card {
    border-left: 0;
    border-top: 3px solid #161616;
    padding: 24px 24px 18px;
  }
}

@media (max-width: 600px) {
  .srv-stage {
    border-radius: 20px;
    box-shadow: 5px 5px 0 #161616;
  }

  .srv-left {
    padding: 19px 17px 16px;
  }

  .srv-hero {
    padding-top: 38px;
  }

  .srv-title {
    font-size: clamp(2.4rem, 13vw, 3.4rem);
  }

  .srv-sticker--star {
    width: 38px;
    height: 38px;
    font-size: 16px;
  }

  .srv-card {
    padding: 20px 16px 16px;
  }

  .srv-fuels,
  .srv-styles {
    grid-template-columns: 1fr;
  }

  .srv-style {
    flex-direction: row;
    align-items: center;
    gap: 9px;
  }

  .srv-fuel {
    padding: 9px;
  }

  .srv-result {
    padding: 18px 16px;
    box-shadow: 4px 4px 0 #161616;
  }

  .srv-result-art {
    width: 116px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .srv-stage.srv-stage * {
    transition: none;
    animation: none;
  }
}
`;export{e as default};