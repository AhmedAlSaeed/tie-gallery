var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Sky } from './sim';

const noise = (count: number) =>
  Array.from({ length: count }, (_, i) => {
    const a = Math.sin(i * 12.9898 + 2) * 43758.5453;
    const b = Math.sin(i * 78.233 + 5) * 24634.6345;
    return { i, x: a - Math.floor(a), y: b - Math.floor(b) };
  });

const clumps = noise(30);
const glints = noise(26);

const puff =
  'M14 74C-6 72 -4 44 20 44C20 20 54 12 68 32C80 6 124 8 128 38C156 30 176 52 162 70C158 76 150 76 144 76H22Z';

const Cloud = (props: { readonly at: string; readonly o: number }): JSX.Element => (
  <g transform={props.at} opacity={props.o}>
    <path d={puff} fill="#fff" />
    <path
      d="M14 74C2 73 -1 62 4 54C16 68 44 62 60 66C84 72 110 58 134 64C148 67 160 62 165 58C166 68 158 76 144 76H22Z"
      fill="#cfeafb"
    />
  </g>
);

const CloudBank = (): JSX.Element => (
  <svg viewBox="0 0 986 300" preserveAspectRatio="xMidYMin slice">
    <Cloud at="translate(560 34) scale(1.25)" o={0.95} />
    <Cloud at="translate(820 128) scale(.8)" o={0.85} />
    <Cloud at="translate(310 168) scale(.62)" o={0.8} />
    <Cloud at="translate(40 210) scale(.9)" o={0.7} />
  </svg>
);

export const Coast = (props: { readonly sky: Sky }): JSX.Element => (
  <div class="ks-coast" aria-hidden="true">
    <div class="ks-sun" />
    <div class="ks-clouds" ref={(element) => props.sky.attach('clouds', element)}>
      <CloudBank />
      <CloudBank />
    </div>
    <svg class="ks-sea" viewBox="0 0 986 150" preserveAspectRatio="none">
      <defs>
        <linearGradient id="ks-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3aa9d8" />
          <stop offset="0.6" stop-color="#4fcad2" />
          <stop offset="1" stop-color="#b9f0de" />
        </linearGradient>
      </defs>
      <rect width="986" height="150" fill="url(#ks-water)" />
      <path d="M0 1H986" stroke="#e9fbff" stroke-width="2.5" />
      <g stroke="#fff" stroke-width="2.4" stroke-linecap="round" class="ks-glints">
        <For each={glints}>
          {(glint) => (
            <path
              d={\`M\${glint.x * 960} \${10 + glint.y * 84}h\${8 + glint.y * 30}\`}
              opacity={0.3 + glint.x * 0.5}
            />
          )}
        </For>
      </g>
    </svg>
    <svg class="ks-boats" viewBox="0 0 260 90">
      <g transform="translate(30 20)">
        <path d="M20 4V52" stroke="#0f3a5c" stroke-width="2" />
        <path d="M23 4Q44 26 42 48H23Z" fill="#fff" />
        <path d="M17 12Q6 32 2 48H17Z" fill="#ff5a36" />
        <path d="M-4 52H48L40 62H4Z" fill="#0f3a5c" />
      </g>
      <g transform="translate(196 34) scale(.55)">
        <path d="M20 4V52" stroke="#0f3a5c" stroke-width="2" />
        <path d="M23 4Q44 26 42 48H23Z" fill="#ffd54a" />
        <path d="M17 12Q6 32 2 48H17Z" fill="#fff" />
        <path d="M-4 52H48L40 62H4Z" fill="#0f3a5c" />
      </g>
    </svg>
    <svg class="ks-land" viewBox="0 0 986 260" preserveAspectRatio="none">
      <path
        d="M0 58C70 52 150 62 214 92C300 132 420 128 540 142C680 158 830 130 986 146V260H0Z"
        fill="#fff3cf"
      />
      <path
        d="M0 58C70 52 150 62 214 92C300 132 420 128 540 142C680 158 830 130 986 146"
        stroke="#fff"
        stroke-width="7"
        fill="none"
      />
      <path d="M0 84C90 74 190 100 270 140C400 196 700 176 986 192V260H0Z" fill="#ffe2a0" />
      <path
        d="M0 52C86 44 170 62 206 90C160 96 120 150 60 156C36 160 16 158 0 160Z"
        fill="#8ed05b"
      />
      <path d="M0 52C86 44 170 62 206 90C150 78 70 66 0 74Z" fill="#c3ec7c" />
      <path d="M700 260C740 214 860 196 986 204V260Z" fill="#8ed05b" />
      <path d="M700 260C740 214 860 196 986 204V216C880 208 770 226 724 260Z" fill="#c3ec7c" />
    </svg>
    <svg class="ks-grass" viewBox="0 0 986 260" preserveAspectRatio="xMidYMax slice">
      <For each={clumps}>
        {(clump) => {
          const left = clump.i % 3 !== 0;
          const x = left ? clump.x * 200 - 6 : 740 + clump.x * 240;
          const y = left ? 74 + clump.y * 70 + clump.x * 14 : 224 + clump.y * 26;
          return (
            <g transform={\`translate(\${x.toFixed(0)} \${y.toFixed(0)})\`}>
              <g class="ks-clump" style={{ 'animation-delay': \`\${-(clump.x * 3).toFixed(2)}s\` }}>
                <path
                  d="M-7 2Q-9 -10 -15 -17Q-4 -12 -3 2M-2 2Q-3 -18 1 -29Q4 -12 3 2M3 2Q5 -12 14 -20Q10 -8 8 2Z"
                  fill={clump.i % 2 === 0 ? '#4fa93f' : '#6fc048'}
                />
              </g>
            </g>
          );
        }}
      </For>
    </svg>
    <svg
      class="ks-flyer"
      viewBox="0 0 90 120"
      fill="none"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <ellipse cx="38" cy="113" rx="30" ry="5" fill="#3f8a3a" opacity="0.4" />
      <path d="M30 88V108M44 88V108" stroke="#16407f" stroke-width="9" />
      <path d="M25 111H33M44 111H53" stroke="#ff5a36" stroke-width="8" />
      <path d="M22 52Q37 42 52 52L58 90Q38 98 17 90Z" fill="#ffc42e" />
      <path d="M22 52Q37 42 52 52L53 60Q36 54 21 60Z" fill="#ffdd7a" />
      <path d="M50 56L72 30" stroke="#ffc42e" stroke-width="11" />
      <path d="M25 58Q18 70 24 80" stroke="#eda911" stroke-width="10" />
      <circle cx="75" cy="26" r="6" fill="#f2b68c" />
      <circle cx="37" cy="34" r="15" fill="#f2b68c" />
      <path d="M21 36C18 14 52 10 54 30C44 24 34 28 32 40C28 44 22 44 21 36Z" fill="#5b2f22" />
      <path d="M22 26C24 10 50 10 54 26Q38 20 22 26Z" fill="#ff5a36" />
      <path d="M53 26Q62 25 65 29" stroke="#ff5a36" stroke-width="5" />
      <g class="ks-scarf">
        <path d="M27 49Q38 55 50 48" stroke="#ff5a36" stroke-width="8" />
        <path d="M46 51Q62 48 74 56Q64 58 50 57Z" fill="#ff5a36" />
      </g>
    </svg>
    <svg
      class="ks-gulls"
      viewBox="0 0 160 60"
      fill="none"
      stroke="#fff"
      stroke-width="4"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M10 20Q20 8 30 20Q40 8 52 18" />
      <path d="M84 40Q92 31 99 40Q107 31 116 39" stroke-width="3" />
      <path d="M124 12Q129 6 134 12Q140 6 146 11" stroke-width="2.4" />
    </svg>
  </div>
);
`;export{e as default};