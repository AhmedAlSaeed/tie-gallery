var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { AnimalId, HabitatId } from './data';

const ANIMAL_ART: Readonly<Record<AnimalId, () => JSX.Element>> = {
  pip: () => (
    <g stroke="#243642" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
      <path
        d="M91 62 C104 43 114 35 113 50 C112 59 115 68 114 76 C113 87 101 79 92 64 Z"
        fill="#ef6d2f"
      />
      <path d="M46 40 C55 19 76 19 85 40 C72 35 58 35 46 40 Z" fill="#e26729" />
      <path d="M50 86 C60 102 78 100 85 83 C72 88 60 88 50 86 Z" fill="#e26729" />
      <ellipse cx="58" cy="62" rx="37" ry="27" fill="#f58a3d" />
      <path d="M43 44 C50 53 50 72 43 82 C39 72 39 54 43 44 Z" fill="#fff4dc" stroke-width="2.7" />
      <path d="M69 40 C77 52 77 73 69 86 C64 73 64 52 69 40 Z" fill="#fff4dc" stroke-width="2.7" />
      <path d="M52 82 C58 85 66 85 71 81" fill="none" stroke="#d95a25" stroke-width="2.5" />
      <circle cx="35" cy="55" r="9.2" fill="#fffaf0" stroke-width="2.8" />
      <circle cx="32" cy="56" r="4.3" fill="#243642" stroke="none" />
      <circle cx="29.5" cy="53.5" r="1.8" fill="#fff" stroke="none" />
      <path d="M27 42 C32 38 39 39 43 43" fill="none" stroke-width="2.4" />
      <circle cx="45" cy="71" r="5" fill="#ff9b85" stroke="none" opacity=".85" />
      <path d="M21 68 C27 73 33 73 38 68" fill="none" stroke-width="2.7" />
      <circle cx="14" cy="43" r="4.4" fill="#d9f5f1" stroke-width="2.2" />
      <circle cx="10" cy="31" r="2.2" fill="#d9f5f1" stroke-width="1.8" />
    </g>
  ),
  olive: () => (
    <g stroke="#243642" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M34 34 L29 14 L50 25 Z" fill="#b47f4c" />
      <path d="M86 34 L91 14 L70 25 Z" fill="#b47f4c" />
      <path
        d="M38 99 L34 111 M41 100 L42 112 M44 99 L48 111"
        fill="none"
        stroke="#e58b3a"
        stroke-width="3.4"
      />
      <path
        d="M82 99 L86 111 M79 100 L78 112 M76 99 L72 111"
        fill="none"
        stroke="#e58b3a"
        stroke-width="3.4"
      />
      <path
        d="M60 22 C82 22 92 44 92 68 C92 89 78 103 60 103 C42 103 28 89 28 68 C28 44 38 22 60 22 Z"
        fill="#b47f4c"
      />
      <path d="M31 57 C16 68 18 89 32 96 C27 83 28 69 34 59 Z" fill="#8d5d34" />
      <path d="M89 57 C104 68 102 89 88 96 C93 83 92 69 86 59 Z" fill="#8d5d34" />
      <path
        d="M60 50 C76 50 83 68 83 83 C83 93 73 99 60 99 C47 99 37 93 37 83 C37 68 44 50 60 50 Z"
        fill="#ffe8b5"
      />
      <path
        d="M49 68 C51 73 57 73 59 68 M61 68 C63 73 69 73 71 68 M55 84 C57 89 63 89 65 84"
        fill="none"
        stroke="#c78f51"
        stroke-width="2.6"
      />
      <circle cx="46" cy="48" r="17" fill="#ffe8b5" stroke-width="2.8" />
      <circle cx="74" cy="48" r="17" fill="#ffe8b5" stroke-width="2.8" />
      <circle cx="46" cy="48" r="10" fill="#f4b13f" stroke-width="2.4" />
      <circle cx="74" cy="48" r="10" fill="#f4b13f" stroke-width="2.4" />
      <circle cx="46" cy="49" r="4.7" fill="#243642" stroke="none" />
      <circle cx="74" cy="49" r="4.7" fill="#243642" stroke="none" />
      <circle cx="44" cy="46.5" r="1.9" fill="#fff" stroke="none" />
      <circle cx="72" cy="46.5" r="1.9" fill="#fff" stroke="none" />
      <path d="M60 52 L66 62 L60 68 L54 62 Z" fill="#f5a83c" stroke-width="2.6" />
      <circle cx="31" cy="65" r="4" fill="#ff9b85" stroke="none" opacity=".8" />
      <circle cx="89" cy="65" r="4" fill="#ff9b85" stroke="none" opacity=".8" />
      <path
        d="M36 27 C39 23 43 22 47 23 M84 27 C81 23 77 22 73 23"
        fill="none"
        stroke-width="2.3"
      />
    </g>
  ),
  sunny: () => (
    <g stroke="#243642" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M93 78 C104 75 105 85 100 92" fill="none" stroke="#b9793e" stroke-width="5" />
      <ellipse cx="100" cy="94" rx="4" ry="5" fill="#8f5c2c" stroke-width="2.4" />
      <path d="M42 92 L41 107 C41 111 49 111 49 107 L50 94 Z" fill="#d79a4d" stroke-width="2.8" />
      <path d="M55 96 L55 108 C55 112 63 112 63 108 L63 98 Z" fill="#e3aa5a" stroke-width="2.8" />
      <path d="M69 96 L69 108 C69 112 77 112 77 108 L77 97 Z" fill="#d79a4d" stroke-width="2.8" />
      <path d="M83 91 L82 106 C82 110 90 110 90 106 L91 90 Z" fill="#e3aa5a" stroke-width="2.8" />
      <path
        d="M39 107 L48 107 M54 108 L62 108 M68 108 L76 108 M82 106 L90 106"
        fill="none"
        stroke="#7b4f2b"
        stroke-width="3.6"
      />
      <path
        d="M30 78 C30 61 46 55 64 55 C84 55 96 64 96 79 C96 94 82 99 64 99 C46 99 30 94 30 78 Z"
        fill="#dfa758"
      />
      <path d="M45 62 C49 38 67 34 79 45 C86 51 88 58 88 63 Z" fill="#e6b266" />
      <path
        d="M42 73 C34 63 29 52 30 39 C31 30 39 25 48 26 C56 27 60 34 57 43 C54 52 55 64 58 73 Z"
        fill="#e3aa5a"
      />
      <path
        d="M48 60 C55 57 72 57 80 62 L77 75 C69 71 56 71 49 74 Z"
        fill="#2f9fa8"
        stroke-width="2.6"
      />
      <path d="M56 64 L62 68 L68 64" fill="none" stroke="#fff4dc" stroke-width="2.6" />
      <path
        d="M44 29 C30 27 21 31 21 39 C21 47 30 51 42 50 C51 49 56 43 55 35 C54 30 50 29 44 29 Z"
        fill="#e6b266"
      />
      <path d="M49 26 C51 16 58 12 60 17 C61 22 56 27 51 29 Z" fill="#d79749" stroke-width="2.8" />
      <circle cx="37" cy="36" r="7.2" fill="#fffaf0" stroke-width="2.8" />
      <circle cx="35" cy="37" r="3.6" fill="#243642" stroke="none" />
      <circle cx="33.6" cy="35" r="1.5" fill="#fff" stroke="none" />
      <path d="M30 28 L26 24 M36 27 L36 22" fill="none" stroke-width="2.3" />
      <circle cx="46" cy="43" r="4.2" fill="#ff9b85" stroke="none" opacity=".85" />
      <path d="M23 41 C28 46 34 46 38 42" fill="none" stroke-width="2.7" />
      <circle cx="25" cy="35" r="1.5" fill="#243642" stroke="none" />
      <path d="M51 29 C47 21 50 17 54 20" fill="none" stroke="#8f5c2c" stroke-width="2.7" />
    </g>
  ),
  shelly: () => (
    <g stroke="#243642" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 68 C3 57 2 74 13 83 C20 88 30 85 35 78 Z" fill="#6fc38f" />
      <path d="M100 68 C117 57 118 74 107 83 C100 88 90 85 85 78 Z" fill="#6fc38f" />
      <path d="M38 96 C33 108 46 113 51 102 Z" fill="#5fb37a" />
      <path d="M82 96 C87 108 74 113 69 102 Z" fill="#5fb37a" />
      <path d="M60 99 L60 108 C60 111 66 111 66 108 Z" fill="#4d9c69" />
      <ellipse cx="60" cy="74" rx="40" ry="28" fill="#3f8f5b" />
      <ellipse cx="60" cy="72" rx="31" ry="20" fill="#2f7048" stroke="none" />
      <ellipse cx="60" cy="72" rx="29" ry="18" fill="#5fb37a" stroke-width="2.4" />
      <circle cx="60" cy="72" r="10" fill="#7fcb91" stroke-width="2.4" />
      <path d="M38 62 L48 58 L55 66 L48 74 L40 70 Z" fill="#7fcb91" stroke-width="2.2" />
      <path d="M82 62 L72 58 L65 66 L72 74 L80 70 Z" fill="#7fcb91" stroke-width="2.2" />
      <path d="M46 84 L54 78 L66 78 L74 84 L65 89 L55 89 Z" fill="#7fcb91" stroke-width="2.2" />
      <circle cx="60" cy="34" r="19.5" fill="#93d6a7" />
      <path d="M45 25 L41 21 M75 25 L79 21" fill="none" stroke-width="2.4" />
      <circle cx="53" cy="32" r="6.7" fill="#fffaf0" stroke-width="2.8" />
      <circle cx="67" cy="32" r="6.7" fill="#fffaf0" stroke-width="2.8" />
      <circle cx="54" cy="33" r="3.3" fill="#243642" stroke="none" />
      <circle cx="66" cy="33" r="3.3" fill="#243642" stroke="none" />
      <circle cx="52.7" cy="31.3" r="1.4" fill="#fff" stroke="none" />
      <circle cx="64.7" cy="31.3" r="1.4" fill="#fff" stroke="none" />
      <circle cx="46" cy="41" r="3.6" fill="#ff9b85" stroke="none" opacity=".85" />
      <circle cx="74" cy="41" r="3.6" fill="#ff9b85" stroke="none" opacity=".85" />
      <path d="M53 42 C57 46 63 46 67 42" fill="none" stroke-width="2.8" />
    </g>
  ),
  flick: () => (
    <g stroke="#243642" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
      <path
        d="M85 96 C102 97 111 83 104 67 C100 59 92 62 96 73 C99 83 93 89 84 87 Z"
        fill="#eebc75"
      />
      <path
        d="M104 67 C100 60 92 62 96 73 C99 68 102 68 104 67 Z"
        fill="#fff4dc"
        stroke-width="2.5"
      />
      <path d="M38 104 C35 86 46 74 60 74 C74 74 85 86 82 104 Z" fill="#efc17d" />
      <path
        d="M52 104 C50 90 54 82 60 82 C66 82 70 90 68 104 Z"
        fill="#fff4dc"
        stroke-width="2.4"
      />
      <path
        d="M46 99 C42 99 40 96 43 93 C47 90 53 92 53 98 M74 99 C78 99 80 96 77 93 C73 90 67 92 67 98"
        fill="#f6d494"
        stroke-width="2.5"
      />
      <path d="M36 44 C20 35 9 9 18 5 C29 2 44 22 50 39 Z" fill="#f3c986" />
      <path d="M35 36 C24 29 17 12 22 10 C28 8 38 23 43 35 Z" fill="#ffb3a0" stroke-width="2.3" />
      <path d="M84 44 C100 35 111 9 102 5 C91 2 76 22 70 39 Z" fill="#f3c986" />
      <path d="M85 36 C96 29 103 12 98 10 C92 8 82 23 77 35 Z" fill="#ffb3a0" stroke-width="2.3" />
      <path
        d="M36 55 C36 38 47 30 60 30 C73 30 84 38 84 55 C84 70 74 80 60 80 C46 80 36 70 36 55 Z"
        fill="#f3c986"
      />
      <path
        d="M44 62 C44 53 52 50 60 56 C68 50 76 53 76 62 C78 72 70 78 60 78 C50 78 42 72 44 62 Z"
        fill="#fff4dc"
        stroke-width="2.3"
      />
      <circle cx="49" cy="55" r="7.4" fill="#fffaf0" stroke-width="2.8" />
      <circle cx="71" cy="55" r="7.4" fill="#fffaf0" stroke-width="2.8" />
      <circle cx="50" cy="56" r="3.9" fill="#243642" stroke="none" />
      <circle cx="70" cy="56" r="3.9" fill="#243642" stroke="none" />
      <circle cx="48.7" cy="54" r="1.6" fill="#fff" stroke="none" />
      <circle cx="68.7" cy="54" r="1.6" fill="#fff" stroke="none" />
      <path d="M40 49 L36 45 M80 49 L84 45" fill="none" stroke-width="2.4" />
      <circle cx="42" cy="66" r="4" fill="#ff9b85" stroke="none" opacity=".85" />
      <circle cx="78" cy="66" r="4" fill="#ff9b85" stroke="none" opacity=".85" />
      <path
        d="M56 63 C58 61 62 61 64 63 C64 67 62 68 60 69 C58 68 56 67 56 63 Z"
        fill="#243642"
        stroke="none"
      />
      <path
        d="M60 69 C60 73 55 74 53 71 M60 69 C60 73 65 74 67 71"
        fill="none"
        stroke-width="2.6"
      />
      <path
        d="M41 80 C49 86 71 86 79 80 L81 89 C70 94 50 94 39 89 Z"
        fill="#2f9fa8"
        stroke-width="2.6"
      />
      <path d="M45 88 L37 99 L49 97 Z" fill="#278a92" stroke-width="2.4" />
    </g>
  ),
  rowan: () => (
    <g stroke="#243642" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
      <path
        d="M77 88 C94 80 108 63 102 44 C100 36 92 38 92 47 C94 59 86 67 75 73 Z"
        fill="#e8632e"
      />
      <path
        d="M103 45 C101 36 92 38 93 47 C97 44 100 45 103 45 Z"
        fill="#fff4dc"
        stroke-width="2.6"
      />
      <path d="M36 102 C34 80 46 68 60 68 C74 68 86 80 84 102 Z" fill="#e2642f" />
      <path
        d="M52 102 C50 86 54 77 60 77 C66 77 70 86 68 102 Z"
        fill="#fff4dc"
        stroke-width="2.4"
      />
      <path
        d="M40 100 C36 101 34 96 38 93 C43 90 51 93 52 99 Z"
        fill="#d85425"
        stroke-width="2.6"
      />
      <path
        d="M80 100 C84 101 86 96 82 93 C77 90 69 93 68 99 Z"
        fill="#d85425"
        stroke-width="2.6"
      />
      <path d="M32 47 L34 17 L53 35 Z" fill="#e2642f" />
      <path d="M36 40 L37 25 L47 34 Z" fill="#ffb09c" stroke-width="2" />
      <path d="M88 47 L86 17 L67 35 Z" fill="#e2642f" />
      <path d="M84 40 L83 25 L73 34 Z" fill="#ffb09c" stroke-width="2" />
      <path
        d="M34 52 C34 34 46 27 60 27 C74 27 86 34 86 52 C86 68 76 78 60 78 C44 78 34 68 34 52 Z"
        fill="#e97336"
      />
      <path
        d="M44 62 C48 56 56 56 60 61 C64 56 72 56 76 62 C78 73 70 79 60 79 C50 79 42 73 44 62 Z"
        fill="#fff4dc"
        stroke-width="2.5"
      />
      <circle cx="49" cy="51" r="6.2" fill="#fffaf0" stroke-width="2.8" />
      <circle cx="71" cy="51" r="6.2" fill="#fffaf0" stroke-width="2.8" />
      <circle cx="50" cy="52" r="3.2" fill="#243642" stroke="none" />
      <circle cx="70" cy="52" r="3.2" fill="#243642" stroke="none" />
      <circle cx="48.8" cy="50.3" r="1.4" fill="#fff" stroke="none" />
      <circle cx="68.8" cy="50.3" r="1.4" fill="#fff" stroke="none" />
      <circle cx="42" cy="64" r="4" fill="#ff9b85" stroke="none" opacity=".85" />
      <circle cx="78" cy="64" r="4" fill="#ff9b85" stroke="none" opacity=".85" />
      <path
        d="M56 64 C58 62 62 62 64 64 C63 68 61 70 60 70 C59 70 57 68 56 64 Z"
        fill="#243642"
        stroke="none"
      />
      <path
        d="M60 70 C60 74 56 75 54 72 M60 70 C60 74 64 75 66 72"
        fill="none"
        stroke-width="2.7"
      />
    </g>
  ),
};

export function AnimalArt(props: {
  readonly animal: AnimalId;
  readonly class?: string;
}): JSX.Element {
  return (
    <svg
      class={props.class === undefined ? 'hab-animal-art' : \`hab-animal-art \${props.class}\`}
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {ANIMAL_ART[props.animal]()}
    </svg>
  );
}

function OceanScene(): JSX.Element {
  return (
    <svg
      class="hab-scene-art"
      viewBox="0 0 360 260"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="360" height="260" fill="#bfe7e2" />
      <circle
        cx="64"
        cy="54"
        r="45"
        fill="none"
        stroke="#ffe8a4"
        stroke-width="7"
        stroke-dasharray="4 13"
        stroke-linecap="round"
      />
      <circle cx="64" cy="54" r="33" fill="#ffe8a4" />
      <path
        d="M118 51 C126 39 140 39 148 47 C156 35 172 37 177 49 C187 49 192 55 189 61 L120 61 C112 59 112 53 118 51 Z"
        fill="#fff7e4"
      />
      <path
        d="M250 39 C258 29 270 29 276 36 C283 26 297 28 301 38 C310 38 315 44 312 49 L252 49 C245 47 245 41 250 39 Z"
        fill="#fff7e4"
        opacity=".85"
      />
      <path
        d="M215 74 C221 67 227 67 232 73 C237 67 243 67 249 73"
        fill="none"
        stroke="#60877f"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path
        d="M0 108 C50 86 100 128 152 108 C206 88 254 122 310 104 C334 96 350 102 360 108 L360 260 L0 260 Z"
        fill="#68c2c2"
      />
      <path
        d="M0 131 C62 113 106 153 164 133 C222 113 272 149 360 127 L360 260 L0 260 Z"
        fill="#28808f"
        opacity=".45"
        transform="translate(0 5)"
      />
      <path
        d="M0 126 C62 108 106 148 164 128 C222 108 272 144 360 122 L360 260 L0 260 Z"
        fill="#35a0aa"
      />
      <path
        d="M0 173 C60 155 108 193 176 171 C240 151 290 185 360 167 L360 260 L0 260 Z"
        fill="#176d80"
        opacity=".4"
        transform="translate(0 5)"
      />
      <path
        d="M0 168 C60 150 108 188 176 166 C240 146 290 180 360 162 L360 260 L0 260 Z"
        fill="#207f91"
      />
      <path
        d="M0 215 C58 199 110 233 178 213 C244 193 300 225 360 207 L360 260 L0 260 Z"
        fill="#d2ad72"
        opacity=".55"
        transform="translate(0 4)"
      />
      <path
        d="M0 210 C58 194 110 228 178 208 C244 188 300 220 360 202 L360 260 L0 260 Z"
        fill="#f1d9a7"
      />
      <path
        d="M29 226 C27 202 35 192 44 185 C37 170 49 158 57 165 C64 151 80 157 74 174 C83 183 83 205 74 232 Z"
        fill="#c34d64"
        opacity=".42"
        transform="translate(5 4)"
      />
      <path
        d="M29 221 C27 197 35 187 44 180 C37 165 49 153 57 160 C64 146 80 152 74 169 C83 178 83 200 74 227 Z"
        fill="#f07b80"
      />
      <path
        d="M36 170 C42 164 48 166 52 172 M58 159 C63 155 69 159 70 166"
        fill="none"
        stroke="#ffb3ad"
        stroke-width="5"
        stroke-linecap="round"
      />
      <path
        d="M294 217 C281 185 302 164 288 138 C301 143 318 158 309 186 C315 198 311 212 303 219 Z"
        fill="#2b7a5b"
        opacity=".42"
        transform="translate(4 3)"
      />
      <path
        d="M292 214 C279 182 300 161 286 135 C299 140 316 155 307 183 C313 195 309 209 301 216 Z"
        fill="#4b9d72"
      />
      <path d="M266 213 C259 197 264 183 273 175 C273 189 272 201 266 213 Z" fill="#78bb83" />
      <path
        d="M314 232 C318 225 326 225 330 232 C336 236 334 242 328 240 C325 246 317 245 315 239 C311 239 310 234 314 232 Z"
        fill="#f6a35e"
      />
      <path
        d="M88 113 C100 104 116 105 127 113 C118 121 101 122 88 113 Z"
        fill="#2b8f9b"
        opacity=".55"
      />
      <path d="M125 113 L138 104 L138 122 Z" fill="#2b8f9b" opacity=".55" />
      <circle cx="170" cy="133" r="5" fill="none" stroke="#fff7e4" stroke-width="2.4" />
      <circle cx="182" cy="117" r="3" fill="none" stroke="#fff7e4" stroke-width="2.2" />
      <circle cx="334" cy="100" r="4.4" fill="none" stroke="#fff7e4" stroke-width="2.2" />
      <circle cx="344" cy="82" r="2.4" fill="none" stroke="#fff7e4" stroke-width="2" />
      <path
        d="M12 190 C32 184 46 194 66 190"
        fill="none"
        stroke="#fff7e4"
        stroke-width="3"
        stroke-linecap="round"
        opacity=".65"
      />
      <path
        d="M286 226 C300 222 318 229 334 223"
        fill="none"
        stroke="#fff7e4"
        stroke-width="3"
        stroke-linecap="round"
        opacity=".65"
      />
    </svg>
  );
}

function ForestScene(): JSX.Element {
  return (
    <svg
      class="hab-scene-art"
      viewBox="0 0 360 260"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="360" height="260" fill="#dcebc5" />
      <circle
        cx="286"
        cy="52"
        r="42"
        fill="none"
        stroke="#ffe39a"
        stroke-width="7"
        stroke-dasharray="4 13"
        stroke-linecap="round"
      />
      <circle cx="286" cy="52" r="30" fill="#ffe39a" />
      <path
        d="M52 54 C60 42 74 42 82 50 C90 38 106 40 111 52 C121 52 126 58 123 64 L54 64 C46 62 46 56 52 54 Z"
        fill="#fff7e4"
        opacity=".9"
      />
      <path
        d="M184 44 C190 35 202 35 207 41 C213 33 224 34 228 43 C235 43 239 48 236 52 L186 52 C180 50 180 45 184 44 Z"
        fill="#fff7e4"
        opacity=".7"
      />
      <path
        d="M0 130 C58 108 108 140 168 124 C230 108 292 140 360 118 L360 260 L0 260 Z"
        fill="#a8c996"
        opacity=".65"
        transform="translate(0 4)"
      />
      <path
        d="M0 126 C58 104 108 136 168 120 C230 104 292 136 360 114 L360 260 L0 260 Z"
        fill="#8fb989"
      />
      <path
        d="M0 170 C68 148 118 176 180 160 C240 144 300 172 360 154 L360 260 L0 260 Z"
        fill="#3d7757"
        opacity=".35"
        transform="translate(0 5)"
      />
      <path
        d="M0 166 C68 144 118 172 180 156 C240 140 300 168 360 150 L360 260 L0 260 Z"
        fill="#5c9873"
      />
      <path
        d="M0 214 C66 194 122 222 184 206 C242 190 296 214 360 200 L360 260 L0 260 Z"
        fill="#336b52"
        opacity=".4"
        transform="translate(0 5)"
      />
      <path
        d="M0 210 C66 190 122 218 184 202 C242 186 296 210 360 196 L360 260 L0 260 Z"
        fill="#3f7f60"
      />
      <rect x="54" y="118" width="18" height="112" rx="8" fill="#7a4d34" />
      <path
        d="M60 132 L52 122 M66 144 L74 134"
        fill="none"
        stroke="#5f3a27"
        stroke-width="3"
        stroke-linecap="round"
      />
      <circle cx="62" cy="96" r="34" fill="#3b7a56" opacity=".45" transform="translate(3 4)" />
      <circle cx="62" cy="96" r="34" fill="#4f9264" />
      <circle cx="34" cy="104" r="22" fill="#4f9264" />
      <circle cx="92" cy="106" r="24" fill="#4f9264" />
      <circle cx="66" cy="68" r="24" fill="#5da06c" />
      <circle cx="40" cy="88" r="10" fill="#7bb77a" opacity=".75" />
      <circle cx="82" cy="76" r="8" fill="#7bb77a" opacity=".75" />
      <rect x="286" y="100" width="22" height="132" rx="10" fill="#6b4530" />
      <circle cx="298" cy="84" r="38" fill="#2c6849" opacity=".45" transform="translate(3 4)" />
      <circle cx="298" cy="84" r="38" fill="#3f8566" />
      <circle cx="262" cy="106" r="26" fill="#3f8566" />
      <circle cx="334" cy="102" r="27" fill="#3f8566" />
      <circle cx="296" cy="54" r="26" fill="#4f9870" />
      <circle cx="282" cy="74" r="10" fill="#78b377" opacity=".7" />
      <circle cx="316" cy="92" r="9" fill="#78b377" opacity=".7" />
      <path d="M152 214 C151 197 161 186 173 181 C166 194 163 204 162 214 Z" fill="#e96d52" />
      <rect x="151" y="210" width="12" height="22" rx="5" fill="#fff0cf" />
      <circle cx="159" cy="206" r="15" fill="#e96d52" />
      <circle cx="153" cy="202" r="3.2" fill="#fff4dc" />
      <circle cx="166" cy="205" r="3.8" fill="#fff4dc" />
      <circle cx="160" cy="212" r="2.6" fill="#fff4dc" />
      <path d="M222 228 C220 211 228 199 241 193 C235 206 231 217 230 229 Z" fill="#f0a25e" />
      <rect x="220" y="224" width="11" height="16" rx="5" fill="#fff0cf" />
      <circle cx="228" cy="220" r="13" fill="#f0a25e" />
      <circle cx="223" cy="217" r="3" fill="#fff4dc" />
      <circle cx="234" cy="220" r="3.4" fill="#fff4dc" />
      <path d="M106 222 C96 214 96 199 108 189 C106 200 109 211 116 218 Z" fill="#78bb83" />
      <path d="M187 222 C195 212 197 200 191 186 C202 196 202 211 196 222 Z" fill="#5ca66f" />
      <path d="M345 219 C334 210 335 194 346 185 C345 197 348 208 354 214 Z" fill="#6bab75" />
      <circle cx="135" cy="84" r="4.4" fill="#f6c765" />
      <path
        d="M135 79 C137 73 143 72 146 77 C142 79 138 80 135 79 Z"
        fill="#78b377"
        stroke="#4f9264"
        stroke-width="2"
      />
      <circle cx="208" cy="105" r="3.6" fill="#f6c765" />
      <path
        d="M208 101 C210 96 215 95 217 99 C214 101 210 102 208 101 Z"
        fill="#78b377"
        stroke="#4f9264"
        stroke-width="2"
      />
      <circle cx="250" cy="170" r="4" fill="#fff4dc" opacity=".8" />
      <circle cx="112" cy="148" r="3" fill="#fff4dc" opacity=".8" />
      <path
        d="M26 230 C36 224 42 231 52 226"
        fill="none"
        stroke="#78bb83"
        stroke-width="3.4"
        stroke-linecap="round"
      />
      <path
        d="M262 229 C272 223 280 230 289 224"
        fill="none"
        stroke="#78bb83"
        stroke-width="3.4"
        stroke-linecap="round"
      />
    </svg>
  );
}

function DesertScene(): JSX.Element {
  return (
    <svg
      class="hab-scene-art"
      viewBox="0 0 360 260"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="360" height="260" fill="#ffdcb6" />
      <circle
        cx="68"
        cy="58"
        r="45"
        fill="none"
        stroke="#ffc08a"
        stroke-width="7"
        stroke-dasharray="4 13"
        stroke-linecap="round"
      />
      <circle cx="68" cy="58" r="33" fill="#ff9a62" />
      <circle cx="59" cy="50" r="10" fill="#ffb27f" opacity=".7" />
      <path
        d="M152 52 C159 42 171 42 177 49 C184 40 196 41 200 50 C208 50 212 55 209 59 L154 59 C148 57 148 53 152 52 Z"
        fill="#fff7e4"
        opacity=".8"
      />
      <path
        d="M244 70 C250 61 261 61 266 67 C272 59 283 60 287 68 C294 68 298 73 295 77 L246 77 C240 75 240 71 244 70 Z"
        fill="#fff7e4"
        opacity=".7"
      />
      <path
        d="M0 148 L0 108 C20 98 40 100 52 114 L62 132 C88 122 116 132 136 148 L136 260 L0 260 Z"
        fill="#c96e4c"
        opacity=".35"
        transform="translate(4 4)"
      />
      <path
        d="M0 144 L0 104 C20 94 40 96 52 110 L62 128 C88 118 116 128 136 144 L136 260 L0 260 Z"
        fill="#d97b52"
      />
      <path
        d="M238 130 L254 82 C258 72 274 72 278 82 L296 130 Z"
        fill="#c96e4c"
        opacity=".35"
        transform="translate(4 4)"
      />
      <path d="M238 130 L254 82 C258 72 274 72 278 82 L296 130 Z" fill="#d97b52" />
      <path d="M318 138 L328 100 C331 92 343 92 346 100 L358 138 Z" fill="#cf754e" />
      <path
        d="M0 176 C70 146 122 184 188 162 C244 144 300 174 360 154 L360 260 L0 260 Z"
        fill="#d39a55"
        opacity=".5"
        transform="translate(0 5)"
      />
      <path
        d="M0 172 C70 142 122 180 188 158 C244 140 300 170 360 150 L360 260 L0 260 Z"
        fill="#f2c17b"
      />
      <path
        d="M0 225 C76 195 128 229 196 209 C258 191 308 219 360 203 L360 260 L0 260 Z"
        fill="#bf7e43"
        opacity=".45"
        transform="translate(0 5)"
      />
      <path
        d="M0 220 C76 190 128 224 196 204 C258 186 308 214 360 198 L360 260 L0 260 Z"
        fill="#e8aa62"
      />
      <path
        d="M0 236 C84 212 138 242 208 226 C270 212 320 234 360 220 L360 260 L0 260 Z"
        fill="#d99352"
      />
      <path
        d="M53 214 C52 178 52 154 53 142 C54 133 72 133 73 142 L73 214 Z"
        fill="#3d7a56"
        opacity=".35"
        transform="translate(4 3)"
      />
      <path d="M53 214 L53 142 C53 133 72 133 72 142 L72 214 Z" fill="#5c9a6b" />
      <path
        d="M53 176 C37 173 32 160 36 150 C42 147 46 154 48 160 C50 150 54 148 57 152 L57 181 Z"
        fill="#5c9a6b"
      />
      <path
        d="M72 188 C88 185 93 172 89 162 C83 159 79 166 77 172 C75 162 71 160 68 164 L68 193 Z"
        fill="#6bab75"
      />
      <circle cx="63" cy="136" r="8" fill="#f47b91" />
      <circle cx="63" cy="136" r="3.4" fill="#ffe39a" />
      <path
        d="M311 214 L311 166 C311 158 326 158 326 166 L326 214 Z"
        fill="#4f8a60"
        opacity=".35"
        transform="translate(4 3)"
      />
      <path d="M311 214 L311 166 C311 158 326 158 326 166 L326 214 Z" fill="#69a875" />
      <path
        d="M326 187 C339 184 343 173 340 165 C335 163 332 169 330 174 C329 166 325 164 323 168 L323 191 Z"
        fill="#69a875"
      />
      <circle cx="318" cy="160" r="6" fill="#ffe39a" />
      <path
        d="M148 224 C160 216 174 217 186 225 C176 231 159 231 148 224 Z"
        fill="#a9643d"
        opacity=".75"
      />
      <path
        d="M205 233 C213 227 224 228 232 234 C225 238 212 238 205 233 Z"
        fill="#a9643d"
        opacity=".7"
      />
      <path
        d="M232 228 C236 218 242 216 246 220 M238 227 C243 222 249 224 251 229 M224 234 C224 224 230 220 235 222"
        fill="none"
        stroke="#c17f48"
        stroke-width="2.6"
        stroke-linecap="round"
      />
      <path
        d="M98 208 C99 200 104 196 109 198 M104 209 C107 202 112 201 116 205"
        fill="none"
        stroke="#c17f48"
        stroke-width="2.6"
        stroke-linecap="round"
      />
      <circle cx="281" cy="190" r="4" fill="#fff4dc" opacity=".8" />
      <circle cx="128" cy="166" r="3" fill="#fff4dc" opacity=".7" />
      <path
        d="M268 94 C274 88 280 88 286 94"
        fill="none"
        stroke="#a9643d"
        stroke-width="2.8"
        stroke-linecap="round"
      />
    </svg>
  );
}

export const SCENES: Readonly<Record<HabitatId, () => JSX.Element>> = {
  ocean: OceanScene,
  forest: ForestScene,
  desert: DesertScene,
};

const CONFETTI = [
  { left: 5, top: 12, rot: -24, color: '#f26b4e', delay: 0.05, shape: 'rect' },
  { left: 11, top: 38, rot: 32, color: '#f6b756', delay: 0.22, shape: 'circle' },
  { left: 18, top: 8, rot: 14, color: '#2f9fa8', delay: 0.12, shape: 'star' },
  { left: 24, top: 26, rot: -48, color: '#5f9d6e', delay: 0.3, shape: 'rect' },
  { left: 31, top: 14, rot: 40, color: '#e97336', delay: 0.02, shape: 'circle' },
  { left: 38, top: 34, rot: -16, color: '#f26b4e', delay: 0.18, shape: 'star' },
  { left: 45, top: 10, rot: 26, color: '#f6b756', delay: 0.26, shape: 'rect' },
  { left: 52, top: 28, rot: -35, color: '#2f9fa8', delay: 0.08, shape: 'circle' },
  { left: 58, top: 6, rot: 18, color: '#e97336', delay: 0.34, shape: 'rect' },
  { left: 64, top: 30, rot: 52, color: '#f26b4e', delay: 0.14, shape: 'star' },
  { left: 71, top: 12, rot: -28, color: '#5f9d6e', delay: 0.24, shape: 'rect' },
  { left: 77, top: 36, rot: 22, color: '#f6b756', delay: 0.04, shape: 'circle' },
  { left: 84, top: 10, rot: -44, color: '#2f9fa8', delay: 0.2, shape: 'star' },
  { left: 90, top: 30, rot: 34, color: '#e97336', delay: 0.32, shape: 'rect' },
  { left: 95, top: 14, rot: -12, color: '#f26b4e', delay: 0.1, shape: 'circle' },
  { left: 8, top: 66, rot: 46, color: '#2f9fa8', delay: 0.28, shape: 'circle' },
  { left: 16, top: 82, rot: -20, color: '#f6b756', delay: 0.06, shape: 'rect' },
  { left: 27, top: 72, rot: 30, color: '#e97336', delay: 0.16, shape: 'star' },
  { left: 73, top: 76, rot: -32, color: '#5f9d6e', delay: 0.12, shape: 'rect' },
  { left: 86, top: 68, rot: 38, color: '#f26b4e', delay: 0.36, shape: 'circle' },
  { left: 93, top: 84, rot: -14, color: '#f6b756', delay: 0.24, shape: 'star' },
  { left: 41, top: 84, rot: 24, color: '#2f9fa8', delay: 0.22, shape: 'rect' },
  { left: 61, top: 88, rot: -48, color: '#e97336', delay: 0.3, shape: 'circle' },
  { left: 4, top: 52, rot: 12, color: '#5f9d6e', delay: 0.4, shape: 'rect' },
  { left: 96, top: 56, rot: -26, color: '#2f9fa8', delay: 0.42, shape: 'rect' },
  { left: 48, top: 46, rot: 42, color: '#f6b756', delay: 0.38, shape: 'circle' },
] as const;

export function HabitatConfetti(): JSX.Element {
  return (
    <div class="hab-confetti" aria-hidden="true">
      <For each={CONFETTI}>
        {(piece) => (
          <span
            class={\`hab-confetti-piece is-\${piece.shape}\`}
            style={\`left:\${piece.left}%;top:\${piece.top}%;background:\${piece.color};--hab-rot:\${piece.rot}deg;animation-delay:\${piece.delay}s\`}
          />
        )}
      </For>
    </div>
  );
}
`;export{e as default};