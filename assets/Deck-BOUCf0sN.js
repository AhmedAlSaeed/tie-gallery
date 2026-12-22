var e=`.gp-deck {
  background: #fce3f5;
  color: #17202b;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  padding: clamp(14px, 4%, 42px);
  gap: 24px;
  border-radius: 22px;
  align-items: start;
  --primary: #842267;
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
    color: #842267;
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
  [data-tie-key] {
    min-width: 0;
    flex-wrap: wrap;
  }
  & header button {
    background: #842267;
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
    outline: 3px solid #842267;
    outline-offset: 3px;
  }
  & header {
    background: white;
    border: 2px solid;
    border-radius: 12px;
    box-shadow:
      4px 4px #dc86b8,
      8px 8px #842267;
    padding: 20px;
    margin: 0 9px 9px 0;
  }
  & [data-tie-row] {
    border-top: 6px solid #842267;
  }
}
`;export{e as default};