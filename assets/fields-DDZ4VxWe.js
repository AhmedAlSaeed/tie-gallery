var e=`/** @jsxImportSource @solidjs/web */
import { createEffect, For, Show, useContext } from 'solid-js';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
} from '@tiekit/form-solid';
import {
  defineField,
  type FieldOf,
  type NodeOf,
  type WrapOf,
} from '@tiekit/form-solid/define-field';
import { checkbox, dateRange, NAV_KEYS, number, text } from '@tiekit/form/primitives';
import { LookContext, Moon } from './scene';
import { nightOf, nightsOf, shortDay, type Stay } from './sky';

type Named = { readonly label?: string };

export const Line = defineField((_f: WrapOf<object>) => (
  <FieldWrapper>
    <FieldLabel class="lw-label" />
    <FieldControl />
    <FieldError class="lw-error" />
  </FieldWrapper>
));

export const Board = defineField((f: NodeOf<object>) => <div class="lw-board">{f.children}</div>);

export const Pen = defineField((f: FieldOf<string, Named>) => {
  const api = createPrimitive(text, f);
  return <input {...api.inputProps()} class="lw-pen" autocomplete="off" spellcheck={false} />;
});

export const Windows = defineField(
  (f: FieldOf<number, Named & { readonly min?: number; readonly max?: number }>) => {
    const api = createPrimitive(number, f);
    return (
      <div class="lw-step">
        <button {...api.decrementProps()} aria-label="One guest fewer">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 8H13" />
          </svg>
        </button>
        <input {...api.inputProps()} class="lw-count" />
        <button {...api.incrementProps()} aria-label="One guest more">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 8H13M8 3V13" />
          </svg>
        </button>
      </div>
    );
  },
);

export const Flag = defineField((f: FieldOf<boolean, Named & { readonly note?: string }>) => {
  const api = createPrimitive(checkbox, f);
  return (
    <span class="lw-flag" data-on={f.value === true ? '' : undefined}>
      <input {...api.inputProps()} />
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <path class="lw-pole" d="M7 25V4" />
        <path class="lw-cloth" d="M7 5H24L19 10L24 15H7Z" />
      </svg>
      <span>{f.props.note}</span>
    </span>
  );
});

const WEEK = new Intl.DateTimeFormat('en-GB', { weekday: 'long', timeZone: 'UTC' });

export const Moons = defineField(
  (f: FieldOf<Stay, Named & { readonly minDate?: string; readonly maxDate?: string }>) => {
    const look = useContext(LookContext);
    const api = createPrimitive(dateRange, f);
    let grid: HTMLDivElement | undefined;
    const taken = (iso: string): boolean => nightOf(iso).taken;
    const trail = (): Stay | undefined => {
      const from = api.pending();
      return from === undefined ? api.value() : (api.preview() ?? { start: from, end: from });
    };
    const inTrail = (iso: string): boolean => {
      const { start, end } = trail() ?? {};
      return start !== undefined && end !== undefined && iso >= start && iso <= end;
    };
    let before: Stay | undefined;
    const pick = (iso: string): void => {
      if (taken(iso) || api.isDisabled(iso)) return;
      const first = api.pending() === undefined;
      const held = api.value();
      api.select(iso);
      if (!first) {
        f.markTouched();
        return;
      }
      before = held;
      f.setValue(undefined, { reset: false });
    };
    const putBack = (): void => {
      api.dismiss();
      f.setValue(before, { reset: false });
    };
    const follow = (): void => {
      requestAnimationFrame(() =>
        grid?.querySelector<HTMLElement>(\`[data-iso="\${api.active()}"]\`)?.focus(),
      );
    };
    const labelOf = (iso: string): string => {
      const night = nightOf(iso);
      const notes = [
        night.name,
        night.taken ? 'taken' : night.dry ? 'causeway dry' : 'causeway under water',
      ];
      return \`\${WEEK.format(new Date(iso))} \${shortDay(iso)}, \${notes.join(', ')}\`;
    };
    createEffect(
      () => api.hover() ?? api.active(),
      (day) => {
        look?.setDay(day);
      },
    );
    const said = (): string => {
      const from = api.pending();
      if (from !== undefined) return \`From \${shortDay(from)}. Now pick the day you leave.\`;
      const { start, end } = api.value() ?? {};
      if (start === undefined || end === undefined) return 'Pick the night you arrive.';
      const nights = nightsOf({ start, end });
      return \`\${shortDay(start)} to \${shortDay(end)}, \${nights} \${nights === 1 ? 'night' : 'nights'}.\`;
    };

    return (
      <div
        class="lw-sky"
        role="group"
        aria-labelledby={f.ids.label}
        data-picking={api.pending() === undefined ? undefined : ''}
      >
        <div class="lw-month">
          <button {...api.previousProps()} class="lw-turn">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M10 3L5 8L10 13" />
            </svg>
          </button>
          <p class="lw-heading" aria-live="polite">
            {api.grid().heading}
          </p>
          <button {...api.nextProps()} class="lw-turn">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M6 3L11 8L6 13" />
            </svg>
          </button>
        </div>
        <div
          {...api.gridProps()}
          class="lw-grid"
          ref={(element) => {
            grid = element;
          }}
        >
          <div {...api.rowProps()} class="lw-row lw-weekdays">
            <For each={api.grid().weekdays} keyed={false}>
              {(weekday) => <span role="columnheader">{weekday()}</span>}
            </For>
          </div>
          <For each={api.grid().weeks} keyed={false}>
            {(week) => (
              <div {...api.rowProps()} class="lw-row">
                <For each={week()} keyed={false}>
                  {(day) => (
                    <Show when={day().inMonth} fallback={<span role="gridcell" />}>
                      <button
                        type="button"
                        {...api.dayProps(day().iso)}
                        id={api.active() === day().iso ? f.control.id : undefined}
                        class="lw-night"
                        aria-invalid={
                          api.active() === day().iso && f.control['aria-invalid']
                            ? 'true'
                            : undefined
                        }
                        aria-describedby={
                          api.active() === day().iso ? f.control['aria-describedby'] : undefined
                        }
                        aria-label={labelOf(day().iso)}
                        aria-disabled={day().disabled || taken(day().iso) ? 'true' : undefined}
                        aria-selected={inTrail(day().iso) ? 'true' : 'false'}
                        data-iso={day().iso}
                        data-dry={nightOf(day().iso).dry ? '' : undefined}
                        data-taken={taken(day().iso) ? '' : undefined}
                        data-trail={inTrail(day().iso) ? '' : undefined}
                        data-edge={
                          trail()?.start === day().iso
                            ? trail()?.end === day().iso
                              ? 'both'
                              : 'start'
                            : trail()?.end === day().iso
                              ? 'end'
                              : undefined
                        }
                        onClick={() => pick(day().iso)}
                        onFocus={() => {
                          api.setActive(day().iso);
                          if (api.pending() !== undefined) api.setHover(day().iso);
                        }}
                        onKeyDown={(event) => {
                          if (event.key === 'Escape' && api.pending() !== undefined) {
                            putBack();
                            return;
                          }
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            pick(day().iso);
                            return;
                          }
                          if (NAV_KEYS.has(event.key)) {
                            event.preventDefault();
                            api.navigate(event.key, event.shiftKey);
                            follow();
                          }
                        }}
                      >
                        <Moon phase={nightOf(day().iso).phase} />
                        <span class="lw-number">{Number(day().iso.slice(8))}</span>
                      </button>
                    </Show>
                  )}
                </For>
              </div>
            )}
          </For>
        </div>
        <p class="lw-said" role="status">
          {said()}
        </p>
      </div>
    );
  },
);
`;export{e as default};