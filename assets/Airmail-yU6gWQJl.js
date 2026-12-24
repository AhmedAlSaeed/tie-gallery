var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as z from 'zod';
import { msg } from '@tiekit/form';
import { createTieForm, focusReceipt, injectForm, restartForm } from '@tiekit/form-solid';
import styles from './Airmail.css?inline';
import { Postmark, StampArt } from './Airmail/art';
import { postageOf, services, type Service } from './Airmail/logic';
import { AirmailForm, tie } from './Airmail/registry';
import { asLocale, dayOf, desks, deskOf, priceOf, say, word, type Locale } from './Airmail/words';

const letter = tie
  .fields([
    {
      type: 'envelope',
      props: { sticker: msg('airmail') },
      fields: [
        {
          key: 'to',
          type: 'ink',
          required: true,
          props: { label: msg('to'), placeholder: msg('to.hint'), frameClassName: 'am-to' },
        },
        {
          key: 'city',
          type: 'ink',
          required: true,
          props: { label: msg('city'), placeholder: msg('city.hint'), frameClassName: 'am-city' },
        },
        {
          key: 'service',
          type: 'stamp',
          props: {
            label: msg('service'),
            options: services.map((value) => ({ value, label: msg(\`service.\${value}\`) })),
            frameClassName: 'am-service',
          },
        },
      ],
    },
    {
      key: 'weight',
      type: 'scale',
      required: true,
      schema: z.number().min(20).max(2000),
      props: { label: msg('weight'), unit: msg('grams'), frameClassName: 'am-weigh' },
    },
    {
      key: 'items',
      type: 'list',
      props: {
        label: msg('customs'),
        add: msg('add'),
        minItems: 1,
        maxItems: 4,
        frameClassName: 'am-declare',
      },
      fields: [
        {
          key: 'what',
          type: 'entry',
          required: true,
          props: { label: msg('item'), placeholder: msg('item.hint') },
        },
      ],
    },
  ])
  .defaults({ service: 'air', weight: 60, items: [{ what: '' }] })
  .actions({ post: (value) => ({ ...value, day: new Date() }) })
  .build();

function Till(): JSX.Element {
  const live = injectForm(letter);
  const scale = live.fieldState('weight');
  const quote = (): string => {
    const grams = scale.value;
    if (grams === undefined || scale.invalid) return '—';
    const service = services.find((name) => name === live.value.service());
    return priceOf(asLocale(live.locale), postageOf(service, grams));
  };
  return (
    <div class="am-till">
      <p class="am-postage">
        <span>{word(live, 'postage')}</span>
        <output>{quote()}</output>
      </p>
      <button type="submit" class="am-post" disabled={live.actions.post.pending}>
        {word(live, 'post')}
      </button>
    </div>
  );
}

export default function Airmail(): JSX.Element {
  const [locale, setLocale] = createSignal<Locale>('en-GB');
  const form = createTieForm(letter);
  const live = injectForm(form);
  const words = (key: string, data?: Readonly<Record<string, unknown>>): string =>
    say(locale(), key, data);
  const service = (): Service => services.find((name) => name === live.value.service()) ?? 'air';

  return (
    <section class="am-stage" lang={locale()} dir={locale() === 'ar-EG' ? 'rtl' : 'ltr'}>
      <style>{styles}</style>
      <header class="am-hall">
        <p class="am-headline">{words('headline')}</p>
        <div class="am-desks" role="group" aria-label={words('desk')}>
          <For each={desks}>
            {(desk) => (
              <button
                type="button"
                class="am-desk"
                lang={desk.locale}
                aria-pressed={locale() === desk.locale ? 'true' : 'false'}
                onClick={() => setLocale(desk.locale)}
              >
                <b>{desk.city}</b>
                <span>{desk.tongue}</span>
              </button>
            )}
          </For>
        </div>
      </header>
      <Show
        when={live.actions.post.result()}
        fallback={
          <AirmailForm
            form={form}
            idPrefix="airmail"
            action="post"
            locale={locale()}
            layoutStyle="none"
            class="am-form"
          >
            <Till />
          </AirmailForm>
        }
      >
        {(sent) => (
          <div class="am-posted" ref={focusReceipt(form)}>
            <div class="am-envelope am-sealed">
              <p class="am-address">
                <b>{sent().to}</b>
                <span>{sent().city}</span>
              </p>
              <span class="am-franked">
                <StampArt service={service()} />
                <Postmark city={deskOf(locale()).city} day={dayOf(locale(), sent().day)} />
              </span>
              <span class="am-sticker" aria-hidden="true">
                {words('airmail')}
              </span>
            </div>
            <p class="am-receipt">
              {words('posted', {
                name: sent().to,
                city: sent().city,
                postage: priceOf(locale(), postageOf(service(), sent().weight)),
              })}
            </p>
            <p class="am-receipt-count">{words('count', { count: sent().items.length })}</p>
            <button type="button" class="am-post" onClick={() => restartForm(form)}>
              {words('again')}
            </button>
          </div>
        )}
      </Show>
    </section>
  );
}
`;export{e as default};