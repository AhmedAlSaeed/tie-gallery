var e=`/** @jsxImportSource @solidjs/web */
import { liveClass, type GateId } from './logic';

export function RobotBrandMark() {
  return (
    <svg viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="10" />
      <circle cx="16" cy="16" r="4" />
      <path d="M16 2v6M16 24v6M2 16h6M24 16h6" />
    </svg>
  );
}

export function RobotWinBadge() {
  return (
    <svg viewBox="0 0 48 48">
      <path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z" />
    </svg>
  );
}

export function RobotArt(props: { stage: number; gate: GateId | undefined }) {
  return (
    <div class="rbt-robot-wrap">
      <svg
        class="rbt-robot"
        viewBox="0 0 600 620"
        role="img"
        aria-labelledby="rbt-art-title rbt-art-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="rbt-art-title">Milo, a pastel enamel toy robot at the repair bench</title>
        <desc id="rbt-art-desc">
          Milo has a cream enamel head with a mint and coral body, exposed glowing circuit panel,
          screws and wires. Milo powers up stage by stage and waves when repaired.
        </desc>
        <defs>
          <linearGradient id="rbt-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fff6e6" />
            <stop offset="52%" stop-color="#fbe9d2" />
            <stop offset="100%" stop-color="#f6d9c0" />
          </linearGradient>
          <radialGradient id="rbt-warm" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stop-color="#fff3c9" stop-opacity=".95" />
            <stop offset="60%" stop-color="#ffe2ae" stop-opacity=".4" />
            <stop offset="100%" stop-color="#ffe2ae" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="rbt-enamel-cream" x1="0" y1="0" x2="0.7" y2="1">
            <stop offset="0%" stop-color="#fffdf5" />
            <stop offset="46%" stop-color="#ffefd2" />
            <stop offset="100%" stop-color="#f3cbab" />
          </linearGradient>
          <linearGradient id="rbt-enamel-mint" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stop-color="#d8f4e6" />
            <stop offset="48%" stop-color="#abe1cb" />
            <stop offset="100%" stop-color="#79c4ae" />
          </linearGradient>
          <linearGradient id="rbt-enamel-peach" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stop-color="#ffe0cf" />
            <stop offset="50%" stop-color="#ffb69c" />
            <stop offset="100%" stop-color="#f28c76" />
          </linearGradient>
          <linearGradient id="rbt-enamel-lilac" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stop-color="#f0e4ff" />
            <stop offset="50%" stop-color="#cdb7f0" />
            <stop offset="100%" stop-color="#a98cdb" />
          </linearGradient>
          <linearGradient id="rbt-enamel-butter" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stop-color="#fff8d6" />
            <stop offset="52%" stop-color="#ffe08f" />
            <stop offset="100%" stop-color="#f2b95d" />
          </linearGradient>
          <linearGradient id="rbt-boot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffc5ae" />
            <stop offset="58%" stop-color="#ff9d86" />
            <stop offset="100%" stop-color="#e47968" />
          </linearGradient>
          <linearGradient id="rbt-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#eef4f2" />
            <stop offset="48%" stop-color="#b9c8c6" />
            <stop offset="100%" stop-color="#7d9292" />
          </linearGradient>
          <linearGradient id="rbt-screen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#46536c" />
            <stop offset="100%" stop-color="#283248" />
          </linearGradient>
          <radialGradient id="rbt-bulb" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stop-color="#fffdf0" />
            <stop offset="48%" stop-color="#ffe079" />
            <stop offset="100%" stop-color="#f5a94b" />
          </radialGradient>
          <radialGradient id="rbt-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff0a8" stop-opacity=".95" />
            <stop offset="58%" stop-color="#ffe28a" stop-opacity=".35" />
            <stop offset="100%" stop-color="#ffe28a" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="rbt-wood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f0c094" />
            <stop offset="100%" stop-color="#d79d70" />
          </linearGradient>
          <pattern id="rbt-peg" width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="13" cy="13" r="1.7" fill="#d9b28f" opacity=".58" />
          </pattern>
          <filter id="rbt-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow
              dx="0"
              dy="5"
              stdDeviation="5"
              flood-color="#8d5c3c"
              flood-opacity=".22"
            />
          </filter>
          <filter id="rbt-glow" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="rbt-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".78"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>

        <rect x="14" y="14" width="572" height="592" rx="42" fill="url(#rbt-bg)" />
        <rect x="14" y="14" width="572" height="592" rx="42" fill="url(#rbt-peg)" />
        <ellipse cx="300" cy="300" rx="250" ry="250" fill="url(#rbt-warm)" />

        <g class="rbt-decor" filter="url(#rbt-shadow)">
          <g transform="rotate(-4 100 64)">
            <rect
              x="40"
              y="40"
              width="128"
              height="46"
              rx="13"
              fill="#ffb99f"
              stroke="#3d485d"
              stroke-width="3.5"
            />
            <rect
              x="48"
              y="48"
              width="112"
              height="30"
              rx="8"
              fill="#fff6e7"
              stroke="#3d485d"
              stroke-width="2.2"
            />
            <text
              x="104"
              y="69"
              text-anchor="middle"
              font-size="17"
              font-weight="800"
              fill="#3d485d"
              letter-spacing="1.5"
            >
              MILO-7
            </text>
            <circle cx="46" cy="63" r="3.5" fill="#ffdca0" stroke="#3d485d" stroke-width="2" />
            <circle cx="162" cy="58" r="3.5" fill="#ffdca0" stroke="#3d485d" stroke-width="2" />
          </g>

          <g opacity=".9">
            <rect
              x="448"
              y="54"
              width="112"
              height="12"
              rx="6"
              fill="url(#rbt-wood)"
              stroke="#3d485d"
              stroke-width="3"
            />
            <path d="M470 66v16" stroke="#3d485d" stroke-width="3" stroke-linecap="round" />
            <circle
              cx="470"
              cy="86"
              r="15"
              fill="url(#rbt-enamel-butter)"
              stroke="#3d485d"
              stroke-width="3"
            />
            <circle cx="470" cy="86" r="5" fill="#3d485d" />
            <path d="M514 66v10" stroke="#3d485d" stroke-width="3" stroke-linecap="round" />
            <path
              d="M514 76l-10 30h20z"
              fill="url(#rbt-enamel-lilac)"
              stroke="#3d485d"
              stroke-width="3"
              stroke-linejoin="round"
            />
          </g>

          <g opacity=".82">
            <circle cx="82" cy="188" r="24" fill="#ffdca5" stroke="#3d485d" stroke-width="3" />
            <circle cx="82" cy="188" r="10" fill="#fff6e7" stroke="#3d485d" stroke-width="2.5" />
            <path
              d="M82 164v-10M82 222v-10M58 188H46M118 188h-12"
              stroke="#3d485d"
              stroke-width="4"
              stroke-linecap="round"
            />
            <circle cx="514" cy="238" r="18" fill="#c9b6ec" stroke="#3d485d" stroke-width="3" />
            <circle cx="514" cy="238" r="7" fill="#fff6e7" stroke="#3d485d" stroke-width="2.4" />
            <path
              d="M514 220v-8M514 264v-8M496 238h-8M532 238h8"
              stroke="#3d485d"
              stroke-width="3.5"
              stroke-linecap="round"
            />
          </g>
        </g>

        <g class="rbt-bench" filter="url(#rbt-shadow)">
          <rect
            x="34"
            y="540"
            width="532"
            height="54"
            rx="18"
            fill="url(#rbt-wood)"
            stroke="#3d485d"
            stroke-width="4"
          />
          <path
            d="M64 554H246M282 570H482M82 578H202M306 552H414"
            stroke="#b77b52"
            stroke-width="2.4"
            stroke-linecap="round"
            opacity=".55"
          />
          <ellipse cx="300" cy="552" rx="150" ry="15" fill="#6f4b35" opacity=".18" />

          <g transform="translate(46 476)">
            <path
              d="M32 12c0-13 26-13 26 0"
              fill="none"
              stroke="#3d485d"
              stroke-width="6"
              stroke-linecap="round"
            />
            <rect
              x="4"
              y="10"
              width="112"
              height="62"
              rx="13"
              fill="#ffa48d"
              stroke="#3d485d"
              stroke-width="4"
            />
            <path d="M4 28h112" stroke="#3d485d" stroke-width="3.5" />
            <rect
              x="46"
              y="21"
              width="28"
              height="14"
              rx="4"
              fill="#ffe08f"
              stroke="#3d485d"
              stroke-width="2.8"
            />
            <circle cx="15" cy="57" r="4" fill="#fff6e7" stroke="#3d485d" stroke-width="2" />
            <circle cx="105" cy="57" r="4" fill="#fff6e7" stroke="#3d485d" stroke-width="2" />
            <path
              d="M32 46h44M32 56h28"
              stroke="#fff6e7"
              stroke-width="3"
              stroke-linecap="round"
              opacity=".7"
            />
          </g>

          <g transform="translate(478 468)">
            <rect
              x="4"
              y="0"
              width="88"
              height="18"
              rx="8"
              fill="#ffe08f"
              stroke="#3d485d"
              stroke-width="3.4"
            />
            <rect
              x="14"
              y="18"
              width="68"
              height="46"
              rx="8"
              fill="#cbb8ee"
              stroke="#3d485d"
              stroke-width="3.4"
            />
            <path
              d="M24 28c20 0 20 26 40 26"
              fill="none"
              stroke="#ff8d78"
              stroke-width="5"
              stroke-linecap="round"
            />
            <path
              d="M28 40c12 0 14 14 30 14"
              fill="none"
              stroke="#ffe08f"
              stroke-width="5"
              stroke-linecap="round"
            />
            <rect
              x="4"
              y="64"
              width="88"
              height="20"
              rx="9"
              fill="#ffd39a"
              stroke="#3d485d"
              stroke-width="3.4"
            />
            <circle cx="88" cy="41" r="5" fill="#fff6e7" stroke="#3d485d" stroke-width="2" />
          </g>
        </g>

        <ellipse
          cx="300"
          cy="360"
          rx="170"
          ry="150"
          fill="url(#rbt-core-glow)"
          class="rbt-core-glow"
        />

        <g class="rbt-robot-body" filter="url(#rbt-shadow)">
          <g class={\`rbt-spark spark-1\${props.stage >= 1 ? ' is-on' : ''}\`}>
            <path
              d="M138 118l7 18 18 7-18 7-7 18-7-18-18-7 18-7z"
              fill="#ffe08f"
              stroke="#3d485d"
              stroke-width="3"
              stroke-linejoin="round"
            />
          </g>
          <g class={\`rbt-spark spark-2\${props.stage >= 1 ? ' is-on' : ''}\`}>
            <path
              d="M466 132l5 13 13 5-13 5-5 13-5-13-13-5 13-5z"
              fill="#ffb59e"
              stroke="#3d485d"
              stroke-width="3"
              stroke-linejoin="round"
            />
          </g>
          <g class={\`rbt-spark spark-3\${props.stage >= 2 ? ' is-on' : ''}\`}>
            <path
              d="M150 432l6 15 15 6-15 6-6 15-6-15-15-6 15-6z"
              fill="#cbb8ee"
              stroke="#3d485d"
              stroke-width="3"
              stroke-linejoin="round"
            />
          </g>
          <g class={\`rbt-spark spark-4\${props.stage >= 3 ? ' is-on' : ''}\`}>
            <path
              d="M462 396l4 11 11 4-11 4-4 11-4-11-11-4 11-4z"
              fill="#ffe08f"
              stroke="#3d485d"
              stroke-width="3"
              stroke-linejoin="round"
            />
          </g>

          <g class="rbt-arm-left">
            <path
              d="M214 316L178 358"
              fill="none"
              stroke="#3d485d"
              stroke-width="40"
              stroke-linecap="round"
            />
            <path
              d="M214 316L178 358"
              fill="none"
              stroke="url(#rbt-enamel-peach)"
              stroke-width="30"
              stroke-linecap="round"
            />
            <path
              d="M178 358L160 400"
              fill="none"
              stroke="#3d485d"
              stroke-width="38"
              stroke-linecap="round"
            />
            <path
              d="M178 358L160 400"
              fill="none"
              stroke="url(#rbt-enamel-cream)"
              stroke-width="28"
              stroke-linecap="round"
            />
            <circle
              cx="178"
              cy="358"
              r="21"
              fill="url(#rbt-enamel-butter)"
              stroke="#3d485d"
              stroke-width="4"
            />
            <circle cx="178" cy="358" r="6" fill="none" stroke="#3d485d" stroke-width="2.5" />
            <path
              d="M174 354l8 8M182 354l-8 8"
              stroke="#3d485d"
              stroke-width="2.4"
              stroke-linecap="round"
            />
            <circle
              cx="158"
              cy="414"
              r="24"
              fill="url(#rbt-enamel-cream)"
              stroke="#3d485d"
              stroke-width="4.5"
            />
            <circle
              cx="144"
              cy="404"
              r="11"
              fill="url(#rbt-enamel-cream)"
              stroke="#3d485d"
              stroke-width="4"
            />
            <path
              d="M150 420c8 4 16 4 23 0"
              fill="none"
              stroke="#3d485d"
              stroke-width="2.6"
              stroke-linecap="round"
              opacity=".45"
            />
            <circle cx="158" cy="406" r="4" fill="#ffb59e" />
          </g>

          <g class="rbt-arm-wave">
            <path
              d="M386 316L424 354"
              fill="none"
              stroke="#3d485d"
              stroke-width="40"
              stroke-linecap="round"
            />
            <path
              d="M386 316L424 354"
              fill="none"
              stroke="url(#rbt-enamel-peach)"
              stroke-width="30"
              stroke-linecap="round"
            />
            <path
              d="M424 354L440 396"
              fill="none"
              stroke="#3d485d"
              stroke-width="38"
              stroke-linecap="round"
            />
            <path
              d="M424 354L440 396"
              fill="none"
              stroke="url(#rbt-enamel-cream)"
              stroke-width="28"
              stroke-linecap="round"
            />
            <circle
              cx="424"
              cy="354"
              r="21"
              fill="url(#rbt-enamel-butter)"
              stroke="#3d485d"
              stroke-width="4"
            />
            <circle cx="424" cy="354" r="6" fill="none" stroke="#3d485d" stroke-width="2.5" />
            <path
              d="M420 350l8 8M428 350l-8 8"
              stroke="#3d485d"
              stroke-width="2.4"
              stroke-linecap="round"
            />
            <circle
              cx="441"
              cy="410"
              r="24"
              fill="url(#rbt-enamel-cream)"
              stroke="#3d485d"
              stroke-width="4.5"
            />
            <circle
              cx="454"
              cy="399"
              r="11"
              fill="url(#rbt-enamel-cream)"
              stroke="#3d485d"
              stroke-width="4"
            />
            <path
              d="M430 416c8 4 16 4 23 0"
              fill="none"
              stroke="#3d485d"
              stroke-width="2.6"
              stroke-linecap="round"
              opacity=".45"
            />
            <circle cx="441" cy="402" r="4" fill="#ffb59e" />
          </g>

          <path
            d="M268 450C262 470 258 488 256 508"
            fill="none"
            stroke="#3d485d"
            stroke-width="34"
            stroke-linecap="round"
          />
          <path
            d="M268 450C262 470 258 488 256 508"
            fill="none"
            stroke="url(#rbt-enamel-cream)"
            stroke-width="23"
            stroke-linecap="round"
          />
          <path
            d="M332 450C338 470 342 488 344 508"
            fill="none"
            stroke="#3d485d"
            stroke-width="34"
            stroke-linecap="round"
          />
          <path
            d="M332 450C338 470 342 488 344 508"
            fill="none"
            stroke="url(#rbt-enamel-cream)"
            stroke-width="23"
            stroke-linecap="round"
          />

          <g class="rbt-boots">
            <rect
              x="206"
              y="512"
              width="94"
              height="44"
              rx="19"
              fill="url(#rbt-boot)"
              stroke="#3d485d"
              stroke-width="4.5"
            />
            <rect
              x="300"
              y="512"
              width="94"
              height="44"
              rx="19"
              fill="url(#rbt-boot)"
              stroke="#3d485d"
              stroke-width="4.5"
            />
            <path
              d="M218 534H288M312 534H382"
              stroke="#fff6e7"
              stroke-width="4"
              stroke-linecap="round"
              opacity=".65"
            />
            <path
              d="M210 548c16 8 70 8 86 0M304 548c16 8 70 8 86 0"
              fill="none"
              stroke="#3d485d"
              stroke-width="3"
              stroke-linecap="round"
            />
            <circle cx="228" cy="524" r="4.5" fill="#ffe08f" stroke="#3d485d" stroke-width="2" />
            <circle cx="278" cy="524" r="4.5" fill="#ffe08f" stroke="#3d485d" stroke-width="2" />
            <circle cx="322" cy="524" r="4.5" fill="#ffe08f" stroke="#3d485d" stroke-width="2" />
            <circle cx="372" cy="524" r="4.5" fill="#ffe08f" stroke="#3d485d" stroke-width="2" />
          </g>

          <path
            d="M224 304Q224 278 252 278L348 278Q376 278 376 304L366 420Q364 442 342 442L258 442Q236 442 234 420Z"
            fill="url(#rbt-enamel-mint)"
            stroke="#3d485d"
            stroke-width="4.5"
            stroke-linejoin="round"
          />
          <path
            d="M238 300c0-10 8-16 20-16l24 0-8 152h-26c-8 0-13-5-14-13z"
            fill="#fffdf5"
            opacity=".24"
          />
          <path
            d="M366 326c2 30 0 72-8 104"
            fill="none"
            stroke="#3d485d"
            stroke-width="2.2"
            stroke-linecap="round"
            opacity=".22"
          />

          <path
            d="M258 306C244 286 226 282 216 294"
            fill="none"
            stroke="#3d485d"
            stroke-width="8.5"
            stroke-linecap="round"
            class={liveClass('rbt-wire wire-a', props.stage >= 1)}
          />
          <path
            d="M258 306C244 286 226 282 216 294"
            fill="none"
            stroke="#ff9580"
            stroke-width="4.5"
            stroke-linecap="round"
            class={liveClass('rbt-wire wire-a', props.stage >= 1)}
          />
          <path
            d="M300 304C300 288 296 278 290 270"
            fill="none"
            stroke="#3d485d"
            stroke-width="8.5"
            stroke-linecap="round"
            class={liveClass('rbt-wire wire-b', props.stage >= 2)}
          />
          <path
            d="M300 304C300 288 296 278 290 270"
            fill="none"
            stroke="#ffe08f"
            stroke-width="4.5"
            stroke-linecap="round"
            class={liveClass('rbt-wire wire-b', props.stage >= 2)}
          />
          <path
            d="M342 306C356 284 374 282 384 294"
            fill="none"
            stroke="#3d485d"
            stroke-width="8.5"
            stroke-linecap="round"
            class={liveClass('rbt-wire wire-c', props.stage >= 3)}
          />
          <path
            d="M342 306C356 284 374 282 384 294"
            fill="none"
            stroke="#cbb8ee"
            stroke-width="4.5"
            stroke-linecap="round"
            class={liveClass('rbt-wire wire-c', props.stage >= 3)}
          />
          <path
            d="M300 414C300 430 296 438 288 446"
            fill="none"
            stroke="#3d485d"
            stroke-width="8.5"
            stroke-linecap="round"
            class={liveClass('rbt-wire wire-d', props.stage >= 2)}
          />
          <path
            d="M300 414C300 430 296 438 288 446"
            fill="none"
            stroke="#b7e6d3"
            stroke-width="4.5"
            stroke-linecap="round"
            class={liveClass('rbt-wire wire-d', props.stage >= 2)}
          />

          <g class="rbt-chest">
            <rect
              x="244"
              y="302"
              width="112"
              height="112"
              rx="22"
              fill="#2f3d53"
              stroke="#3d485d"
              stroke-width="4.5"
            />
            <rect
              x="250"
              y="308"
              width="100"
              height="100"
              rx="17"
              fill="none"
              stroke="#7ae0c5"
              stroke-width="1.6"
              opacity=".32"
            />
            <path
              d="M254 330H274V346H286"
              fill="none"
              stroke="#8ef0d6"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
              class={liveClass('rbt-trace', props.stage >= 1)}
            />
            <path
              d="M346 330H326V338H314"
              fill="none"
              stroke="#ffe08f"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
              class={liveClass('rbt-trace', props.stage >= 2)}
            />
            <path
              d="M254 390H270V376H284"
              fill="none"
              stroke="#ff9580"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
              class={liveClass('rbt-trace', props.stage >= 2)}
            />
            <path
              d="M346 392H328V382H316"
              fill="none"
              stroke="#cbb8ee"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
              class={liveClass('rbt-trace', props.stage >= 3)}
            />
            <rect
              x="284"
              y="342"
              width="32"
              height="36"
              rx="6"
              fill="#c8efdf"
              stroke="#3d485d"
              stroke-width="2.6"
            />
            <path
              d="M284 350h-6M284 360h-6M284 370h-6M316 350h6M316 360h6M316 370h6"
              stroke="#3d485d"
              stroke-width="2"
              stroke-linecap="round"
            />
            <text
              x="300"
              y="364"
              text-anchor="middle"
              font-size="9.5"
              font-weight="800"
              fill="#3d485d"
              class="rbt-chip-text"
            >
              {props.gate ?? '?'}
            </text>
            <circle
              cx="272"
              cy="320"
              r="5.5"
              fill="#5f6d84"
              stroke="#3d485d"
              stroke-width="2"
              class={liveClass('rbt-led led-1', props.stage >= 1)}
            />
            <circle
              cx="300"
              cy="320"
              r="5.5"
              fill="#5f6d84"
              stroke="#3d485d"
              stroke-width="2"
              class={liveClass('rbt-led led-2', props.stage >= 2)}
            />
            <circle
              cx="328"
              cy="320"
              r="5.5"
              fill="#5f6d84"
              stroke="#3d485d"
              stroke-width="2"
              class={liveClass('rbt-led led-3', props.stage >= 3)}
            />
            <circle cx="254" cy="312" r="3.6" fill="#d7e1e8" stroke="#3d485d" stroke-width="1.8" />
            <circle cx="346" cy="312" r="3.6" fill="#d7e1e8" stroke="#3d485d" stroke-width="1.8" />
            <circle cx="254" cy="404" r="3.6" fill="#d7e1e8" stroke="#3d485d" stroke-width="1.8" />
            <circle cx="346" cy="404" r="3.6" fill="#d7e1e8" stroke="#3d485d" stroke-width="1.8" />
            <path
              d="M249 307l8 8M351 307l-8 8M249 409l8-8M351 409l-8-8"
              stroke="#3d485d"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </g>

          <g class="rbt-vent">
            <rect x="262" y="422" width="76" height="12" rx="6" fill="#4c5b70" opacity=".32" />
            <path
              d="M272 428H328M282 432H318"
              stroke="#fffdf5"
              stroke-width="2"
              stroke-linecap="round"
              opacity=".7"
            />
          </g>

          <rect
            x="242"
            y="438"
            width="116"
            height="24"
            rx="12"
            fill="url(#rbt-enamel-butter)"
            stroke="#3d485d"
            stroke-width="4"
          />
          <circle cx="262" cy="450" r="4" fill="#fff6e7" stroke="#3d485d" stroke-width="2" />
          <circle cx="338" cy="450" r="4" fill="#fff6e7" stroke="#3d485d" stroke-width="2" />
          <path d="M286 450h28" stroke="#3d485d" stroke-width="3" stroke-linecap="round" />

          <circle
            cx="213"
            cy="310"
            r="24"
            fill="url(#rbt-enamel-peach)"
            stroke="#3d485d"
            stroke-width="4.5"
          />
          <circle
            cx="387"
            cy="310"
            r="24"
            fill="url(#rbt-enamel-lilac)"
            stroke="#3d485d"
            stroke-width="4.5"
          />
          <circle cx="213" cy="310" r="7" fill="none" stroke="#3d485d" stroke-width="2.4" />
          <circle cx="387" cy="310" r="7" fill="none" stroke="#3d485d" stroke-width="2.4" />
          <path
            d="M209 306l8 8M217 306l-8 8M383 306l8 8M391 306l-8 8"
            stroke="#3d485d"
            stroke-width="2.2"
            stroke-linecap="round"
          />

          <rect
            x="268"
            y="250"
            width="64"
            height="32"
            rx="13"
            fill="url(#rbt-metal)"
            stroke="#3d485d"
            stroke-width="4"
          />
          <path
            d="M274 260h52M274 268h52"
            stroke="#516474"
            stroke-width="2.2"
            stroke-linecap="round"
            opacity=".55"
          />
          <circle cx="282" cy="274" r="3" fill="#3d485d" opacity=".6" />
          <circle cx="318" cy="274" r="3" fill="#3d485d" opacity=".6" />

          <g class="rbt-antenna">
            <path
              d="M300 78V64M300 64l-8-6M300 64l8-6M292 58l8-6 8 6"
              fill="none"
              stroke="#3d485d"
              stroke-width="4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <circle cx="300" cy="42" r="28" fill="#ffe08f" opacity=".35" class="rbt-bulb-glow" />
            <circle
              cx="300"
              cy="42"
              r="14"
              fill="url(#rbt-bulb)"
              stroke="#3d485d"
              stroke-width="4"
            />
            <circle cx="296" cy="38" r="4" fill="#fffdf5" opacity=".85" />
          </g>

          <g class="rbt-head">
            <rect
              x="184"
              y="92"
              width="232"
              height="164"
              rx="62"
              fill="url(#rbt-enamel-cream)"
              stroke="#3d485d"
              stroke-width="4.5"
            />
            <path
              d="M208 118c20-18 62-22 96-20"
              fill="none"
              stroke="#fffdf5"
              stroke-width="6"
              stroke-linecap="round"
              opacity=".65"
            />
            <path
              d="M210 236c36 10 116 10 180 0"
              fill="none"
              stroke="#e0a98a"
              stroke-width="2.4"
              stroke-linecap="round"
              opacity=".3"
            />
            <circle
              cx="174"
              cy="172"
              r="26"
              fill="url(#rbt-enamel-peach)"
              stroke="#3d485d"
              stroke-width="4.5"
            />
            <circle
              cx="426"
              cy="172"
              r="26"
              fill="url(#rbt-enamel-lilac)"
              stroke="#3d485d"
              stroke-width="4.5"
            />
            <circle cx="174" cy="172" r="10" fill="#fff6e7" stroke="#3d485d" stroke-width="2.6" />
            <circle cx="426" cy="172" r="10" fill="#fff6e7" stroke="#3d485d" stroke-width="2.6" />
            <path
              d="M168 172h12M420 172h12"
              stroke="#3d485d"
              stroke-width="2.4"
              stroke-linecap="round"
            />
            <circle cx="210" cy="116" r="5" fill="#d7e1e8" stroke="#3d485d" stroke-width="2.2" />
            <circle cx="390" cy="116" r="5" fill="#d7e1e8" stroke="#3d485d" stroke-width="2.2" />
            <circle cx="204" cy="232" r="5" fill="#d7e1e8" stroke="#3d485d" stroke-width="2.2" />
            <circle cx="396" cy="232" r="5" fill="#d7e1e8" stroke="#3d485d" stroke-width="2.2" />
            <path
              d="M205 111l10 10M395 111l-10 10M199 227l10 10M401 227l-10 10"
              stroke="#3d485d"
              stroke-width="1.8"
              stroke-linecap="round"
            />

            <rect
              x="210"
              y="124"
              width="180"
              height="112"
              rx="40"
              fill="url(#rbt-screen)"
              stroke="#3d485d"
              stroke-width="4.5"
            />
            <path
              d="M230 136c34-8 94-8 128 0"
              fill="none"
              stroke="#fffdf5"
              stroke-width="3"
              stroke-linecap="round"
              opacity=".2"
            />
            <path
              d="M232 156l42-38M264 164l32-29"
              stroke="#fffdf5"
              stroke-width="2"
              stroke-linecap="round"
              opacity=".07"
            />

            <g class="rbt-eyes-open">
              <g class="rbt-eye eye-left">
                <ellipse
                  cx="262"
                  cy="172"
                  rx="22"
                  ry="26"
                  fill="#fff8ea"
                  stroke="#1e2738"
                  stroke-width="3"
                />
                <circle cx="265" cy="176" r="11" fill="#33425d" />
                <circle cx="261" cy="170" r="4" fill="#fffdf5" />
                <circle cx="270" cy="181" r="2.2" fill="#9fe3ce" />
              </g>
              <g class="rbt-eye eye-right">
                <ellipse
                  cx="338"
                  cy="172"
                  rx="22"
                  ry="26"
                  fill="#fff8ea"
                  stroke="#1e2738"
                  stroke-width="3"
                />
                <circle cx="341" cy="176" r="11" fill="#33425d" />
                <circle cx="337" cy="170" r="4" fill="#fffdf5" />
                <circle cx="346" cy="181" r="2.2" fill="#9fe3ce" />
              </g>
              <g class="rbt-eye-sparkle" aria-hidden="true">
                <path d="M248 150l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#ffe08f" />
                <path d="M350 198l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffb59e" />
              </g>
            </g>
            <g class="rbt-eyes-closed">
              <path
                d="M240 174q22 16 44 0"
                fill="none"
                stroke="#c8d4e3"
                stroke-width="4.5"
                stroke-linecap="round"
              />
              <path
                d="M316 174q22 16 44 0"
                fill="none"
                stroke="#c8d4e3"
                stroke-width="4.5"
                stroke-linecap="round"
              />
            </g>

            <circle cx="228" cy="207" r="10" fill="#ff9580" class="rbt-cheek" />
            <circle cx="372" cy="207" r="10" fill="#ff9580" class="rbt-cheek" />
            <path
              class="rbt-mouth rbt-mouth-rest"
              d="M286 212q14 5 28 0"
              fill="none"
              stroke="#fff8ea"
              stroke-width="4.5"
              stroke-linecap="round"
            />
            <path
              class="rbt-mouth rbt-mouth-smile"
              d="M279 207q21 24 42 0"
              fill="none"
              stroke="#fff8ea"
              stroke-width="5"
              stroke-linecap="round"
            />
            <path
              class="rbt-mouth rbt-mouth-joy"
              d="M278 205q22-4 44 0q-3 27-22 27t-22-27z"
              fill="#ffb59e"
              stroke="#fff8ea"
              stroke-width="4"
              stroke-linejoin="round"
            />
          </g>

          <g class="rbt-stars-win" aria-hidden="true">
            <path
              d="M128 92l5 13 13 5-13 5-5 13-5-13-13-5 13-5z"
              fill="#ffe08f"
              stroke="#3d485d"
              stroke-width="2.6"
            />
            <path
              d="M490 88l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"
              fill="#ffb59e"
              stroke="#3d485d"
              stroke-width="2.6"
            />
            <path
              d="M482 300l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"
              fill="#cbb8ee"
              stroke="#3d485d"
              stroke-width="2.6"
            />
          </g>
        </g>
        <rect
          x="14"
          y="14"
          width="572"
          height="592"
          rx="42"
          filter="url(#rbt-grain)"
          opacity=".045"
        />
      </svg>
    </div>
  );
}
`;export{e as default};