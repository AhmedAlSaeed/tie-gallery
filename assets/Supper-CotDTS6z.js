var e=`.gp-supper {
  background: #fff1d8;
  color: #17202b;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  padding: clamp(14px, 4%, 42px);
  gap: 24px;
  border-radius: 22px;
  align-items: start;
  --primary: #90421e;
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
    color: #90421e;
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
    background: #90421e;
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
    outline: 3px solid #90421e;
    outline-offset: 3px;
  }
  & header {
    background: repeating-linear-gradient(transparent 0 31px, #90421e22 31px 32px);
    line-height: 2;
  }
  & h2 {
    font-family: Georgia, serif;
    font-style: italic;
  }
  & header p {
    font-size: 1.3rem;
    line-height: 2rem;
  }
  & [data-tie-row] {
    border-left: 5px solid #90421e;
  }
}

.gp-supper {
  & header li {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
    border-top: 1px solid #90421e55;
    padding-block: 12px;
    line-height: 1.4;
  }
  & header li span {
    grid-column: 1/-1;
  }
  & header li button {
    font-size: 0.85rem;
  }
  & header li button:disabled {
    opacity: 0.5;
    cursor: default;
  }
  & header output {
    padding: 10px;
    border-block: 2px solid var(--primary);
  }
}
`;export{e as default};