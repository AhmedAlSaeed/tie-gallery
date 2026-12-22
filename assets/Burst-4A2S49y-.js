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
  [data-tie-row] {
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
  & header {
    background: #fff78a;
    padding: 20px;
    border-radius: 36px;
    box-shadow: 5px 6px #6820b0;
  }
}

.gp-burst {
  & [role='radiogroup'] {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  & [role='radiogroup'] > div {
    position: relative;
    min-height: 76px;
    padding: 12px;
    border-radius: 16px;
    background: #c7f1ff;
    border: 3px solid transparent;
    font-size: 1.45rem;
    font-weight: 900;
  }
  & [role='radiogroup'] > div:nth-child(2) {
    background: #ffb5df;
  }
  & [role='radiogroup'] > div:nth-child(3) {
    background: #c5f899;
  }
  & [role='radiogroup'] > div:nth-child(4) {
    background: #ffcf99;
  }
  & [role='radiogroup'] > div:has(:checked) {
    border-color: var(--primary);
    box-shadow: 0 4px var(--primary);
  }
  & [role='radiogroup'] label {
    font: inherit;
  }
  & [role='radiogroup'] label:after {
    content: '';
    position: absolute;
    inset: 0;
    cursor: pointer;
  }
  & progress {
    width: 100%;
    accent-color: #6820b0;
  }
  & button:disabled {
    opacity: 0.55;
  }
}
`;export{e as default};