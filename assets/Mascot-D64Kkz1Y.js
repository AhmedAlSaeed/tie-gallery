var e=`.gp-mascot {
  background: #e4f7da;
  color: #17202b;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  padding: clamp(14px, 4%, 42px);
  gap: 24px;
  border-radius: 22px;
  align-items: start;
  --primary: #235435;
  --background: white;
  --foreground: #17202b;
  --border: #bac0ca;
  --input: #87909e;
  --primary-foreground: white;
  --muted-foreground: #475569;
  & header {
    display: grid;
    gap: 14px;
    overflow-wrap: anywhere;
  }
  & h2 {
    font: 900 clamp(2rem, 5vw, 4rem)/1 system-ui;
    letter-spacing: -0.05em;
    color: #235435;
    margin: 0;
  }
  & form {
    background: white;
    padding: 18px;
    border-radius: 16px;
    min-width: 0;
    display: grid;
    gap: 16px;
  }
  & fieldset,
  [data-tie-row] {
    min-width: 0;
    flex-wrap: wrap;
  }
  & header button {
    background: #235435;
    color: white;
    border-radius: 10px;
    padding: 10px;
    margin: 2px;
  }
  & output {
    font-weight: 700;
    font-size: 1.15rem;
  }
  & :focus-visible {
    outline: 3px solid #235435;
    outline-offset: 3px;
  }
  & header div {
    border-radius: 55% 45% 35% 35%;
    text-align: center;
    line-height: 170px;
    width: 180px;
    margin: auto;
    border: 4px solid;
  }
}

.gp-mascot {
  & header {
    text-align: center;
  }
  & header div {
    position: relative;
    box-shadow:
      inset 0 -16px #15251622,
      0 12px 0 #23543520;
    margin-block: 28px 14px;
  }
  & header div:before,
  & header div:after {
    content: '';
    position: absolute;
    top: -24px;
    left: 50%;
    width: 40px;
    height: 24px;
    background: #4c974a;
    border: 3px solid #235435;
    border-radius: 100% 0;
    transform: rotate(-12deg);
  }
  & header div:after {
    transform: scaleX(-1) rotate(-12deg);
    left: calc(50% - 40px);
  }
  & header nav {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px;
  }
  & header output {
    font-size: 1.7rem;
  }
}
`;export{e as default};