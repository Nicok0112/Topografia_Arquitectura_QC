export function HeroArchitecturalBackground() {
  return (
    <>
      {/* Subtle Topographic Grid Texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(#162B49 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />

      {/* DESKTOP FULL-BLEED LAYER 1 (Background): Extended Topographic Terrain + Large Axonometric House */}
      <div className="hidden lg:block pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <svg
          viewBox="0 0 1440 860"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full arch-svg-root"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="heroTerrainWash" x1="15%" y1="15%" x2="90%" y2="95%">
              <stop offset="0%" stopColor="#F8FAF8" stopOpacity="0" />
              <stop offset="55%" stopColor="#EEF4F1" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#DCE8E3" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id="heroSketchWashLight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#E8F0ED" stopOpacity="0.48" />
            </linearGradient>
            <linearGradient id="heroSketchWashShade" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1C314F" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#162B49" stopOpacity="0.22" />
            </linearGradient>
            <linearGradient id="heroGlassWash" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1C314F" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#162B49" stopOpacity="0.34" />
            </linearGradient>
            <linearGradient id="heroTerraceWash" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9E7B4F" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#9E7B4F" stopOpacity="0.13" />
            </linearGradient>
            <pattern
              id="archHatchShade"
              width="6"
              height="6"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="0" x2="0" y2="6" stroke="#162B49" strokeWidth="0.65" strokeOpacity="0.24" />
            </pattern>
            <pattern
              id="archHatchPlinth"
              width="5"
              height="5"
              patternTransform="rotate(-35 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="0" x2="0" y2="5" stroke="#162B49" strokeWidth="0.6" strokeOpacity="0.18" />
            </pattern>
          </defs>

          <rect x="0" y="0" width="1440" height="860" fill="url(#heroTerrainWash)" />

          {/* STAGE 3: WATERCOLOR WASH & ARCHITECTURAL HATCHING */}
          <g id="layer-materials" className="svg-materials">
            <path
              d="M-40 620 C240 560, 490 595, 760 520 C990 456, 1210 385, 1480 420 L1480 880 L-40 880 Z"
              fill="#1C314F"
              fillOpacity="0.03"
            />
            <path
              d="M520 710 C720 650, 920 610, 1140 535 C1280 488, 1380 495, 1480 515 L1480 880 L520 880 Z"
              fill="#1C314F"
              fillOpacity="0.045"
            />
            <polygon points="828,634 1062,750 1352,606 1118,490" fill="url(#archHatchPlinth)" opacity="0.75" />
            <polygon points="828,634 1062,750 1352,606 1118,490" fill="#162B49" fillOpacity="0.04" />

            <polygon points="820,606 1062,726 1326,594 1084,474" fill="url(#heroTerraceWash)" />
            <polygon points="820,606 1062,726 1062,750 820,630" fill="#162B49" fillOpacity="0.07" />
            <polygon points="1062,726 1326,594 1326,618 1062,750" fill="url(#archHatchPlinth)" />

            <polygon points="862,508 1062,608 1062,704 862,604" fill="url(#heroSketchWashLight)" />
            <polygon points="1062,608 1288,495 1288,591 1062,704" fill="url(#heroSketchWashShade)" />
            <polygon points="1062,608 1288,495 1288,591 1062,704" fill="url(#archHatchShade)" />
            <polygon points="838,498 1088,373 1314,486 1064,611" fill="url(#heroSketchWashLight)" />
            <polygon points="1064,611 1314,486 1314,498 1064,623" fill="url(#archHatchPlinth)" />

            <polygon points="938,374 1094,452 1094,536 938,458" fill="url(#heroSketchWashLight)" />
            <polygon points="1094,452 1246,376 1246,460 1094,536" fill="url(#heroSketchWashShade)" />
            <polygon points="1094,452 1246,376 1246,460 1094,536" fill="url(#archHatchShade)" />
            <polygon points="912,363 1090,274 1272,365 1094,454" fill="url(#heroSketchWashLight)" />
            <polygon points="1094,454 1272,365 1272,377 1094,466" fill="url(#archHatchPlinth)" />

            <polygon points="1084,616 1218,549 1218,622 1084,689" fill="url(#heroGlassWash)" />
            <polygon points="890,536 1018,600 1018,666 890,602" fill="url(#heroGlassWash)" />
            <polygon points="1112,452 1222,397 1222,462 1112,517" fill="url(#heroGlassWash)" />
            <polygon points="962,396 1064,447 1064,506 962,455" fill="url(#heroGlassWash)" />
            <polygon points="1234,541 1268,524 1268,596 1234,613" fill="#9E7B4F" fillOpacity="0.48" />

            <ellipse cx="798" cy="624" rx="44" ry="24" fill="#1C314F" fillOpacity="0.08" />
            <ellipse cx="1334" cy="488" rx="34" ry="20" fill="#1C314F" fillOpacity="0.08" />
          </g>

          {/* STAGE 1: TOPOGRAPHIC CONTOUR LINES */}
          <g id="layer-terrain" fill="none" strokeLinecap="round">
            <path pathLength="100" className="svg-contour-1" stroke="#1C314F" strokeWidth="0.9" strokeOpacity="0.24" d="M-40 165 C140 142, 290 198, 470 176 C640 155, 790 98, 980 124 C1150 148, 1290 198, 1480 172" />
            <path pathLength="100" className="svg-contour-2" stroke="#162B49" strokeWidth="1.15" strokeOpacity="0.28" d="M-40 248 C170 218, 340 278, 540 246 C720 216, 860 166, 1060 192 C1220 212, 1340 256, 1480 232" />
            <path pathLength="100" className="svg-contour-1" stroke="#1C314F" strokeWidth="0.85" strokeOpacity="0.22" d="M-40 338 C160 306, 360 368, 580 330 C760 298, 900 244, 1110 272 C1260 292, 1360 332, 1480 310" />
            <path pathLength="100" className="svg-contour-2" stroke="#162B49" strokeWidth="1.05" strokeOpacity="0.26" d="M-40 432 C190 402, 410 458, 630 418 C810 385, 950 334, 1160 362 C1295 380, 1385 415, 1480 398" />
            <path pathLength="100" className="svg-contour-1" stroke="#1C314F" strokeWidth="0.95" strokeOpacity="0.28" d="M-40 535 C210 502, 445 556, 680 512 C865 478, 1020 422, 1230 452 C1335 466, 1410 492, 1480 480" />
            <path pathLength="100" className="svg-contour-2" stroke="#162B49" strokeWidth="1.2" strokeOpacity="0.32" d="M-40 642 C230 606, 485 654, 735 604 C925 566, 1095 508, 1295 540 C1375 552, 1430 572, 1480 564" />
            <path pathLength="100" className="svg-contour-1" stroke="#1C314F" strokeWidth="0.9" strokeOpacity="0.26" d="M120 880 C340 770, 560 735, 790 682 C985 636, 1165 588, 1355 620 C1415 630, 1450 642, 1480 638" />
            <path pathLength="100" className="svg-contour-2" stroke="#162B49" strokeWidth="1" strokeOpacity="0.24" d="M390 880 C560 804, 740 778, 930 736 C1110 696, 1280 658, 1480 698" />
            <path pathLength="100" className="svg-contour-2" stroke="#162B49" strokeWidth="0.8" strokeOpacity="0.26" d="M710 650 C780 605, 865 572, 950 532" />
            <path pathLength="100" className="svg-contour-1" stroke="#1C314F" strokeWidth="0.8" strokeOpacity="0.24" d="M1230 684 C1310 658, 1395 642, 1480 648" />
          </g>

          {/* SURVEY META & CALLOUTS */}
          <g id="layer-survey-meta" className="svg-survey-meta">
            <g transform="translate(652, 168)">
              <circle cx="0" cy="0" r="6" fill="none" stroke="#9E7B4F" strokeWidth="1.1" />
              <line x1="-10" y1="0" x2="10" y2="0" stroke="#9E7B4F" strokeWidth="0.9" />
              <line x1="0" y1="-10" x2="0" y2="10" stroke="#9E7B4F" strokeWidth="0.9" />
              <circle cx="0" cy="0" r="1.8" fill="#9E7B4F" />
              <text x="13" y="4" fill="#9E7B4F" fontFamily="Spline Sans Mono, monospace" fontSize="10" letterSpacing="0.06em">
                BM-01 · +107.50
              </text>
            </g>

            <g transform="translate(768, 542)">
              <circle cx="0" cy="0" r="5" fill="none" stroke="#9E7B4F" strokeWidth="1" />
              <line x1="-8" y1="0" x2="8" y2="0" stroke="#9E7B4F" strokeWidth="0.85" />
              <line x1="0" y1="-8" x2="0" y2="8" stroke="#9E7B4F" strokeWidth="0.85" />
              <circle cx="0" cy="0" r="1.6" fill="#9E7B4F" />
              <text x="11" y="3" fill="#9E7B4F" fontFamily="Spline Sans Mono, monospace" fontSize="9.5" letterSpacing="0.05em">
                EST-02 · +103.00
              </text>
            </g>

            <g transform="translate(1292, 238)">
              <polygon points="0,-6 5.5,4 -5.5,4" fill="none" stroke="#9E7B4F" strokeWidth="1" />
              <circle cx="0" cy="0.5" r="1.4" fill="#9E7B4F" />
              <text x="10" y="3" fill="#162B49" fillOpacity="0.65" fontFamily="Spline Sans Mono, monospace" fontSize="9.5" letterSpacing="0.05em">
                PR-04 · +106.00
              </text>
            </g>

            <g stroke="#162B49" strokeOpacity="0.28" fill="none">
              <line x1="775" y1="584" x2="1125" y2="758" strokeWidth="0.6" strokeDasharray="4 4" />
              <line x1="1030" y1="742" x2="1370" y2="572" strokeWidth="0.6" strokeDasharray="4 4" />
              <line x1="875" y1="344" x2="1115" y2="262" strokeWidth="0.55" strokeDasharray="3 4" />
              <line x1="1068" y1="263" x2="1308" y2="383" strokeWidth="0.55" strokeDasharray="3 4" />
              <line x1="820" y1="630" x2="820" y2="664" strokeWidth="0.55" strokeDasharray="2 3" />
              <line x1="1062" y1="750" x2="1062" y2="788" strokeWidth="0.55" strokeDasharray="2 3" />
              <line x1="1326" y1="618" x2="1326" y2="652" strokeWidth="0.55" strokeDasharray="2 3" />
            </g>

            <g fill="#162B49" fillOpacity="0.6" fontFamily="Spline Sans Mono, monospace" fontSize="8.5" letterSpacing="0.06em">
              <line x1="1268" y1="286" x2="1332" y2="286" stroke="#9E7B4F" strokeWidth="0.7" strokeOpacity="0.65" />
              <text x="1338" y="289" fill="#9E7B4F">+6.60 AZOTEA</text>
              <line x1="1314" y1="486" x2="1364" y2="486" stroke="#162B49" strokeWidth="0.65" strokeOpacity="0.45" />
              <text x="1369" y="489">+3.40 N.L.B.</text>
              <line x1="1062" y1="766" x2="1118" y2="766" stroke="#162B49" strokeWidth="0.65" strokeOpacity="0.45" />
              <text x="1123" y="769">±0.00 N.P.T.</text>
            </g>

            <text x="168" y="226" fill="#162B49" fillOpacity="0.48" fontFamily="Spline Sans Mono, monospace" fontSize="9.5" letterSpacing="0.06em">+106.00</text>
            <text x="488" y="426" fill="#162B49" fillOpacity="0.48" fontFamily="Spline Sans Mono, monospace" fontSize="9.5" letterSpacing="0.06em">+104.50</text>
            <text x="640" y="616" fill="#162B49" fillOpacity="0.52" fontFamily="Spline Sans Mono, monospace" fontSize="9.5" letterSpacing="0.06em">+101.50</text>
          </g>

          {/* STAGE 2A: FOUNDATION PLINTH */}
          <g id="layer-foundation" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <polygon pathLength="100" className="svg-foundation" points="820,606 1062,726 1326,594 1084,474" stroke="#162B49" strokeWidth="1.35" />
            <polyline pathLength="100" className="svg-foundation" points="820,606 820,630 1062,750 1326,618 1326,594" stroke="#162B49" strokeWidth="1.35" />
            <line pathLength="100" className="svg-foundation" x1="1062" y1="726" x2="1062" y2="750" stroke="#162B49" strokeWidth="1.25" />
            <line pathLength="100" className="svg-foundation" x1="806" y1="599" x2="820" y2="606" stroke="#162B49" strokeWidth="0.7" strokeOpacity="0.55" />
            <line pathLength="100" className="svg-foundation" x1="1062" y1="726" x2="1076" y2="733" stroke="#162B49" strokeWidth="0.7" strokeOpacity="0.55" />
            <line pathLength="100" className="svg-foundation" x1="1326" y1="594" x2="1340" y2="587" stroke="#162B49" strokeWidth="0.7" strokeOpacity="0.55" />
          </g>

          {/* STAGE 2B: STRUCTURE & ROOFS */}
          <g id="layer-structure" fill="none" stroke="#162B49" strokeLinecap="round" strokeLinejoin="round">
            <polyline pathLength="100" className="svg-structure" strokeWidth="1.5" points="862,508 862,604 1062,704 1288,591 1288,495" />
            <line pathLength="100" className="svg-structure" strokeWidth="1.4" x1="1062" y1="608" x2="1062" y2="704" />
            <polygon pathLength="100" className="svg-structure" strokeWidth="1.55" points="838,498 1088,373 1314,486 1064,611" />
            <polyline pathLength="100" className="svg-structure" strokeWidth="1.2" points="838,498 838,510 1064,623 1314,498 1314,486" />
            <line pathLength="100" className="svg-structure" strokeWidth="1.2" x1="1064" y1="611" x2="1064" y2="623" />
            <line pathLength="100" className="svg-structure" strokeWidth="0.65" strokeOpacity="0.5" x1="822" y1="490" x2="838" y2="498" />
            <line pathLength="100" className="svg-structure" strokeWidth="0.65" strokeOpacity="0.5" x1="1064" y1="611" x2="1078" y2="618" />

            <polyline pathLength="100" className="svg-structure" strokeWidth="1.5" points="938,374 938,458 1094,536 1246,460 1246,376" />
            <line pathLength="100" className="svg-structure" strokeWidth="1.4" x1="1094" y1="452" x2="1094" y2="536" />
            <polygon pathLength="100" className="svg-structure" strokeWidth="1.6" points="912,363 1090,274 1272,365 1094,454" />
            <polyline pathLength="100" className="svg-structure" strokeWidth="1.2" points="912,363 912,375 1094,466 1272,377 1272,365" />
            <line pathLength="100" className="svg-structure" strokeWidth="1.2" x1="1094" y1="454" x2="1094" y2="466" />
            <line pathLength="100" className="svg-structure" strokeWidth="0.65" strokeOpacity="0.55" x1="896" y1="355" x2="912" y2="363" />
            <line pathLength="100" className="svg-structure" strokeWidth="0.65" strokeOpacity="0.55" x1="1090" y1="274" x2="1104" y2="267" />
            <line pathLength="100" className="svg-structure" strokeWidth="0.65" strokeOpacity="0.55" x1="1272" y1="365" x2="1286" y2="358" />
          </g>

          {/* STAGE 2C: DETAILS, GLAZING, STEPS & FOLIAGE */}
          <g id="layer-details" fill="none" stroke="#162B49" strokeLinecap="round" strokeLinejoin="round">
            <polygon pathLength="100" className="svg-details" strokeWidth="1.15" points="1084,616 1218,549 1218,622 1084,689" />
            <line pathLength="100" className="svg-details" strokeWidth="0.85" x1="1129" y1="594" x2="1129" y2="667" />
            <line pathLength="100" className="svg-details" strokeWidth="0.85" x1="1174" y1="571" x2="1174" y2="644" />
            <line pathLength="100" className="svg-details" strokeWidth="0.6" strokeOpacity="0.5" x1="1098" y1="620" x2="1118" y2="656" />
            <line pathLength="100" className="svg-details" strokeWidth="0.6" strokeOpacity="0.5" x1="1146" y1="595" x2="1162" y2="624" />

            <polygon pathLength="100" className="svg-details" strokeWidth="1.15" points="890,536 1018,600 1018,666 890,602" />
            <line pathLength="100" className="svg-details" strokeWidth="0.85" x1="954" y1="568" x2="954" y2="634" />
            <line pathLength="100" className="svg-details" strokeWidth="0.6" strokeOpacity="0.5" x1="908" y1="556" x2="928" y2="594" />

            <polygon pathLength="100" className="svg-details" strokeWidth="1.2" stroke="#9E7B4F" points="1234,541 1268,524 1268,596 1234,613" />
            <line pathLength="100" className="svg-details" strokeWidth="0.8" stroke="#9E7B4F" x1="1242" y1="573" x2="1242" y2="583" />

            <polyline pathLength="100" className="svg-details" strokeWidth="0.85" strokeOpacity="0.7" points="834,584 940,637 1054,580" />
            <line pathLength="100" className="svg-details" strokeWidth="0.7" strokeOpacity="0.6" x1="834" y1="584" x2="834" y2="604" />
            <line pathLength="100" className="svg-details" strokeWidth="0.7" strokeOpacity="0.6" x1="887" y1="610" x2="887" y2="630" />
            <line pathLength="100" className="svg-details" strokeWidth="0.7" strokeOpacity="0.6" x1="940" y1="637" x2="940" y2="657" />
            <line pathLength="100" className="svg-details" strokeWidth="0.75" strokeOpacity="0.65" x1="880" y1="486" x2="934" y2="459" />
            <line pathLength="100" className="svg-details" strokeWidth="0.75" strokeOpacity="0.65" x1="896" y1="494" x2="950" y2="467" />
            <line pathLength="100" className="svg-details" strokeWidth="0.75" strokeOpacity="0.65" x1="912" y1="502" x2="966" y2="475" />

            <polygon pathLength="100" className="svg-details" strokeWidth="1.15" points="1112,452 1222,397 1222,462 1112,517" />
            <line pathLength="100" className="svg-details" strokeWidth="0.85" x1="1167" y1="425" x2="1167" y2="490" />
            <line pathLength="100" className="svg-details" strokeWidth="0.6" strokeOpacity="0.5" x1="1126" y1="454" x2="1144" y2="486" />
            <polygon pathLength="100" className="svg-details" strokeWidth="1.15" points="962,396 1064,447 1064,506 962,455" />
            <line pathLength="100" className="svg-details" strokeWidth="0.85" x1="1013" y1="422" x2="1013" y2="481" />
            <line pathLength="100" className="svg-details" strokeWidth="0.6" strokeOpacity="0.5" x1="980" y1="414" x2="996" y2="446" />

            <polyline pathLength="100" className="svg-details" strokeWidth="1" points="1256,626 1304,650 1270,667 1222,643" />
            <polyline pathLength="100" className="svg-details" strokeWidth="1" points="1270,667 1318,691 1284,708 1236,684" />
            <polyline pathLength="100" className="svg-details" strokeWidth="0.9" strokeOpacity="0.75" points="1284,708 1332,732 1298,749 1250,725" />

            <path pathLength="100" className="svg-details" strokeWidth="0.95" strokeOpacity="0.72" d="M754 630 C752 604, 782 590, 808 602 C822 586, 852 598, 846 624 C842 644, 816 654, 786 650 C764 648, 756 640, 754 630 Z" />
            <path pathLength="100" className="svg-details" strokeWidth="0.65" strokeOpacity="0.48" d="M770 626 C776 610, 802 608, 822 618 M796 638 L796 664" />
            <path pathLength="100" className="svg-details" strokeWidth="0.95" strokeOpacity="0.72" d="M1298 486 C1298 466, 1324 456, 1348 466 C1368 474, 1374 494, 1360 508 C1344 520, 1312 514, 1298 486 Z" />
            <path pathLength="100" className="svg-details" strokeWidth="0.65" strokeOpacity="0.48" d="M1314 486 C1324 474, 1344 476, 1352 488 M1334 496 L1334 522" />
          </g>
        </svg>
      </div>

      {/* MOBILE/TABLET SUBTLE BACKGROUND CONTOURS */}
      <div className="lg:hidden pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <svg viewBox="0 0 600 720" preserveAspectRatio="xMidYMid slice" className="w-full h-full arch-svg-root">
          <g fill="none" strokeLinecap="round">
            <path pathLength="100" className="svg-contour-1" stroke="#1C314F" strokeWidth="0.9" strokeOpacity="0.2" d="M-30 120 C120 96, 260 156, 410 132 C510 116, 570 92, 630 108" />
            <path pathLength="100" className="svg-contour-2" stroke="#162B49" strokeWidth="1.05" strokeOpacity="0.22" d="M-30 210 C140 182, 290 240, 440 208 C520 190, 575 170, 630 184" />
            <path pathLength="100" className="svg-contour-1" stroke="#1C314F" strokeWidth="0.9" strokeOpacity="0.2" d="M-30 315 C160 286, 320 342, 480 302 C540 286, 585 272, 630 282" />
          </g>
        </svg>
      </div>
    </>
  );
}

export function HeroForegroundContours() {
  return (
    <>
      <div className="hidden lg:block pointer-events-none absolute inset-0 z-20" aria-hidden="true">
        <svg viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" className="w-full h-full arch-svg-root">
          <defs>
            <linearGradient id="headlineContourFade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
              <stop offset="38%" stopColor="#FFFFFF" stopOpacity="0.22" />
              <stop offset="72%" stopColor="#FFFFFF" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
            </linearGradient>
            <mask id="headlineContourMask">
              <rect x="0" y="0" width="1440" height="860" fill="url(#headlineContourFade)" />
            </mask>
          </defs>
          <g id="layer-headline-contours" mask="url(#headlineContourMask)" fill="none" strokeLinecap="round">
            <path pathLength="100" className="svg-contour-1" stroke="#162B49" strokeWidth="0.85" strokeOpacity="0.55" d="M-30 248 C170 218, 340 278, 540 246 C720 216, 860 166, 1060 192" />
            <path pathLength="100" className="svg-contour-2" stroke="#1C314F" strokeWidth="0.8" strokeOpacity="0.5" d="M-30 338 C160 306, 360 368, 580 330 C760 298, 900 244, 1110 272" />
            <path pathLength="100" className="svg-contour-1" stroke="#9E7B4F" strokeWidth="0.75" strokeOpacity="0.42" d="M510 176 C650 152, 795 104, 975 128" />
          </g>
        </svg>
      </div>

      {/* MOBILE/TABLET BORDERLESS ARCHITECTURAL ILLUSTRATION CONTINUATION */}
      <div className="lg:hidden relative z-10 w-full overflow-hidden -mt-2 pb-gutter-md" aria-hidden="true">
        <svg viewBox="680 240 720 520" className="w-full h-auto max-h-[250px] arch-svg-root" xmlns="http://www.w3.org/2000/svg">
          <g className="svg-materials">
            <polygon points="828,634 1062,750 1352,606 1118,490" fill="url(#archHatchPlinth)" opacity="0.75" />
            <polygon points="820,606 1062,726 1326,594 1084,474" fill="url(#heroTerraceWash)" />
            <polygon points="820,606 1062,726 1062,750 820,630" fill="#162B49" fillOpacity="0.07" />
            <polygon points="1062,726 1326,594 1326,618 1062,750" fill="url(#archHatchPlinth)" />
            <polygon points="862,508 1062,608 1062,704 862,604" fill="url(#heroSketchWashLight)" />
            <polygon points="1062,608 1288,495 1288,591 1062,704" fill="url(#heroSketchWashShade)" />
            <polygon points="1062,608 1288,495 1288,591 1062,704" fill="url(#archHatchShade)" />
            <polygon points="838,498 1088,373 1314,486 1064,611" fill="url(#heroSketchWashLight)" />
            <polygon points="1064,611 1314,486 1314,498 1064,623" fill="url(#archHatchPlinth)" />
            <polygon points="938,374 1094,452 1094,536 938,458" fill="url(#heroSketchWashLight)" />
            <polygon points="1094,452 1246,376 1246,460 1094,536" fill="url(#heroSketchWashShade)" />
            <polygon points="1094,452 1246,376 1246,460 1094,536" fill="url(#archHatchShade)" />
            <polygon points="912,363 1090,274 1272,365 1094,454" fill="url(#heroSketchWashLight)" />
            <polygon points="1084,616 1218,549 1218,622 1084,689" fill="url(#heroGlassWash)" />
            <polygon points="890,536 1018,600 1018,666 890,602" fill="url(#heroGlassWash)" />
            <polygon points="1112,452 1222,397 1222,462 1112,517" fill="url(#heroGlassWash)" />
            <polygon points="962,396 1064,447 1064,506 962,455" fill="url(#heroGlassWash)" />
            <polygon points="1234,541 1268,524 1268,596 1234,613" fill="#9E7B4F" fillOpacity="0.48" />
          </g>
          <g fill="none" strokeLinecap="round">
            <path pathLength="100" className="svg-contour-1" stroke="#1C314F" strokeWidth="1" strokeOpacity="0.32" d="M680 512 C865 478, 1020 422, 1230 452 C1320 464, 1370 480, 1410 475" />
            <path pathLength="100" className="svg-contour-2" stroke="#162B49" strokeWidth="1.2" strokeOpacity="0.35" d="M680 612 C905 572, 1090 508, 1295 540 C1355 550, 1390 562, 1410 558" />
            <path pathLength="100" className="svg-contour-1" stroke="#1C314F" strokeWidth="1" strokeOpacity="0.28" d="M730 704 C935 648, 1140 592, 1355 620 C1385 624, 1400 630, 1410 628" />
          </g>
          <g fill="none" stroke="#162B49" strokeLinecap="round" strokeLinejoin="round">
            <polygon pathLength="100" className="svg-foundation" points="820,606 1062,726 1326,594 1084,474" strokeWidth="1.35" />
            <polyline pathLength="100" className="svg-foundation" points="820,606 820,630 1062,750 1326,618 1326,594" strokeWidth="1.35" />
            <polyline pathLength="100" className="svg-structure" strokeWidth="1.5" points="862,508 862,604 1062,704 1288,591 1288,495" />
            <polygon pathLength="100" className="svg-structure" strokeWidth="1.55" points="838,498 1088,373 1314,486 1064,611" />
            <polyline pathLength="100" className="svg-structure" strokeWidth="1.5" points="938,374 938,458 1094,536 1246,460 1246,376" />
            <polygon pathLength="100" className="svg-structure" strokeWidth="1.6" points="912,363 1090,274 1272,365 1094,454" />
            <line pathLength="100" className="svg-structure" strokeWidth="0.65" strokeOpacity="0.55" x1="896" y1="355" x2="912" y2="363" />
            <line pathLength="100" className="svg-structure" strokeWidth="0.65" strokeOpacity="0.55" x1="1272" y1="365" x2="1286" y2="358" />
            <polygon pathLength="100" className="svg-details" strokeWidth="1.15" points="1084,616 1218,549 1218,622 1084,689" />
            <line pathLength="100" className="svg-details" strokeWidth="0.6" strokeOpacity="0.5" x1="1098" y1="620" x2="1118" y2="656" />
            <polygon pathLength="100" className="svg-details" strokeWidth="1.15" points="890,536 1018,600 1018,666 890,602" />
            <polygon pathLength="100" className="svg-details" strokeWidth="1.15" points="1112,452 1222,397 1222,462 1112,517" />
            <polygon pathLength="100" className="svg-details" strokeWidth="1.15" points="962,396 1064,447 1064,506 962,455" />
            <line pathLength="100" className="svg-details" strokeWidth="0.75" strokeOpacity="0.65" x1="880" y1="486" x2="934" y2="459" />
            <line pathLength="100" className="svg-details" strokeWidth="0.75" strokeOpacity="0.65" x1="896" y1="494" x2="950" y2="467" />
            <line pathLength="100" className="svg-details" strokeWidth="0.75" strokeOpacity="0.65" x1="912" y1="502" x2="966" y2="475" />
          </g>
        </svg>
      </div>
    </>
  );
}
