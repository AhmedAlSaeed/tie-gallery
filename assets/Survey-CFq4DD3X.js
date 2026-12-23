var e=`/** @jsxImportSource @solidjs/web */
import { flush, Show } from 'solid-js';
import { createTieForm, focusReceipt, injectForm } from '@tiekit/form-solid';
import type { InferActionResult } from '@tiekit/form';
import { survey } from './Survey/definition';
import { SurveyIntro, SurveyResultPanel } from './Survey/parts';
import { SurveyForm } from './Survey/registry';
import styles from './Survey.css?inline';

export default function Survey() {
  const form = createTieForm(survey);
  const live = injectForm(form);
  const result = (): InferActionResult<typeof survey, 'profile'> | undefined =>
    live.actions.profile.result();

  const answered = (): number => live.value.answered() ?? 0;

  const reset = (): void => {
    form.reset();
    flush();
    live.focus('answers.0.answer');
  };

  return (
    <section data-showcase="survey" class="srv-stage" aria-labelledby="srv-title">
      <style>{styles}</style>
      <SurveyIntro />
      <div class="srv-card">
        <Show
          when={result()}
          keyed
          fallback={
            <>
              <div class="srv-card-head">
                <div>
                  <span class="srv-eyebrow">Quick survey</span>
                  <h3>Three small questions</h3>
                </div>
                <span class="srv-count">{answered()} / 3</span>
              </div>
              <div
                class="srv-progress"
                role="progressbar"
                aria-label="Questions answered"
                aria-valuenow={answered()}
                aria-valuemin={0}
                aria-valuemax={3}
              >
                <span class={answered() >= 1 ? 'is-on' : ''} />
                <span class={answered() >= 2 ? 'is-on' : ''} />
                <span class={answered() >= 3 ? 'is-on' : ''} />
              </div>

              <SurveyForm form={form} idPrefix="srv" class="srv-form" action="profile">
                <button class="srv-submit" type="submit" disabled={live.actions.profile.pending}>
                  <span>See my good-day profile</span>
                  <span class="srv-submit-icon" aria-hidden="true">
                    →
                  </span>
                </button>
                <p class="srv-fineprint">Just for fun. Nothing leaves this page.</p>
              </SurveyForm>
            </>
          }
        >
          {(outcome) => (
            <SurveyResultPanel ref={focusReceipt(form)} result={outcome} onReset={reset} />
          )}
        </Show>
        <div class="srv-card-foot" aria-hidden="true">
          <span>Good Day Survey</span>
          <span>Vol. 03 / 2027</span>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};