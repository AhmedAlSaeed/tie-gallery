var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Fur } from './data';
import { scatter } from './logic';

const lights = scatter(16);
const grass = scatter(70);
const bark = scatter(24);
const canopy = scatter(34);
const moss = scatter(30);

export const CardWindow = (props: { readonly fur: Fur }): JSX.Element => (
  <svg class="pk-window" viewBox="0 0 280 256" preserveAspectRatio="xMidYMid slice" fill="none">
    <defs>
      <linearGradient id="pk-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color={props.fur.dusk} />
        <stop offset="0.72" stop-color={props.fur.dawn} />
      </linearGradient>
      <radialGradient id="pk-sun">
        <stop offset="0" stop-color="#fffdf0" />
        <stop offset="0.5" stop-color="#fffdf0" stop-opacity="0.9" />
        <stop offset="0.52" stop-color="#fffdf0" stop-opacity="0.4" />
        <stop offset="1" stop-color="#fffdf0" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="280" height="256" fill="url(#pk-sky)" />
    <g transform="translate(140 118)" fill="#fffdf0" opacity="0.2">
      <For each={[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]}>
        {(turn) => <path d="M-13 -300L0 0L13 -300Z" transform={\`rotate(\${turn + 8})\`} />}
      </For>
    </g>
    <circle cx="140" cy="116" r="122" fill="url(#pk-sun)" />
    <path
      d="M0 178C34 148 62 152 92 168C120 148 160 150 186 166C214 146 252 150 280 172V256H0Z"
      fill={props.fur.deep}
      opacity="0.34"
    />
    <path
      d="M0 200C44 178 88 186 140 192C196 182 240 184 280 198V256H0Z"
      fill={props.fur.deep}
      opacity="0.62"
    />
    <path d="M0 222C60 206 220 206 280 222V256H0Z" fill={props.fur.deep} />
    <g stroke={props.fur.base} stroke-width="2.4" stroke-linecap="round" opacity="0.8">
      <For each={grass}>
        {(blade) => (
          <path
            d={\`M\${blade.x * 280} \${222 + blade.y * 26}q\${blade.r * 3 - 3} -6 \${blade.r * 6 - 6} -\${7 + blade.r * 5}\`}
          />
        )}
      </For>
    </g>
    <g fill="#fffdf0">
      <For each={lights}>
        {(light) => (
          <circle
            cx={light.x * 280}
            cy={light.y * 180}
            r={light.r * 1.7}
            opacity={0.35 + light.r * 0.3}
          />
        )}
      </For>
    </g>
  </svg>
);

export const CardBack = (): JSX.Element => (
  <div class="pk-back" aria-hidden="true">
    <svg viewBox="0 0 304 436" preserveAspectRatio="none" fill="none" stroke-linecap="round">
      <rect width="304" height="436" rx="20" fill="#123c40" />
      <rect x="12" y="12" width="280" height="412" rx="13" stroke="#ffd98a" stroke-width="2.5" />
      <g transform="translate(152 218)" stroke="#ffd98a">
        <For each={[0, 45, 90, 135, 180, 225, 270, 315]}>
          {(turn) => (
            <g transform={\`rotate(\${turn})\`}>
              <path d="M0 -64C-26 -90 -18 -126 0 -146C18 -126 26 -90 0 -64Z" fill="#2c7a68" />
              <path d="M0 -70V-132" stroke-width="2" />
            </g>
          )}
        </For>
        <circle r="60" fill="#ffd98a" stroke="none" />
        <path
          d="M0 -44C34 -42 46 -8 32 16C18 38 -16 36 -28 14C-36 -8 -20 -28 2 -26C20 -22 22 0 10 10C0 16 -12 10 -10 -2"
          stroke="#123c40"
          stroke-width="8"
        />
      </g>
      <For each={[50, 386]}>
        {(y) => (
          <path
            d={\`M60 \${y}H128M176 \${y}H244M146 \${y}l6 -7l6 7l-6 7Z\`}
            stroke="#ffd98a"
            stroke-width="2.5"
          />
        )}
      </For>
    </svg>
  </div>
);

const Tree = (props: { readonly side: 'left' | 'right' }): JSX.Element => (
  <svg
    class={\`pk-tree pk-tree-\${props.side}\`}
    viewBox="0 0 340 700"
    preserveAspectRatio="none"
    aria-hidden="true"
    fill="none"
    stroke-linecap="round"
  >
    <defs>
      <linearGradient id={\`pk-bark-\${props.side}\`} x1="0" x2="1">
        <stop offset="0" stop-color="#1a1420" />
        <stop offset="0.55" stop-color="#3a2830" />
        <stop offset="0.9" stop-color="#6a4638" />
        <stop offset="1" stop-color="#b57b4a" />
      </linearGradient>
    </defs>
    <path
      d="M0 0H250C258 40 300 46 340 44V70C304 74 282 92 276 130C266 210 270 330 280 430C288 520 306 590 340 640V700H0Z"
      fill={\`url(#pk-bark-\${props.side})\`}
    />
    <path
      d="M276 130C266 210 270 330 280 430C288 520 306 590 340 640"
      stroke="#ffcf8a"
      stroke-width="3"
      opacity="0.55"
    />
    <g stroke="#120d18" stroke-width="3" opacity="0.5">
      <For each={bark}>
        {(line) => (
          <path
            d={\`M\${14 + line.x * 236} \${line.y * 640}q\${line.r * 12 - 8} \${30 + line.r * 20} \${line.r * 6 - 4} \${60 + line.r * 50}\`}
          />
        )}
      </For>
    </g>
    <g stroke="#a87650" stroke-width="2" opacity="0.3">
      <For each={bark}>
        {(line) => (
          <path
            d={\`M\${22 + line.x * 236} \${line.y * 640 + 6}q\${line.r * 12 - 8} \${30 + line.r * 20} \${line.r * 6 - 4} \${50 + line.r * 40}\`}
          />
        )}
      </For>
    </g>
  </svg>
);

export const Glade = (): JSX.Element => (
  <div class="pk-glade" aria-hidden="true">
    <div class="pk-rays" />
    <svg class="pk-far" viewBox="0 0 986 700" preserveAspectRatio="xMidYMid slice" fill="none">
      <g fill="#e9ffc9" opacity="0.4">
        <path d="M352 0h20l8 560h-38ZM470 0h18l6 560h-32ZM616 0h20l10 560h-40Z" />
      </g>
      <g fill="#4aa58a" opacity="0.55">
        <path d="M322 0h16l10 600h-40ZM652 0h16l14 600h-44ZM548 0h14l8 600h-30Z" />
      </g>
      <path d="M240 520C340 470 420 492 493 486C590 470 660 490 760 520V700H240Z" fill="#2d7461" />
      <g fill="#17544f">
        <For each={canopy}>
          {(leafy) => (
            <circle cx={230 + leafy.x * 526} cy={leafy.y * 34 - 14} r={26 + leafy.r * 18} />
          )}
        </For>
      </g>
      <g fill="#2c7f5f">
        <For each={canopy}>
          {(leafy) => (
            <path
              d={\`M\${230 + leafy.y * 526} \${leafy.x * 40}q-9 14 2 26q12 -12 -2 -26Z\`}
              transform={\`rotate(\${(leafy.a % 80) - 40} \${230 + leafy.y * 526} \${leafy.x * 40})\`}
            />
          )}
        </For>
      </g>
    </svg>
    <Tree side="left" />
    <Tree side="right" />
    <svg class="pk-branch" viewBox="0 0 986 90" preserveAspectRatio="none" fill="none">
      <path
        d="M0 14C160 44 300 26 493 30C690 34 820 46 986 12V40C820 66 690 50 493 46C300 44 160 68 0 46Z"
        fill="#4b3230"
      />
      <For each={moss}>
        {(tuft) => {
          const x = tuft.x * 986;
          const y = 15 + Math.sin((x / 986) * Math.PI) * 17;
          const wide = 16 + tuft.r * 24;
          return (
            <path
              d={\`M\${x - wide} \${y + 2}Q\${x - wide * 0.6} \${y - 9} \${x} \${y - 7}Q\${x + wide * 0.7} \${y - 9} \${x + wide} \${y + 2}Q\${x + wide * 0.6} \${y + 5 + tuft.r * 9} \${x + wide * 0.3} \${y + 5}Q\${x} \${y + 9 + tuft.r * 15} \${x - wide * 0.3} \${y + 5}Q\${x - wide * 0.6} \${y + 11} \${x - wide} \${y + 2}Z\`}
              fill={tuft.y > 0.5 ? '#6fb04f' : '#4d8f4b'}
            />
          );
        }}
      </For>
      <path d="M0 24C160 52 300 34 493 38C690 42 820 54 986 22" stroke="#c08a5a" stroke-width="2" />
    </svg>
    <svg class="pk-ground" viewBox="0 0 986 230" preserveAspectRatio="none" fill="none">
      <path
        d="M0 46C120 6 240 30 330 34C440 24 560 24 660 34C780 24 880 8 986 46V230H0Z"
        fill="#1d5a48"
      />
      <path
        d="M0 74C140 40 250 60 340 62C440 50 560 50 650 62C770 54 880 38 986 74V230H0Z"
        fill="#143f38"
      />
      <g stroke="#6fbf6a" stroke-width="2.6" stroke-linecap="round" opacity="0.7">
        <For each={grass}>
          {(blade) => (
            <path
              d={\`M\${blade.x * 986} \${48 + blade.y * 34}q\${blade.r * 5 - 5} -8 \${blade.r * 10 - 10} -\${9 + blade.r * 9}\`}
            />
          )}
        </For>
      </g>
    </svg>
    <For each={lights}>
      {(light) => (
        <i
          class="pk-firefly"
          style={{
            left: \`\${4 + light.x * 92}%\`,
            top: \`\${8 + light.y * 70}%\`,
            '--size': \`\${3 + light.r * 3}px\`,
            'animation-delay': \`\${-light.a / 30}s\`,
            'animation-duration': \`\${7 + light.r * 6}s\`,
          }}
        />
      )}
    </For>
  </div>
);
`;export{e as default};