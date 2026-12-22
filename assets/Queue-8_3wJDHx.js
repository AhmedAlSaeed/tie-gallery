var e=`.gp-queue {
  background: #dfe4ff;
  color: #17202b;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  padding: clamp(14px, 4%, 42px);
  gap: 24px;
  border-radius: 22px;
  align-items: start;
  --primary: #33327e;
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
    font: 900 clamp(2rem, 5vw, 4rem)/1 serif;
    letter-spacing: -0.05em;
    color: #33327e;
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
    background: #33327e;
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
    outline: 3px solid #33327e;
    outline-offset: 3px;
  }
  & output {
    display: grid;
    gap: 10px;
    padding: 16px;
    background: #20204c;
    color: white;
    border-radius: 12px;
  }
  & progress {
    accent-color: #a9ff84;
    width: 100%;
  }
  & [data-tie-row] {
    border-left: 3px solid #6567b3;
    padding: 6px;
  }
}
`;export{e as default};