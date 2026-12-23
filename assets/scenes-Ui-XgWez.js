var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { SceneId } from './data';

const spread = (count: number, seed: number) => {
  let state = seed;
  const next = (): number => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
  return Array.from({ length: count }, () => ({ a: next(), b: next(), c: next(), d: next() }));
};

const Stars = (props: {
  readonly count: number;
  readonly seed: number;
  readonly low: number;
  readonly fill: string;
}): JSX.Element => (
  <g fill={props.fill}>
    <For each={spread(props.count, props.seed)}>
      {(star) => (
        <circle
          cx={(star.a * 1010 - 20).toFixed(1)}
          cy={(star.b * props.low).toFixed(1)}
          r={(0.5 + star.c * star.c * 1.7).toFixed(2)}
          opacity={(0.35 + star.d * 0.65).toFixed(2)}
        />
      )}
    </For>
  </g>
);

const Fade = (props: {
  readonly id: string;
  readonly stops: readonly (readonly [number, string, number?])[];
  readonly across?: boolean;
}): JSX.Element => (
  <linearGradient
    id={props.id}
    x1="0"
    y1="0"
    x2={props.across ? '1' : '0'}
    y2={props.across ? '0' : '1'}
  >
    <For each={props.stops}>
      {([at, color, opacity]) => (
        <stop offset={at} stop-color={color} stop-opacity={opacity ?? 1} />
      )}
    </For>
  </linearGradient>
);

const Glow = (props: {
  readonly id: string;
  readonly color: string;
  readonly power?: number;
}): JSX.Element => (
  <radialGradient id={props.id}>
    <stop offset="0" stop-color={props.color} stop-opacity={props.power ?? 0.8} />
    <stop offset="0.45" stop-color={props.color} stop-opacity={(props.power ?? 0.8) * 0.3} />
    <stop offset="1" stop-color={props.color} stop-opacity="0" />
  </radialGradient>
);

type Layers = readonly (() => JSX.Element)[];

const salt: Layers = [
  () => (
    <>
      <Fade
        id="salt-sky"
        stops={[
          [0, '#04191f'],
          [0.4, '#0d4750'],
          [0.64, '#4fa3a0'],
          [0.72, '#d9efe0'],
        ]}
      />
      <Glow id="salt-halo" color="#eafff2" power={0.75} />
      <rect x="-40" y="-40" width="1050" height="770" fill="url(#salt-sky)" />
      <Stars count={90} seed={41} low={300} fill="#eafff6" />
      <circle cx="694" cy="214" r="300" fill="url(#salt-halo)" />
    </>
  ),
  () => (
    <>
      <Fade
        id="salt-disc"
        stops={[
          [0, '#fffdf0'],
          [1, '#bfe3d4'],
        ]}
      />
      <clipPath id="salt-clip">
        <circle cx="694" cy="214" r="148" />
      </clipPath>
      <circle cx="694" cy="214" r="148" fill="url(#salt-disc)" />
      <g clip-path="url(#salt-clip)" fill="#8fc4b6" opacity="0.55">
        <path d="M596 148C640 116 706 124 716 158C724 190 668 188 654 214C638 244 586 236 574 206C566 184 576 162 596 148Z" />
        <path d="M744 236C784 218 832 238 826 272C818 312 758 332 728 306C706 286 716 248 744 236Z" />
        <circle cx="760" cy="132" r="21" />
        <circle cx="794" cy="166" r="10" />
        <circle cx="650" cy="292" r="25" />
        <circle cx="700" cy="250" r="9" />
      </g>
      <g clip-path="url(#salt-clip)" fill="none" stroke="#fffef6" stroke-width="2.4" opacity="0.7">
        <circle cx="761" cy="133" r="21" />
        <circle cx="651" cy="293" r="25" />
      </g>
    </>
  ),
  () => (
    <>
      <path
        d="M-40 412L40 372L92 392L168 340L236 384L300 362L372 398L430 384L486 402L640 398L744 388L800 360L852 382L910 352L1010 396V470H-40Z"
        fill="#2c7a7c"
      />
      <path
        d="M-40 424L70 396L150 408L250 384L352 414L486 404L700 408L812 390L900 402L1010 386V480H-40Z"
        fill="#16565d"
      />
    </>
  ),
  () => (
    <>
      <Fade
        id="salt-flat"
        stops={[
          [0, '#e9f7e9'],
          [0.12, '#a5d3c9'],
          [0.5, '#2f7479'],
          [1, '#062026'],
        ]}
      />
      <Fade
        id="salt-path"
        stops={[
          [0, '#ffffff', 0.95],
          [1, '#ffffff', 0],
        ]}
      />
      <rect x="-40" y="410" width="1050" height="330" fill="url(#salt-flat)" />
      <path d="M560 410H828L930 690H470Z" fill="url(#salt-path)" opacity="0.5" />
      <g fill="none" stroke="#f4fff6" stroke-opacity="0.5" stroke-width="1.6">
        <path d="M-40 436L120 428L210 440L360 426L470 438L610 424L720 438L860 426L1010 438" />
        <path d="M120 428L70 466L-40 480M210 440L270 474L190 520M360 426L420 466L270 474M470 438L420 466L520 500M610 424L640 460L520 500M720 438L640 460L700 510M860 426L820 470L700 510M820 470L930 500L1010 482M70 466L190 520L100 580M520 500L480 570L190 520M700 510L740 590L480 570M930 500L900 588L740 590" />
      </g>
      <ellipse cx="694" cy="446" rx="112" ry="7" fill="#fff" opacity="0.8" />
      <ellipse cx="700" cy="466" rx="74" ry="4" fill="#fff" opacity="0.6" />
      <ellipse cx="690" cy="484" rx="92" ry="3" fill="#fff" opacity="0.4" />
    </>
  ),
  () => (
    <>
      <Glow id="salt-lamp" color="#ffb84d" power={0.95} />
      <circle cx="634" cy="406" r="74" fill="url(#salt-lamp)" />
      <path d="M590 455L520 520L560 524L606 456Z" fill="#052026" opacity="0.4" />
      <g fill="#04161b">
        <path d="M586 456L590 386Q590 366 602 362Q616 366 617 386L620 456H608L604 420L598 456Z" />
        <circle cx="603" cy="352" r="10.5" />
        <path d="M589 352Q603 328 617 352Q604 344 589 352Z" />
        <path d="M614 376L634 388L632 393L611 385Z" />
        <path d="M586 382Q572 408 576 440L590 436Z" />
      </g>
      <path d="M633 390V396" stroke="#04161b" stroke-width="2" />
      <rect
        x="628"
        y="396"
        width="11"
        height="15"
        rx="2"
        fill="#ffe6a3"
        stroke="#04161b"
        stroke-width="2"
      />
    </>
  ),
];

const Crane = (props: { readonly at: string }): JSX.Element => (
  <g transform={props.at} stroke-linecap="square">
    <path
      d="M0 0L14 -150H44L58 0M6 -62H52M10 -104H48M4 -30L52 -62M8 -62L50 -104M50 -62L10 -104M-96 -158H112M44 -158L36 -206L20 -158M36 -206L-92 -158M36 -206L108 -158M-70 -158V-104M98 -158V-140"
      fill="none"
      stroke="currentColor"
      stroke-width="6"
    />
    <path d="M-86 -104H-52V-88H-86ZM18 -158H44V-134H18ZM88 -158H114V-134H88Z" fill="currentColor" />
  </g>
);

const copper: Layers = [
  () => (
    <>
      <Fade
        id="copper-sky"
        stops={[
          [0, '#33133f'],
          [0.26, '#8d2a45'],
          [0.47, '#ee6a35'],
          [0.62, '#ffc766'],
        ]}
      />
      <Glow id="copper-halo" color="#fff0b8" power={0.95} />
      <rect x="-40" y="-40" width="1050" height="770" fill="url(#copper-sky)" />
      <g fill="#ff9a5a" opacity="0.55">
        <path d="M420 96H700Q724 96 724 106T700 116H560Q540 116 540 126H380Q356 126 356 116T380 106H420Z" />
        <path d="M720 172H1010V190H830Q816 190 816 200H690Q672 200 672 190T690 180H720Z" />
        <path d="M-40 150H180Q200 150 200 160T180 170H70Q56 170 56 180H-40Z" />
      </g>
      <circle cx="634" cy="330" r="280" fill="url(#copper-halo)" />
      <circle cx="634" cy="330" r="84" fill="#fff3c4" />
    </>
  ),
  () => (
    <g fill="#b3413a">
      <path d="M-40 400V360H30V336H62V360H120V320H150V300H166V320H190V366H260V344H330V372H420V352H456V372H520V400Z" />
      <path d="M740 400V366H800V340H836V322H852V340H880V366H950V348H1010V400Z" />
      <path d="M156 300V276M845 322V290" stroke="#b3413a" stroke-width="3" />
    </g>
  ),
  () => (
    <g color="#4c1732">
      <Crane at="translate(824 404) scale(1.12)" />
      <Crane at="translate(440 404) scale(.82)" />
      <path d="M-40 404H1010V416H-40Z" fill="#4c1732" />
      <g fill="#4c1732">
        <path d="M322 404L330 268H350L358 404ZM324 262H356V268H324ZM330 240H350V262H330ZM326 240L340 224L354 240Z" />
        <rect x="900" y="376" width="38" height="28" />
        <rect x="942" y="376" width="38" height="28" />
        <rect x="918" y="346" width="38" height="28" />
      </g>
      <rect x="334" y="245" width="12" height="12" fill="#fff3c4" />
      <path d="M340 251L120 214V288Z" fill="#fff3c4" opacity="0.28" />
    </g>
  ),
  () => (
    <>
      <Fade
        id="copper-sea"
        stops={[
          [0, '#f7934c'],
          [0.18, '#a83a45'],
          [0.6, '#3c1534'],
          [1, '#180a1c'],
        ]}
      />
      <rect x="-40" y="412" width="1050" height="330" fill="url(#copper-sea)" />
      <g fill="#ffe6a0">
        <For each={spread(38, 77)}>
          {(glint, index) => {
            const y = 420 + index() * 5.4;
            const reach = 40 + index() * 4.6;
            return (
              <rect
                x={(634 - reach + glint.a * reach * 1.5).toFixed(1)}
                y={y.toFixed(1)}
                width={(18 + glint.b * 74).toFixed(1)}
                height={(1.6 + glint.c * 2.4).toFixed(1)}
                rx="1.5"
                opacity={(0.9 - index() * 0.018).toFixed(2)}
              />
            );
          }}
        </For>
      </g>
    </>
  ),
  () => (
    <>
      <g fill="#230c20">
        <path d="M500 424H728L712 466Q706 474 694 474H530Q514 474 508 458Z" />
        <path d="M548 424V388H640V424ZM562 388V358H620V388ZM650 424V366H680V424Z" />
        <path d="M590 358V312M590 326L516 422M590 320L726 422" stroke="#230c20" stroke-width="3" />
      </g>
      <path d="M650 376H680V388H650ZM506 436H722L719 443H508Z" fill="#ff6f3c" />
      <g fill="#ffe6a0">
        <rect x="568" y="365" width="15" height="13" />
        <rect x="590" y="365" width="15" height="13" />
        <rect x="560" y="398" width="13" height="13" rx="6" />
        <rect x="584" y="398" width="13" height="13" rx="6" />
        <rect x="608" y="398" width="13" height="13" rx="6" />
      </g>
      <g fill="#7b2b40" opacity="0.8">
        <circle cx="672" cy="350" r="12" />
        <circle cx="690" cy="332" r="17" />
        <circle cx="716" cy="314" r="22" />
        <circle cx="750" cy="300" r="26" />
      </g>
      <g fill="none" stroke="#33133f" stroke-width="3" stroke-linecap="round">
        <path d="M500 226Q510 216 518 226Q526 216 536 226M556 198Q564 190 571 198Q578 190 586 198M468 262Q474 256 480 262Q486 256 492 262" />
      </g>
    </>
  ),
];

const bakery: Layers = [
  () => (
    <>
      <Fade
        id="bake-sky"
        stops={[
          [0, '#12082e'],
          [0.5, '#3b1562'],
          [0.75, '#a02a7c'],
        ]}
      />
      <rect x="-40" y="-40" width="1050" height="770" fill="url(#bake-sky)" />
      <Stars count={70} seed={19} low={240} fill="#ffd9f3" />
      <path d="M356 74A44 44 0 1 0 392 142A36 36 0 1 1 356 74Z" fill="#ffd9f3" />
    </>
  ),
  () => (
    <>
      <g fill="#2a1050">
        <path d="M-40 460V210L30 160L96 210V246H190V180H214V150H232V180H290V260H340V460Z" />
        <path d="M842 460V130L900 84L958 130V170H1010V460Z" />
        <path d="M330 460V230L390 184L450 230V460Z" />
      </g>
      <g fill="#ff9ecb" opacity="0.7">
        <rect x="24" y="236" width="18" height="26" />
        <rect x="120" y="282" width="16" height="24" />
        <rect x="380" y="256" width="18" height="26" />
        <rect x="892" y="170" width="18" height="28" />
        <rect x="240" y="216" width="16" height="22" />
      </g>
    </>
  ),
  () => (
    <>
      <Fade
        id="bake-window"
        stops={[
          [0, '#fff2b3'],
          [1, '#ffab3d'],
        ]}
      />
      <path d="M470 440V118H506V92H838V118H874V440Z" fill="#5b1a6b" />
      <path d="M458 104H886V122H458ZM496 82H848V96H496Z" fill="#7a2486" />
      <g fill="#2a1050">
        <rect x="516" y="140" width="52" height="64" rx="26" />
        <rect x="776" y="140" width="52" height="64" rx="26" />
      </g>
      <rect x="646" y="140" width="52" height="64" rx="26" fill="#ffcf6b" />
      <path d="M672 140V204M646 172H698" stroke="#5b1a6b" stroke-width="4" />
      <rect x="494" y="262" width="226" height="138" fill="url(#bake-window)" />
      <path d="M744 440V262H850V440Z" fill="#8d2a5f" />
      <rect x="760" y="278" width="74" height="86" fill="url(#bake-window)" />
      <circle cx="764" cy="386" r="5" fill="#ffd98a" />
      <path d="M494 350H720V358H494ZM494 304H600V310H494Z" fill="#a04a24" />
      <g fill="#b8561f">
        <ellipse cx="528" cy="340" rx="24" ry="11" />
        <ellipse cx="582" cy="340" rx="24" ry="11" />
        <ellipse cx="516" cy="298" rx="15" ry="7" />
        <ellipse cx="550" cy="298" rx="15" ry="7" />
        <path d="M626 350V328Q626 314 640 314Q654 314 654 328V350ZM664 350V322Q664 308 678 308Q692 308 692 322V350Z" />
      </g>
      <path
        d="M514 336L522 344M528 333L536 341M568 336L576 344M582 333L590 341"
        stroke="#ffe3a0"
        stroke-width="3"
        stroke-linecap="round"
      />
      <g fill="#4a1238">
        <circle cx="650" cy="282" r="12" />
        <path d="M630 312Q632 292 650 292Q668 292 670 312Z" />
        <path d="M636 276Q634 260 650 261Q667 260 664 276Z" fill="#fff" />
      </g>
      <path d="M480 262H734L752 234H462Z" fill="#ff5d8f" />
      <path
        d="M462 234H503L508 262H480ZM545 234H586L582 262H545ZM628 234H669L657 262H619ZM711 234H752L734 262H694Z"
        fill="#fff0f6"
      />
    </>
  ),
  () => (
    <>
      <Glow id="bake-spill" color="#ffb648" power={0.85} />
      <Fade
        id="bake-road"
        stops={[
          [0, '#4b1a5e'],
          [0.4, '#21103f'],
          [1, '#0a0618'],
        ]}
      />
      <rect x="-40" y="436" width="1050" height="300" fill="url(#bake-road)" />
      <ellipse cx="620" cy="444" rx="290" ry="70" fill="url(#bake-spill)" />
      <path d="M-40 434H1010V444H-40Z" fill="#7a2486" />
      <path d="M494 456H720L770 540H440ZM760 456H834L880 520H770Z" fill="#ffc663" opacity="0.22" />
    </>
  ),
  () => (
    <>
      <Glow id="bake-lamp" color="#ffd98a" power={0.8} />
      <circle cx="930" cy="222" r="120" fill="url(#bake-lamp)" />
      <path d="M926 470V240H934V470ZM914 470H946V460H914Z" fill="#12082e" />
      <path d="M914 210H946L940 240H920Z" fill="#fff0c0" />
      <path d="M910 210L930 194L950 210Z" fill="#12082e" />
      <g fill="none" stroke="#ffe9f4" stroke-width="7" stroke-linecap="round" opacity="0.5">
        <path d="M790 88C770 62 812 48 794 22C780 0 806 -10 800 -30" />
        <path d="M814 88C800 70 830 56 818 36" />
      </g>
      <g fill="#fff">
        <For each={spread(64, 305)}>
          {(flake) => (
            <circle
              cx={(flake.a * 990 - 10).toFixed(1)}
              cy={(flake.b * 470).toFixed(1)}
              r={(1 + flake.c * 2.6).toFixed(1)}
              opacity={(0.3 + flake.d * 0.6).toFixed(2)}
            />
          )}
        </For>
      </g>
    </>
  ),
];

const DECKS = Array.from({ length: 9 }, (_, index) => 0.09 * 1.48 ** index);

const lift: Layers = [
  () => (
    <>
      <Glow id="lift-core" color="#f3ffb8" power={1} />
      <rect x="-40" y="-40" width="1050" height="770" fill="#04140d" />
      <circle cx="690" cy="196" r="260" fill="url(#lift-core)" />
    </>
  ),
  () => (
    <g transform="translate(690 196)">
      <For each={DECKS}>
        {(scale, index) => (
          <g transform={\`scale(\${scale.toFixed(3)})\`} opacity={(0.3 + index() * 0.09).toFixed(2)}>
            <path
              d="M-300 -260H300V260H-300ZM-262 -222V222H262V-222Z"
              fill={index() % 2 === 0 ? '#0f5a3c' : '#0a3d2b'}
              fill-rule="evenodd"
            />
            <path d="M-262 -222H262V-212H-262Z" fill="#d9ff7a" opacity="0.85" />
            <path d="M-300 60H-262V120H-300ZM262 -120H300V-60H262Z" fill="#ff5a3c" />
          </g>
        )}
      </For>
    </g>
  ),
  () => (
    <g stroke="#02100a" stroke-width="5">
      <path d="M672 180L250 -40M708 180L1010 -60M672 212L200 740M708 212L1010 560" />
      <path d="M684 178L560 -40M696 178L800 -40" stroke="#c9d6b8" stroke-width="2.5" />
    </g>
  ),
  () => (
    <>
      <Fade
        id="lift-car"
        stops={[
          [0, '#f8ffd0'],
          [1, '#8fc25a'],
        ]}
      />
      <path d="M570 392L604 170H776L810 392Z" fill="#02100a" />
      <path d="M590 380L618 184H762L790 380Z" fill="url(#lift-car)" />
      <path d="M690 184V380" stroke="#4d7a35" stroke-width="3" />
      <path d="M618 184H762L766 208H614Z" fill="#02100a" />
      <g
        fill="#ff5a3c"
        font-family="monospace"
        font-size="21"
        font-weight="700"
        text-anchor="middle"
      >
        <text x="690" y="203">
          41
        </text>
      </g>
      <g fill="#02100a">
        <circle cx="690" cy="264" r="13" />
        <path d="M668 380L671 306Q672 282 690 282Q708 282 709 306L712 380H696L691 338L685 380Z" />
        <path d="M711 330H730V356H711Z" />
        <path d="M714 330V324H727V330" fill="none" stroke="#02100a" stroke-width="3" />
      </g>
      <path d="M560 392H820V408H560Z" fill="#0c4a31" />
    </>
  ),
  () => (
    <g fill="#02100a">
      <path d="M-40 -40H60L20 740H-40Z" />
      <path d="M1010 -40H946L964 740H1010Z" />
      <path d="M940 120H1010V132H944ZM946 300H1010V312H950Z" />
    </g>
  ),
];

const STRIPES = [
  'M690 60Q704 92 690 128Q676 92 690 60Z',
  'M646 70Q668 96 662 128Q640 104 646 70Z',
  'M734 70Q712 96 718 128Q740 104 734 70Z',
  'M560 190Q602 192 626 212Q586 218 560 190Z',
  'M820 190Q778 192 754 212Q794 218 820 190Z',
  'M556 236Q600 232 624 246Q588 258 556 236Z',
  'M824 236Q780 232 756 246Q792 258 824 236Z',
  'M572 284Q606 272 632 278Q606 300 572 284Z',
  'M808 284Q774 272 748 278Q774 300 808 284Z',
];

const Leaves = (props: { readonly at: string; readonly fill: string }): JSX.Element => (
  <g transform={props.at} fill={props.fill}>
    <rect x="-9" y="-60" width="18" height="860" />
    <path
      d="M-12 90H12V96H-12ZM-12 270H12V276H-12ZM-12 420H12V426H-12Z"
      fill="#11060a"
      opacity="0.5"
    />
    <path d="M6 92Q90 60 150 112Q74 120 6 92ZM-6 272Q-86 226 -150 276Q-72 300 -6 272ZM6 272Q70 268 112 322Q44 318 6 272ZM-6 92Q-60 40 -112 64Q-66 104 -6 92Z" />
  </g>
);

const tigers: Layers = [
  () => (
    <>
      <rect x="-40" y="-40" width="1050" height="770" fill="#f3dfbd" />
      <circle cx="690" cy="206" r="236" fill="#e4351f" />
      <g fill="none" stroke="#c22514" stroke-width="2.5">
        <For each={[210, 186, 162]}>{(r) => <circle cx="690" cy="206" r={r} />}</For>
      </g>
    </>
  ),
  () => (
    <>
      <Leaves at="translate(486 -20) rotate(5) scale(.82)" fill="#c98d3a" />
      <Leaves at="translate(932 0) rotate(-6) scale(.9)" fill="#c98d3a" />
      <path d="M-40 420Q120 330 300 400T620 396T1010 380V760H-40Z" fill="#e0a94e" />
    </>
  ),
  () => (
    <>
      <g opacity="0.3" transform="translate(9 14)">
        <path
          d="M556 60L620 78Q690 40 760 78L824 60L828 150Q856 250 784 320L690 396L596 320Q524 250 552 150Z"
          fill="#11060a"
        />
      </g>
      <path
        d="M556 60L620 78Q690 40 760 78L824 60L828 150Q856 250 784 320L690 396L596 320Q524 250 552 150Z"
        fill="#ff8a1f"
      />
      <path d="M690 58V396L596 320Q524 250 552 150L556 60L620 78Q652 58 690 58Z" fill="#ffa23f" />
      <path d="M574 82L612 94L578 132ZM806 82L768 94L802 132Z" fill="#11060a" />
      <path d="M690 210L742 258Q762 306 734 336L690 372L646 336Q618 306 638 258Z" fill="#fff4dd" />
      <path d="M690 210V372L734 336Q762 306 742 258Z" fill="#ecd6ae" />
      <g fill="#11060a">
        <For each={STRIPES}>{(path) => <path d={path} />}</For>
        <path d="M660 266H720L690 298Z" />
        <path d="M687 296H693V322L726 336L690 344L654 336L687 322Z" />
      </g>
      <path
        d="M602 168L664 186L650 206Q620 208 602 168ZM778 168L716 186L730 206Q760 208 778 168Z"
        fill="#fff27a"
      />
      <path d="M632 178L648 184L642 203L632 199ZM748 178L732 184L738 203L748 199Z" fill="#11060a" />
      <g stroke="#11060a" stroke-width="2.5" stroke-linecap="round">
        <path d="M644 306L540 296M644 316L548 332M736 306L840 296M736 316L832 332" />
      </g>
    </>
  ),
  () => (
    <>
      <path d="M-40 470Q160 380 350 446T700 430T1010 440V760H-40Z" fill="#a81f16" />
      <path d="M-40 500Q180 440 400 486T1010 470V760H-40Z" fill="#5c0f12" />
      <path d="M-40 556Q240 500 520 540T1010 530V760H-40Z" fill="#22070b" />
    </>
  ),
  () => (
    <>
      <Leaves at="translate(410 40) rotate(-7) scale(1.1)" fill="#22070b" />
      <Leaves at="translate(968 60) rotate(4) scale(1.2)" fill="#22070b" />
    </>
  ),
];

const choir: Layers = [
  () => (
    <>
      <Fade
        id="choir-sky"
        stops={[
          [0, '#070b2e'],
          [0.6, '#1c2f8f'],
          [1, '#0a1138'],
        ]}
      />
      <Glow id="choir-cloud" color="#7d5cff" power={0.7} />
      <Glow id="choir-cloud-2" color="#38d0ff" power={0.5} />
      <rect x="-40" y="-40" width="1050" height="770" fill="url(#choir-sky)" />
      <ellipse cx="400" cy="120" rx="400" ry="170" fill="url(#choir-cloud)" />
      <ellipse cx="840" cy="370" rx="340" ry="190" fill="url(#choir-cloud-2)" />
      <Stars count={170} seed={8} low={560} fill="#e6ecff" />
    </>
  ),
  () => (
    <>
      <Fade
        id="choir-globe"
        across
        stops={[
          [0, '#ffe1b0'],
          [0.4, '#ff8f8a'],
          [0.8, '#8c3a9c'],
          [1, '#2b1a66'],
        ]}
      />
      <Fade
        id="choir-ring"
        across
        stops={[
          [0, '#ffe9c4'],
          [0.5, '#c7a7ff'],
          [1, '#6a7bff', 0.5],
        ]}
      />
      <clipPath id="choir-clip">
        <circle cx="692" cy="196" r="138" />
      </clipPath>
      <clipPath id="choir-front">
        <path d="M300 -200L1200 120V600H200V180Z" transform="translate(-20 34)" />
      </clipPath>
      <g transform="rotate(-19 692 196)" fill="none" stroke="url(#choir-ring)">
        <ellipse cx="692" cy="196" rx="246" ry="54" stroke-width="20" />
        <ellipse cx="692" cy="196" rx="216" ry="45" stroke-width="7" opacity="0.7" />
      </g>
      <circle cx="692" cy="196" r="138" fill="url(#choir-globe)" />
      <g clip-path="url(#choir-clip)" transform="rotate(-19 692 196)" opacity="0.4">
        <path
          d="M520 118Q692 142 870 114V134Q692 160 520 138ZM520 178Q692 204 870 176V212Q692 236 520 214ZM520 256Q692 278 870 250V264Q692 290 520 270Z"
          fill="#fff0d0"
        />
        <ellipse cx="628" cy="236" rx="30" ry="12" fill="#c23f6b" />
      </g>
      <g transform="rotate(-19 692 196)" fill="none" stroke="url(#choir-ring)">
        <path d="M446 196A246 54 0 0 0 938 196" stroke-width="20" />
        <path d="M476 196A216 45 0 0 0 908 196" stroke-width="7" opacity="0.7" />
      </g>
    </>
  ),
  () => (
    <g fill="#d5dcff">
      <For each={spread(46, 91)}>
        {(rock) => {
          const x = rock.a * 640 + 380;
          return (
            <path
              transform={\`translate(\${x.toFixed(1)} \${(420 - (x - 380) * 0.33 + rock.b * 44).toFixed(1)}) rotate(\${(rock.c * 90).toFixed(0)}) scale(\${(0.25 + rock.d * rock.d * 1.2).toFixed(2)})\`}
              d="M-8 -3L-2 -8L7 -5L9 3L1 8L-7 5Z"
              opacity={(0.5 + rock.c * 0.5).toFixed(2)}
            />
          );
        }}
      </For>
    </g>
  ),
  () => (
    <g>
      <path d="M-40 470Q300 380 620 440T1010 410V760H-40Z" fill="#141a55" />
      <path d="M-40 520Q260 440 560 486T1010 470V760H-40Z" fill="#0b0f38" />
      <For each={spread(9, 12)}>
        {(_singer, index) => {
          const x = 520 + index() * 44;
          const y = 445 - Math.sin((index() / 8) * Math.PI) * 13;
          return (
            <g transform={\`translate(\${x} \${y.toFixed(1)}) scale(\${index() === 4 ? 1.25 : 1})\`}>
              <path d="M-13 14L-9 -22Q0 -32 9 -22L13 14Z" fill="#fff5e4" />
              <path d="M0 -29Q5 -28 9 -22L13 14H0Z" fill="#b9b3ea" />
              <circle cy="-37" r="10" fill="#ffd27a" />
              <circle cy="-37" r="10" fill="none" stroke="#fff" stroke-width="2.5" />
              <circle cx="0" cy="-34" r="2.6" fill="#7c2d58" />
            </g>
          );
        }}
      </For>
    </g>
  ),
  () => (
    <g fill="none" stroke="#ffe9c4" stroke-width="2" opacity="0.55">
      <For each={[46, 78, 112, 148]}>
        {(r) => (
          <path d={\`M\${696 - r} \${396 - r * 0.25}A\${r} \${r} 0 0 1 \${696 + r} \${396 - r * 0.25}\`} />
        )}
      </For>
    </g>
  ),
];

const SCENES: Readonly<Record<SceneId, Layers>> = { salt, copper, bakery, lift, tigers, choir };

export function SceneSheet(): JSX.Element {
  return (
    <svg class="reel-sheet" aria-hidden="true" width="0" height="0">
      <For each={Object.entries(SCENES)}>
        {([id, layers]) => (
          <For each={layers}>
            {(Layer, index) => (
              <symbol id={\`reel-\${id}-\${index()}\`} viewBox="0 0 970 690" overflow="visible">
                <Layer />
              </symbol>
            )}
          </For>
        )}
      </For>
    </svg>
  );
}

export const LAYERS = [0, 1, 2, 3, 4] as const;

const POSTER = [535, 40, 320, 350] as const;
const SHOTS = [
  [560, 60, 330],
  [470, 226, 240],
  [650, 190, 240],
  [330, 130, 380],
  [610, 120, 190],
  [470, 20, 460],
  [740, 70, 220],
  [380, 240, 330],
  [570, 250, 260],
  [640, 10, 300],
] as const;

export function Still(props: { readonly scene: string; readonly shot?: number }): JSX.Element {
  const box = (): string => {
    if (props.shot === undefined) return POSTER.join(' ');
    const [x, y, width] = SHOTS[props.shot % SHOTS.length] ?? SHOTS[0];
    return \`\${x} \${y} \${width} \${width * 0.6}\`;
  };
  return (
    <svg viewBox={box()} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <For each={LAYERS}>
        {(layer) => <use href={\`#reel-\${props.scene}-\${layer}\`} width="970" height="690" />}
      </For>
    </svg>
  );
}
`;export{e as default};