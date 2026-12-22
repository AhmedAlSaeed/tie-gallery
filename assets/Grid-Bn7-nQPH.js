var e=`.grid-stage {
  width: 100%;
  max-width: 1100px;
  min-height: 540px;
  margin: 0 auto;
  padding: 26px 28px 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-radius: 20px;
  border: 1px solid #d9d1be;
  background-color: #f7f3e8;
  background-image:
    linear-gradient(rgba(46, 58, 48, 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(46, 58, 48, 0.045) 1px, transparent 1px);
  background-size: 24px 24px;
  color: #1b231d;
  font-family: 'Avenir Next', 'Segoe UI', Helvetica, Arial, sans-serif;
  box-shadow: 0 22px 55px rgba(42, 46, 35, 0.16);
  box-sizing: border-box;
}

.grid-stage *,
.grid-stage *::before,
.grid-stage *::after {
  box-sizing: border-box;
}

.grid-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.grid-head-copy {
  min-width: min(100%, 460px);
  flex: 1;
}

.grid-eyebrow {
  display: block;
  color: #9a4526;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.grid-head h2 {
  margin: 6px 0 6px;
  color: #142018;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(30px, 3.5vw, 42px);
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 0.98;
}

.grid-lede {
  margin: 0;
  max-width: 560px;
  color: #4d594f;
  font-size: 13px;
  line-height: 1.55;
}

.grid-hash-note {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  padding: 5px 10px;
  border: 1px solid #cfc5ae;
  border-radius: 999px;
  background: rgba(255, 253, 247, 0.82);
  color: #5d6659;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.grid-hash-note code {
  color: #1d4e63;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
}

.grid-hash-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #2a8a63;
  box-shadow: 0 0 0 3px rgba(42, 138, 99, 0.16);
}

.grid-stats {
  display: flex;
  margin: 0;
  border: 1px solid #d3c9b4;
  border-radius: 14px;
  background: rgba(255, 253, 247, 0.86);
  overflow: hidden;
}

.grid-stats > div {
  min-width: 78px;
  padding: 10px 14px 9px;
  border-left: 1px solid #e1d8c4;
}

.grid-stats > div:first-child {
  border-left: 0;
}

.grid-stats dt {
  color: #778071;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.grid-stats dd {
  margin: 2px 0 0;
  color: #142018;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 22px;
  font-weight: 700;
  line-height: 1;
}

.grid-filters {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 12px;
  padding: 14px 16px 12px;
  border: 1px solid #d9cfb9;
  border-radius: 16px;
  background: rgba(255, 253, 247, 0.9);
  box-shadow: 0 6px 18px rgba(52, 57, 43, 0.06);
}

.grid-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.grid-field--search {
  grid-column: span 4;
}

.grid-field--status {
  grid-column: span 2;
}

.grid-field--date {
  grid-column: span 3;
}

.grid-field--score {
  grid-column: span 2;
}

.grid-field--sort {
  grid-column: span 4;
}

.grid-field--direction {
  grid-column: span 2;
}

.grid-field--size {
  grid-column: span 2;
}

.grid-field > label,
.grid-tags > label {
  padding: 0;
  color: #596358;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.grid-field input,
.grid-field select,
.grid-search,
.grid-tags {
  font: inherit;
}

.grid-field input,
.grid-field select {
  width: 100%;
  height: 34px;
  padding: 0 9px;
  border: 1px solid #cdc3ad;
  border-radius: 8px;
  background: #fffefa;
  color: #1b231d;
  font-size: 12px;
  outline: none;
}

.grid-field select {
  cursor: pointer;
  padding-right: 4px;
}

.grid-field input:focus-visible,
.grid-field select:focus-visible,
.grid-search:focus-within,
.grid-tag-chip:focus-within,
.grid-reset:focus-visible,
.grid-pager button:focus-visible {
  border-color: #2f6b4f;
  box-shadow: 0 0 0 3px rgba(47, 107, 79, 0.15);
}

.grid-search {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 34px;
  padding: 0 9px;
  border: 1px solid #cdc3ad;
  border-radius: 8px;
  background: #fffefa;
}

.grid-search svg {
  width: 14px;
  height: 14px;
  flex: none;
  fill: none;
  stroke: #7a8478;
  stroke-width: 1.6;
  stroke-linecap: round;
}

.grid-search input {
  height: 100%;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}

.grid-search input:focus-visible {
  box-shadow: none;
}

.grid-error:empty {
  display: none;
}

.grid-error {
  color: #9a4526;
  font-size: 10px;
}

.grid-pair {
  display: flex;
  align-items: center;
  gap: 5px;
}

.grid-pair > span {
  flex: none;
  color: #8a9286;
  font-size: 11px;
}

.grid-tags {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 12px;
  margin: 0;
  padding: 10px 0 0;
  border: 0;
  border-top: 1px dashed #ded5c1;
}

.grid-tags > label {
  float: left;
  margin-right: 2px;
}

.grid-tags > label span {
  color: #959d92;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: none;
}

.grid-tag-list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.grid-tag-chip {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 5px 11px;
  border: 1px solid #cfc5af;
  border-radius: 999px;
  background: #fbf8ef;
  color: #4f594e;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  user-select: none;
  transition:
    background 140ms ease,
    border-color 140ms ease,
    color 140ms ease;
}

.grid-tag-chip input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.grid-tag-chip.is-on {
  border-color: #2f6b4f;
  background: #2f6b4f;
  color: #f8fff9;
}

.grid-reset {
  grid-column: 1 / -1;
  justify-self: end;
  margin-left: auto;
  padding: 5px 10px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: #9a4526;
  font: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.grid-reset:hover {
  background: rgba(154, 69, 38, 0.09);
}

.grid-table-wrap {
  flex: 1;
  min-height: 0;
  border: 1px solid #d6ccb6;
  border-radius: 16px;
  background: #fffdf7;
  overflow: auto;
  box-shadow: 0 10px 26px rgba(52, 57, 43, 0.08);
}

.grid-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}

.grid-table caption {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

.grid-table th {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 10px 12px;
  border-bottom: 1px solid #d8ceb8;
  background: #f3eee1;
  color: #6a7368;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-align: left;
  text-transform: uppercase;
  white-space: nowrap;
}

.grid-table td {
  padding: 11px 12px;
  border-bottom: 1px solid #ece4d2;
  vertical-align: middle;
}

.grid-table tbody tr {
  transition: background 110ms ease;
}

.grid-table tbody tr:hover {
  background: #fbf6e9;
}

.grid-table tbody tr:last-child td {
  border-bottom: 0;
}

.grid-project {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 190px;
}

.grid-project strong {
  color: #18231b;
  font-size: 12.5px;
  font-weight: 700;
}

.grid-project span {
  color: #7b8377;
  font-size: 10.5px;
  line-height: 1.35;
}

.grid-owner {
  color: #3e4a40;
  white-space: nowrap;
}

.grid-status {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.grid-status::before {
  content: '';
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
}

.grid-status--open {
  background: #e4f2e9;
  color: #1e6d4a;
}

.grid-status--review {
  background: #e8eefb;
  color: #2d58a8;
}

.grid-status--paused {
  background: #fbf0d9;
  color: #96641a;
}

.grid-status--archived {
  background: #ece9e2;
  color: #6c6b64;
}

.grid-row-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.grid-row-tag {
  padding: 3px 6px;
  border: 1px solid #ddd3bd;
  border-radius: 5px;
  background: #faf6ec;
  color: #5e685c;
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.grid-score {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 700;
}

.grid-meter {
  width: 46px;
  height: 5px;
  border-radius: 4px;
  background: #ebe3d1;
  overflow: hidden;
}

.grid-meter i {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #3a7a5a, #c98a2f);
}

.grid-updated {
  color: #5a6458;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10.5px;
  white-space: nowrap;
}

.grid-empty {
  padding: 42px 18px !important;
  color: #70796d;
  font-size: 12px;
  text-align: center;
}

.grid-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  color: #5f695d;
  font-size: 11px;
}

.grid-foot p {
  margin: 0;
}

.grid-foot strong {
  color: #1b231d;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.grid-pager {
  display: flex;
  align-items: center;
  gap: 10px;
}

.grid-pager span {
  min-width: 78px;
  text-align: center;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10.5px;
}

.grid-pager button {
  padding: 6px 11px;
  border: 1px solid #cfc5af;
  border-radius: 8px;
  background: #fffdf7;
  color: #243027;
  font: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.grid-pager button:hover:not(:disabled) {
  border-color: #2f6b4f;
  color: #1e5d41;
}

.grid-pager button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

@media (max-width: 940px) {
  .grid-filters {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .grid-field--search {
    grid-column: span 4;
  }

  .grid-field--status {
    grid-column: span 2;
  }

  .grid-field--date {
    grid-column: span 2;
  }

  .grid-field--score {
    grid-column: span 2;
  }

  .grid-field--sort {
    grid-column: span 4;
  }

  .grid-field--direction {
    grid-column: span 2;
  }

  .grid-field--size {
    grid-column: span 2;
  }
}

@media (max-width: 640px) {
  .grid-stage {
    padding: 20px 16px 18px;
  }

  .grid-filters {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .grid-field--search,
  .grid-field--sort {
    grid-column: span 2;
  }

  .grid-field--status,
  .grid-field--date,
  .grid-field--score,
  .grid-field--direction,
  .grid-field--size {
    grid-column: span 1;
  }

  .grid-stats {
    width: 100%;
  }

  .grid-stats > div {
    flex: 1;
  }
}
.grid-table-wrap {
  overscroll-behavior-inline: contain;
  scrollbar-width: thin;
  scrollbar-color: #827762 #f2ebdc;
}
.grid-table tbody tr:hover {
  background: #f5f3e8;
}
.grid-table .grid-empty {
  font-size: 14px;
  line-height: 1.6;
  color: #49564b;
}
@media (max-width: 480px) {
  .grid-filters {
    grid-template-columns: minmax(0, 1fr);
  }
  .grid-filters > * {
    grid-column: 1/-1;
  }
  .grid-pager {
    width: 100%;
    justify-content: space-between;
  }
  .grid-pager button,
  .grid-reset {
    min-height: 42px;
  }
}
`;export{e as default};