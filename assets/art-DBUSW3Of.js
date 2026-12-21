var e=`/** @jsxImportSource @solidjs/web */
export function RibbonArt() {
  return (
    <div class="jnf-ribbon" aria-hidden="true">
      <svg viewBox="0 0 640 415" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="jnf-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".85"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <clipPath id="jnf-clip-main">
            <path d="M26 108 C112 34 204 42 268 104 C330 164 394 174 454 124 C498 86 548 90 596 134 L566 228 C528 184 488 184 446 218 C378 272 286 260 212 194 C152 140 100 138 56 172 Z" />
          </clipPath>
          <clipPath id="jnf-clip-teal">
            <path d="M64 246 C150 316 262 318 336 252 L388 292 C304 374 156 378 30 296 Z" />
          </clipPath>
        </defs>
        <g transform="rotate(-7 320 175)">
          <path
            d="M26 108 C112 34 204 42 268 104 C330 164 394 174 454 124 C498 86 548 90 596 134 L566 228 C528 184 488 184 446 218 C378 272 286 260 212 194 C152 140 100 138 56 172 Z"
            fill="#141414"
            transform="translate(22 20)"
          />
          <path
            d="M64 246 C150 316 262 318 336 252 L388 292 C304 374 156 378 30 296 Z"
            fill="#141414"
            transform="translate(20 22)"
          />
          <path
            d="M64 246 C150 316 262 318 336 252 L388 292 C304 374 156 378 30 296 Z"
            fill="#0d706b"
            transform="translate(-18 14)"
          />
          <path
            d="M26 108 C112 34 204 42 268 104 C330 164 394 174 454 124 C498 86 548 90 596 134 L566 228 C528 184 488 184 446 218 C378 272 286 260 212 194 C152 140 100 138 56 172 Z"
            fill="#e94f2e"
            transform="translate(-14 -12)"
          />
          <path
            d="M26 108 C112 34 204 42 268 104 C330 164 394 174 454 124 C498 86 548 90 596 134 L566 228 C528 184 488 184 446 218 C378 272 286 260 212 194 C152 140 100 138 56 172 Z"
            fill="#f26743"
          />
          <g clip-path="url(#jnf-clip-main)">
            <path d="M20 120 L210 36 L256 90 L72 170 Z" fill="#ff8b67" opacity=".85" />
            <path d="M240 138 L430 96 L446 156 L266 194 Z" fill="#be3520" />
            <path d="M430 104 L590 92 L572 142 L452 148 Z" fill="#ff9b78" opacity=".72" />
            <path d="M296 194 L382 210 L372 262 L292 246 Z" fill="#f9dcc4" opacity=".5" />
          </g>
          <path
            d="M64 246 C150 316 262 318 336 252 L388 292 C304 374 156 378 30 296 Z"
            fill="#0d706b"
          />
          <g clip-path="url(#jnf-clip-teal)">
            <path d="M70 288 L190 248 L286 282 L160 344 Z" fill="#15938d" />
            <path d="M264 288 L354 262 L384 300 L294 330 Z" fill="#085955" />
            <path d="M146 326 L236 316 L238 362 L150 360 Z" fill="#f0e8d6" opacity=".26" />
          </g>
          <path d="M36 220 L134 200 L126 228 L44 246 Z" fill="#141414" />
          <path d="M484 64 L568 52 L558 82 L492 90 Z" fill="#f0e8d6" />
          <circle cx="588" cy="252" r="27" fill="#141414" />
          <circle cx="588" cy="252" r="17" fill="#f2c14e" />
          <circle cx="588" cy="252" r="5" fill="#141414" />
          <g fill="#141414">
            <circle cx="38" cy="82" r="7" />
            <circle cx="176" cy="296" r="5" />
            <circle cx="470" cy="300" r="8" />
          </g>
          <path d="M504 286 L560 286 L560 302 L504 302 Z" fill="#0d706b" />
        </g>
        <rect width="640" height="350" filter="url(#jnf-grain)" opacity=".14" />
      </svg>
    </div>
  );
}

export function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}
`;export{e as default};