var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, createSignal, For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { inject } from '@tiekit/form-solid';
import type { ToolReply } from '@tiekit/form/agent';

import {
  CHECKOUT,
  ASSISTANT_PATCH,
  assistantFill,
  editRules,
  rebind,
  rulesDocument,
  type Rebind,
  type RulesEdit,
} from './agent';

const REBINDS: readonly { readonly edit: RulesEdit; readonly label: string }[] = [
  { edit: 'none', label: 'Rebind as exported' },
  { edit: 'retarget-locked', label: 'Retarget the locked rule' },
  { edit: 'missing-path', label: 'Point a rule at a missing path' },
];

function rebindNote(result: Rebind): string {
  if (!result.ok) return \`\${result.code} [\${result.ids.join(', ')}]: \${result.message}\`;
  return result.roundTrips
    ? 'Bound. The rules export again unchanged.'
    : 'Bound, but the export changed.';
}

export function CheckoutAssistant(): JSX.Element {
  const live = inject(CHECKOUT);
  const [reply, setReply] = createSignal<ToolReply>();
  const [note, setNote] = createSignal('');
  const document = createMemo(() => rulesDocument(live().definition));
  const stillFilled = createMemo(() =>
    reply()
      ?.applied.filter((path): path is keyof typeof ASSISTANT_PATCH =>
        Object.hasOwn(ASSISTANT_PATCH, path),
      )
      .filter((path) => live().fieldState(path).filledBy === 'agent')
      .join(', '),
  );

  return (
    <div class="cko-agent">
      <section class="cko-agent-block" aria-label="Assistant fill">
        <button
          type="button"
          class="cko-agent-btn"
          onClick={() => void assistantFill(live().form).then(setReply)}
        >
          Assistant fill
        </button>
        <Show when={reply()} keyed>
          {(done) => (
            <div class="cko-agent-result" role="status">
              <p>
                Applied: <strong>{done.applied.join(', ') || 'nothing'}</strong>
              </p>
              <p>Still filled by assistant: {stillFilled() || 'nothing'}</p>
              <Show when={done.refused.length > 0}>
                <p>Refused:</p>
                <ul>
                  <For each={done.refused}>
                    {(refusal) => (
                      <li>
                        <code>{refusal.path}</code> <em>{refusal.reason}</em> ({refusal.code}):{' '}
                        {refusal.message}
                      </li>
                    )}
                  </For>
                </ul>
              </Show>
              <Show when={done.issues.length > 0}>
                <p>Missing at fill: {done.issues.map((issue) => issue.path).join(', ')}</p>
              </Show>
            </div>
          )}
        </Show>
      </section>

      <section class="cko-agent-block" aria-label="Portable rules">
        <h4>Rules</h4>
        <pre class="cko-agent-json" aria-label="Rules document">
          {JSON.stringify(document(), null, 2)}
        </pre>
        <div class="cko-agent-row">
          <For each={REBINDS}>
            {(item) => (
              <button
                type="button"
                class="cko-agent-btn"
                onClick={() =>
                  setNote(rebindNote(rebind(live().definition, editRules(document(), item.edit))))
                }
              >
                {item.label}
              </button>
            )}
          </For>
        </div>
        <p class="cko-agent-note" role="status">
          {note()}
        </p>
      </section>
    </div>
  );
}
`;export{e as default};