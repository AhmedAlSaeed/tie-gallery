var e=`/** @jsxImportSource @solidjs/web */
import { Show } from 'solid-js';
import type { DraftSaveStatus } from '@tiekit/form/drafts';
import type { InferActionResult } from '@tiekit/form';
import type { application } from '../Application';
import { relativeTime } from './logic';

const STATUS_TEXT: Readonly<Record<DraftSaveStatus, string>> = {
  idle: 'Draft on',
  pending: 'Saving…',
  saving: 'Saving…',
  saved: 'Saved',
  error: 'Save failed',
  unavailable: 'Storage off',
};

export function DraftStatusChip(props: { readonly status: DraftSaveStatus }) {
  return (
    <span class={\`app-status app-status-\${props.status}\`} role="status" aria-live="polite">
      <i aria-hidden="true" />
      {STATUS_TEXT[props.status]}
    </span>
  );
}

export function RestoredBanner(props: {
  readonly savedAt: number;
  readonly onDiscard: () => void;
}) {
  return (
    <div class="app-restored" role="status" aria-live="polite">
      <div>
        <strong>Restored your draft from {relativeTime(props.savedAt)}</strong>
        <span>Your passphrase was not kept and needs entering again.</span>
      </div>
      <button type="button" class="app-discard" onClick={props.onDiscard}>
        Discard
      </button>
    </div>
  );
}

export function SubmittedPanel(props: {
  readonly result: InferActionResult<typeof application, 'submit'>;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
}) {
  return (
    <div
      ref={props.ref}
      class="app-submitted"
      role="group"
      aria-labelledby="app-received-kicker app-title"
    >
      <span id="app-received-kicker" class="app-kicker">
        APPLICATION RECEIVED
      </span>
      <h2 id="app-title">Thank you, {props.result.name.split(' ')[0]}.</h2>
      <p>
        Your file is sealed under <strong>{props.result.reference}</strong>. The local draft was
        cleared from this browser.
      </p>
      <Show when={props.result.track}>
        <div class="app-receipt">
          <span>Track</span>
          <strong>{props.result.track}</strong>
        </div>
      </Show>
      <button type="button" class="app-submit app-again" onClick={props.onReset}>
        Start another application
      </button>
    </div>
  );
}
`;export{e as default};