var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { DeepPartial } from '@tiekit/core';
import type { InferOutput } from 'valibot';
import type { capsule } from '../TimeCapsule';
import { SPARKLES, seals } from './data';
import { initialsOf, longDate, yearsUntil } from './logic';

export function TimeCapsuleArt(props: {
  readonly value: DeepPartial<InferOutput<typeof capsule>>;
}) {
  const seal = () => seals.get(props.value.seal ?? 'crimson');
  const recipient = () => (props.value.recipient ?? '').trim();
  const sender = () => (props.value.sender ?? '').trim();
  const date = () => props.value.date ?? '';
  const message = () => props.value.message ?? '';
  const initials = () => initialsOf(sender());
  const preview = () =>
    message().trim().slice(0, 150) || 'Write a note for the person you will become…';
  const yearsAway = () => yearsUntil(date());

  return (
    <div class="time-art" aria-label="Sealed future letter preview">
      <div class="time-art-head">
        <span class="time-kicker">TIME CAPSULE POST OFFICE</span>
        <span class="time-edition">EST. TOMORROW</span>
      </div>
      <div class="time-sky" aria-hidden="true">
        <For each={SPARKLES}>
          {(point) => (
            <span
              class="time-star"
              style={{
                left: \`\${point[0] / 5.2}%\`,
                top: \`\${point[1] / 4.9}%\`,
                width: \`\${point[2] * 2}px\`,
                height: \`\${point[2] * 2}px\`,
              }}
            />
          )}
        </For>
        <svg viewBox="0 0 520 500" class="time-constellation">
          <path
            d="M 60 96 L 130 60 L 214 118 L 292 64 L 380 108 L 456 58"
            fill="none"
            stroke="#c8a55f"
            stroke-width="1"
            stroke-dasharray="2 6"
            opacity="0.7"
          />
          <circle cx="60" cy="96" r="3" fill="#e5c681" />
          <circle cx="130" cy="60" r="3" fill="#e5c681" />
          <circle cx="214" cy="118" r="3.5" fill="#e5c681" />
          <circle cx="292" cy="64" r="3" fill="#e5c681" />
          <circle cx="380" cy="108" r="3" fill="#e5c681" />
          <circle cx="456" cy="58" r="3.5" fill="#e5c681" />
          <path
            d="M 404 300 A 54 54 0 1 1 452 236 A 45 45 0 1 0 404 300 Z"
            fill="#e5c681"
            opacity="0.55"
          />
        </svg>
      </div>
      <div class="time-scene">
        <article class="time-letter" aria-label="Letter preview">
          <div class="time-letter-top">
            <span>To: {recipient() || 'Someone in the future'}</span>
            <span>{date() ? longDate(date()) : 'Some fine day'}</span>
          </div>
          <p class="time-letter-body">{preview()}</p>
          <p class="time-letter-sign">— {sender() || 'Your past self'}</p>
        </article>
        <svg
          class="time-envelope"
          viewBox="0 0 440 230"
          role="img"
          aria-labelledby="time-envelope-label"
        >
          <title id="time-envelope-label">Wax sealed envelope with your initials</title>
          <defs>
            <linearGradient id="time-paper-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f5ead4" />
              <stop offset="100%" stop-color="#e7d5b4" />
            </linearGradient>
            <filter id="time-seal-shadow" x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="5"
                flood-color="#000000"
                flood-opacity="0.45"
              />
            </filter>
          </defs>
          <rect
            x="20"
            y="16"
            width="400"
            height="194"
            rx="4"
            fill="url(#time-paper-grad)"
            stroke="#b89d6c"
            stroke-width="1.5"
          />
          <path
            d="M 20 210 L 220 108 L 420 210 Z"
            fill="#ead9b8"
            stroke="#b89d6c"
            stroke-width="1.4"
          />
          <path
            d="M 20 16 L 220 118 L 20 210"
            fill="#f0e1c3"
            stroke="#c7ad7d"
            stroke-width="1.2"
            opacity="0.9"
          />
          <path
            d="M 420 16 L 220 118 L 420 210"
            fill="#ecdab9"
            stroke="#c7ad7d"
            stroke-width="1.2"
            opacity="0.9"
          />
          <path
            d="M 33 29 H 407 M 33 197 H 407"
            stroke="#b89d6c"
            stroke-width="0.8"
            stroke-dasharray="3 4"
            opacity="0.8"
          />
          <g stroke="#8c6f42" stroke-width="0.8" opacity="0.75" fill="none">
            <circle cx="358" cy="52" r="24" stroke-dasharray="3 3" />
            <circle cx="358" cy="52" r="16" />
            <path d="M 342 52 H 374 M 358 36 V 68" />
          </g>
          <text x="358" y="88" text-anchor="middle" class="time-postmark">
            FUTURE POST
          </text>
          <g class="time-wax" filter="url(#time-seal-shadow)">
            <path
              d="M 220 112 C 238 108 246 122 250 136 C 268 138 276 152 268 166 C 274 180 260 194 244 190 C 232 202 214 202 202 190 C 186 194 172 180 178 166 C 170 152 178 138 196 136 C 200 122 208 108 220 112 Z"
              fill={seal().color}
            />
            <circle
              cx="220"
              cy="158"
              r="30"
              fill="none"
              stroke={seal().glow}
              stroke-width="1.4"
              opacity="0.8"
            />
            <circle
              cx="220"
              cy="158"
              r="23"
              fill="none"
              stroke={seal().glow}
              stroke-width="0.8"
              stroke-dasharray="2 3"
              opacity="0.7"
            />
            <text x="220" y="166" text-anchor="middle" class="time-seal-initials">
              {initials()}
            </text>
          </g>
        </svg>
      </div>
      <div class="time-art-foot">
        <div>
          <span class="time-art-key">UNLOCKS IN</span>
          <strong>
            {date() && yearsAway() > 0 ? \`\${yearsAway().toFixed(1)} years\` : '— years'}
          </strong>
        </div>
        <div>
          <span class="time-art-key">WAX</span>
          <strong>{seal().name}</strong>
        </div>
        <div>
          <span class="time-art-key">WORDS</span>
          <strong>{message().length}</strong>
        </div>
      </div>
    </div>
  );
}
`;export{e as default};