var e=`.gp-blend {
  background: #fcf6b7;
  color: #17202b;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  padding: clamp(14px, 4%, 42px);
  gap: 24px;
  border-radius: 22px;
  align-items: start;
  --primary: #785011;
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
    color: #785011;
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
    background: #785011;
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
    outline: 3px solid #785011;
    outline-offset: 3px;
  }
  & header div {
    width: 130px;
    height: 185px;
    margin: auto;
    clip-path: polygon(0 0, 100% 0, 87% 100%, 13% 100%);
  }
}

.gp-blend {
  & header {
    justify-items: center;
  }
  & header div {
    border-block: 6px solid #785011;
    box-shadow: inset 20px 0 #ffffff36;
  }
  & ul {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    font-size: 0.85rem;
  }
  & li:before {
    content: '';
    display: inline-block;
    width: 0.75em;
    height: 0.75em;
    border-radius: 50%;
    margin-right: 5px;
    background: #ab2358;
  }
  & li:nth-child(2):before {
    background: #ffaf27;
  }
  & li:last-child:before {
    background: #fff3db;
    border: 1px solid #785011;
  }
}
`;export{e as default};