var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { horizontalLines, shapes, type Shape, verticalLines } from './data';
import { cutoffHz, delayCable, delayMs, envCable, oscCable, outCable, synthWave } from './logic';

type SynthArtProps = {
  readonly shape: Shape;
  readonly cutoff: number;
  readonly resonance: number;
  readonly delay: number;
  readonly overdrive: boolean;
};

export function SynthArt(props: SynthArtProps): JSX.Element {
  const wave = (): string =>
    synthWave(props.shape.id, props.cutoff, props.resonance, props.delay, props.overdrive);

  return (
    <div class="synth-art">
      <div class="synth-art-head">
        <span class="synth-badge">MAIN OUT</span>
        <span class="synth-art-label">MODULATOR / LIVE RACK</span>
        <span class="synth-art-value">
          {props.shape.name.toUpperCase()} · {cutoffHz(props.cutoff)} Hz
        </span>
      </div>
      <svg class="synth-rack" viewBox="0 0 520 520" role="img" aria-labelledby="synth-rack-title">
        <title id="synth-rack-title">Live oscilloscope and patched modular synthesizer</title>
        <defs>
          <linearGradient id="synth-screen-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#12160c" />
            <stop offset="100%" stop-color="#070905" />
          </linearGradient>
          <filter id="synth-wave-glow" x="-10%" y="-30%" width="120%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="synth-cable-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect x="0" y="0" width="520" height="520" rx="14" fill="#0b0c09" />
        <g>
          <rect
            x="18"
            y="18"
            width="484"
            height="190"
            rx="12"
            fill="url(#synth-screen-bg)"
            stroke="#35382c"
            stroke-width="1.5"
          />
          <g stroke="#262b1d" stroke-width="1">
            <For each={verticalLines}>
              {(position) => <line x1={position} y1="28" x2={position} y2="200" />}
            </For>
            <For each={horizontalLines}>
              {(position) => <line x1="26" y1={position} x2="494" y2={position} />}
            </For>
          </g>
          <line
            x1="32"
            y1="114"
            x2="488"
            y2="114"
            stroke="#4d5338"
            stroke-width="1"
            stroke-dasharray="3 6"
          />
          <path
            d={wave()}
            fill="none"
            stroke="#36e0ff"
            stroke-width="2.4"
            opacity="0.32"
            transform="translate(6 5)"
          />
          <path
            d={wave()}
            fill="none"
            stroke="#e8ff38"
            stroke-width="8"
            opacity="0.16"
            filter="url(#synth-wave-glow)"
          />
          <path
            d={wave()}
            fill="none"
            stroke="#e8ff38"
            stroke-width="2.4"
            stroke-linecap="round"
            stroke-linejoin="round"
            filter="url(#synth-wave-glow)"
          />
          <text x="32" y="40" class="synth-svg-label">
            OSC / {props.shape.name.toUpperCase()}
          </text>
          <text x="488" y="40" text-anchor="end" class="synth-svg-value">
            {cutoffHz(props.cutoff)} HZ
          </text>
          <text x="32" y="198" class="synth-svg-muted">
            RES {props.resonance}% · ECHO {delayMs(props.delay)} MS ·{' '}
            {props.overdrive ? 'DRIVE ON' : 'DRIVE OFF'}
          </text>
          <g fill="#e8ff38">
            <circle cx="488" cy="194" r="3" />
            <circle cx="480" cy="194" r="3" opacity="0.5" />
            <circle cx="472" cy="194" r="3" opacity="0.25" />
          </g>
        </g>
        <g class="synth-modules">
          <rect
            x="30"
            y="242"
            width="190"
            height="120"
            rx="7"
            fill="#1a1c15"
            stroke="#3b3f2d"
            stroke-width="1.4"
          />
          <rect x="30" y="242" width="190" height="26" rx="6" fill="#26291e" />
          <text x="44" y="260" class="synth-module-title">
            OSC / VOICE
          </text>
          <text x="206" y="260" text-anchor="end" class="synth-module-meta">
            VCO 1
          </text>
          <path
            d={shapes[0]!.icon}
            transform="translate(46 278) scale(2.1 2.1)"
            fill="none"
            stroke="#e8ff38"
            stroke-width="0.9"
            opacity="0.85"
          />
          <circle cx="176" cy="302" r="16" fill="#10120d" stroke="#4a4f38" stroke-width="1.4" />
          <line
            x1="176"
            y1="302"
            x2="184"
            y2="292"
            stroke="#e8ff38"
            stroke-width="2"
            stroke-linecap="round"
          />
          <text x="176" y="336" text-anchor="middle" class="synth-module-meta">
            PITCH
          </text>
          <circle cx="220" cy="288" r="8" fill="#0a0b08" stroke="#e8ff38" stroke-width="1.5" />
          <circle cx="220" cy="288" r="3.2" fill="#e8ff38" />
          <text x="34" y="354" class="synth-module-meta">
            OUT A
          </text>

          <rect
            x="300"
            y="242"
            width="190"
            height="120"
            rx="7"
            fill="#1a1c15"
            stroke="#3b3f2d"
            stroke-width="1.4"
          />
          <rect x="300" y="242" width="190" height="26" rx="6" fill="#26291e" />
          <text x="314" y="260" class="synth-module-title">
            FILTER / LADDER
          </text>
          <text x="476" y="260" text-anchor="end" class="synth-module-meta">
            24 dB
          </text>
          <rect x="318" y="292" width="126" height="9" rx="4.5" fill="#0c0e0a" stroke="#3c402e" />
          <rect
            x="318"
            y="292"
            width={126 * (props.cutoff / 100)}
            height="9"
            rx="4.5"
            fill="#e8ff38"
          />
          <text x="318" y="322" class="synth-module-meta">
            CUTOFF {props.cutoff}%
          </text>
          <rect x="318" y="336" width="106" height="7" rx="3.5" fill="#0c0e0a" stroke="#3c402e" />
          <rect
            x="318"
            y="336"
            width={106 * (props.resonance / 100)}
            height="7"
            rx="3.5"
            fill="#ff5c28"
          />
          <circle cx="300" cy="288" r="8" fill="#0a0b08" stroke="#36e0ff" stroke-width="1.5" />
          <circle cx="300" cy="288" r="3.2" fill="#36e0ff" />
          <circle cx="300" cy="340" r="8" fill="#0a0b08" stroke="#ff5c28" stroke-width="1.5" />
          <circle cx="300" cy="340" r="3.2" fill="#ff5c28" />
          <circle cx="470" cy="288" r="8" fill="#0a0b08" stroke="#e8ff38" stroke-width="1.5" />
          <circle cx="470" cy="288" r="3.2" fill="#e8ff38" />

          <rect
            x="30"
            y="384"
            width="190"
            height="112"
            rx="7"
            fill="#1a1c15"
            stroke="#3b3f2d"
            stroke-width="1.4"
          />
          <rect x="30" y="384" width="190" height="26" rx="6" fill="#26291e" />
          <text x="44" y="402" class="synth-module-title">
            ENV / ADSR
          </text>
          <text x="206" y="402" text-anchor="end" class="synth-module-meta">
            AMP
          </text>
          <path
            d="M 46 466 L 78 432 L 108 446 L 148 438 L 188 470"
            fill="none"
            stroke="#ff4fd8"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <g fill="#ff4fd8" opacity="0.8">
            <circle cx="78" cy="418" r="3" />
            <circle cx="118" cy="418" r="3" />
            <circle cx="158" cy="418" r="3" />
          </g>
          <circle cx="220" cy="432" r="8" fill="#0a0b08" stroke="#ff4fd8" stroke-width="1.5" />
          <circle cx="220" cy="432" r="3.2" fill="#ff4fd8" />

          <rect
            x="300"
            y="384"
            width="190"
            height="112"
            rx="7"
            fill="#1a1c15"
            stroke="#3b3f2d"
            stroke-width="1.4"
          />
          <rect x="300" y="384" width="190" height="26" rx="6" fill="#26291e" />
          <text x="314" y="402" class="synth-module-title">
            ECHO / SPACE
          </text>
          <text x="476" y="402" text-anchor="end" class="synth-module-meta">
            TAPE
          </text>
          <rect x="318" y="428" width="130" height="9" rx="4.5" fill="#0c0e0a" stroke="#3c402e" />
          <rect
            x="318"
            y="428"
            width={130 * (props.delay / 100)}
            height="9"
            rx="4.5"
            fill="#36e0ff"
          />
          <text x="318" y="458" class="synth-module-meta">
            DELAY {delayMs(props.delay)} MS
          </text>
          <circle cx="300" cy="432" r="8" fill="#0a0b08" stroke="#36e0ff" stroke-width="1.5" />
          <circle cx="300" cy="432" r="3.2" fill="#36e0ff" />
          <circle cx="470" cy="432" r="8" fill="#0a0b08" stroke="#36e0ff" stroke-width="1.5" />
          <circle cx="470" cy="432" r="3.2" fill="#36e0ff" />
        </g>
        <g class="synth-cables" fill="none" stroke-linecap="round">
          <path
            d={oscCable(props.cutoff, props.resonance)}
            stroke="#e8ff38"
            stroke-width="8"
            opacity="0.12"
            filter="url(#synth-cable-glow)"
          />
          <path d={oscCable(props.cutoff, props.resonance)} stroke="#e8ff38" stroke-width="3.4" />
          <path
            d={envCable(props.cutoff, props.delay)}
            stroke="#ff4fd8"
            stroke-width="8"
            opacity="0.12"
            filter="url(#synth-cable-glow)"
          />
          <path d={envCable(props.cutoff, props.delay)} stroke="#ff4fd8" stroke-width="3.4" />
          <path
            d={delayCable(props.resonance, props.delay)}
            stroke="#36e0ff"
            stroke-width="8"
            opacity="0.12"
            filter="url(#synth-cable-glow)"
          />
          <path d={delayCable(props.resonance, props.delay)} stroke="#36e0ff" stroke-width="3.4" />
          <path
            d={outCable(props.cutoff, props.delay)}
            stroke="#ff5c28"
            stroke-width="8"
            opacity="0.12"
            filter="url(#synth-cable-glow)"
          />
          <path d={outCable(props.cutoff, props.delay)} stroke="#ff5c28" stroke-width="3.4" />
        </g>
        <g class="synth-out">
          <circle cx="262" cy="476" r="12" fill="#11130e" stroke="#ff5c28" stroke-width="1.6" />
          <circle cx="262" cy="476" r="5" fill="#ff5c28" />
          <text x="262" y="502" text-anchor="middle" class="synth-module-meta">
            MASTER OUT
          </text>
        </g>
      </svg>
      <div class="synth-art-foot">
        <div>
          <span class="synth-foot-key">CUTOFF</span>
          <strong>{cutoffHz(props.cutoff)} Hz</strong>
        </div>
        <div>
          <span class="synth-foot-key">RESONANCE</span>
          <strong>{props.resonance}%</strong>
        </div>
        <div>
          <span class="synth-foot-key">ECHO</span>
          <strong>{delayMs(props.delay)} ms</strong>
        </div>
        <div>
          <span class="synth-foot-key">DRIVE</span>
          <strong>{props.overdrive ? 'ON' : 'OFF'}</strong>
        </div>
      </div>
    </div>
  );
}
`;export{e as default};