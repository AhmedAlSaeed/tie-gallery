var e=`.gp-kite {
  background: #def3ff;
  color: #17202b;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  padding: clamp(14px, 4%, 42px);
  gap: 24px;
  border-radius: 22px;
  align-items: start;
  --primary: #155589;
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
    font: 900 clamp(2rem, 5vw, 4rem)/1 monospace;
    letter-spacing: -0.05em;
    color: #155589;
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
    background: #155589;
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
    outline: 3px solid #155589;
    outline-offset: 3px;
  }
  & svg {
    width: 100%;
    max-height: 270px;
    background:
      radial-gradient(ellipse at 15% 55%, white 0 12%, transparent 13%),
      radial-gradient(ellipse at 78% 26%, white 0 9%, transparent 10%);
  }
}

.gp-kite {
  & header {
    background: linear-gradient(#bce7ff, #f5fcff);
    border-radius: 48% 48% 16px 16px;
    padding: 26px 12px 16px;
    text-align: center;
  }
  & svg {
    filter: drop-shadow(0 6px 4px #15558922);
  }
  & output {
    font-variant-numeric: tabular-nums;
  }
}
`;export{e as default};