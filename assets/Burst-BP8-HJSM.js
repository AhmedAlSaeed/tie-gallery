var e=`.gp-burst {
  background: #ffe0a1;
  color: #17202b;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  padding: clamp(14px, 4%, 42px);
  gap: 24px;
  border-radius: 22px;
  align-items: start;
  --primary: #6820b0;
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
    color: #6820b0;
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
    background: #6820b0;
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
    outline: 3px solid #6820b0;
    outline-offset: 3px;
  }
  & [role='radio'] {
    border: 4px solid #6820b0;
  }
  & header {
    background: #fff78a;
    padding: 20px;
    border-radius: 36px;
    box-shadow: 5px 6px #6820b0;
  }
}
`;export{e as default};