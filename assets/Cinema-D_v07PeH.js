var e=`.gp-cinema {
  background: #fce6dc;
  color: #17202b;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  padding: clamp(14px, 4%, 42px);
  gap: 24px;
  border-radius: 22px;
  align-items: start;
  --primary: #862344;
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
    color: #862344;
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
    background: #862344;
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
    outline: 3px solid #862344;
    outline-offset: 3px;
  }
  & [role='group'] {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
  }
  & [aria-pressed='true'] {
    background: #862344;
    color: white;
  }
  & header {
    background: #421528;
    color: #fff1d8;
    padding: 22px;
    border-radius: 12px;
    border-block: 7px dotted #fce6dc;
  }
  & h2 {
    color: #ffd482;
    font-family: Georgia, serif;
  }
  & strong {
    border-top: 2px solid;
    border-radius: 50%;
    padding-top: 12px;
    text-align: center;
  }
  & header button {
    background: #ffe098;
    color: #421528;
  }
}
.gp-cinema button[aria-pressed]:disabled {
  text-decoration: line-through;
  background: #e5dedc;
  color: #685452;
  cursor: not-allowed;
}

.gp-cinema {
  & header ul {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  & header li {
    border: 1px dashed #ffd482;
    padding: 6px 10px;
    border-radius: 6px;
    font: 700 1rem monospace;
  }
  & [role='group'] button {
    min-width: 0;
    padding: 6px 2px;
    min-height: 42px;
    border-radius: 12px 12px 4px 4px;
    border-bottom-width: 4px;
  }
  & header button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  & header button:focus-visible {
    outline-color: white;
  }
}
`;export{e as default};