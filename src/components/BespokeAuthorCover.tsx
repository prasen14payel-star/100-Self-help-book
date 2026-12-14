import type { BookItem } from '../data/books';

export type BespokeCoverVariant = 'soul' | 'habit' | 'practice' | 'wealth';

function SoulIllustration() {
  return (
    <svg
      viewBox="0 0 400 600"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="soul-bg" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#070B24" />
          <stop offset="48%" stopColor="#121B4D" />
          <stop offset="100%" stopColor="#06091C" />
        </linearGradient>
        <radialGradient id="soul-aura" cx="0.5" cy="0.58" r="0.48">
          <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.55" />
          <stop offset="35%" stopColor="#D4AF37" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#070B24" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="soul-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF2BF" />
          <stop offset="50%" stopColor="#E2B94F" />
          <stop offset="100%" stopColor="#9C711A" />
        </linearGradient>
        <linearGradient id="soul-petal" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#D9A838" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#7C5410" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      <rect width="400" height="600" fill="url(#soul-bg)" />
      <rect width="400" height="600" fill="url(#soul-aura)" />

      {/* Cosmic starfield */}
      <g fill="#FCE9B2" opacity="0.65">
        <circle cx="52" cy="74" r="1.4" />
        <circle cx="118" cy="48" r="1" />
        <circle cx="294" cy="58" r="1.3" />
        <circle cx="348" cy="96" r="1.1" />
        <circle cx="64" cy="182" r="1" />
        <circle cx="332" cy="194" r="1.5" />
        <circle cx="88" cy="280" r="1.2" />
        <circle cx="314" cy="272" r="1" />
        <circle cx="48" cy="458" r="1.2" />
        <circle cx="352" cy="466" r="1.3" />
      </g>

      {/* Radiating golden light rays */}
      <g stroke="url(#soul-gold)" strokeLinecap="round" opacity="0.26">
        <line x1="200" y1="360" x2="200" y2="110" strokeWidth="1.5" />
        <line x1="200" y1="360" x2="80" y2="155" strokeWidth="1.2" />
        <line x1="200" y1="360" x2="320" y2="155" strokeWidth="1.2" />
        <line x1="200" y1="360" x2="35" y2="235" strokeWidth="1" />
        <line x1="200" y1="360" x2="365" y2="235" strokeWidth="1" />
        <line x1="200" y1="360" x2="25" y2="325" strokeWidth="0.9" />
        <line x1="200" y1="360" x2="375" y2="325" strokeWidth="0.9" />
        <line x1="200" y1="360" x2="140" y2="128" strokeWidth="0.9" />
        <line x1="200" y1="360" x2="260" y2="128" strokeWidth="0.9" />
      </g>

      {/* Sacred concentric mandala rings */}
      <circle cx="200" cy="348" r="118" fill="none" stroke="url(#soul-gold)" strokeWidth="1" strokeDasharray="3 5" opacity="0.5" />
      <circle cx="200" cy="348" r="96" fill="none" stroke="url(#soul-gold)" strokeWidth="1.2" opacity="0.45" />
      <circle cx="200" cy="348" r="72" fill="none" stroke="url(#soul-gold)" strokeWidth="0.9" opacity="0.35" />

      {/* Outer golden lotus petals */}
      <g stroke="#FFF1BE" strokeWidth="1">
        <path d="M200 416 C142 396 108 352 118 310 C150 326 178 360 200 416 Z" fill="url(#soul-petal)" opacity="0.68" />
        <path d="M200 416 C258 396 292 352 282 310 C250 326 222 360 200 416 Z" fill="url(#soul-petal)" opacity="0.68" />
        <path d="M200 422 C118 416 86 382 92 348 C134 354 170 380 200 422 Z" fill="url(#soul-petal)" opacity="0.54" />
        <path d="M200 422 C282 416 314 382 308 348 C266 354 230 380 200 422 Z" fill="url(#soul-petal)" opacity="0.54" />
      </g>

      {/* Inner luminous lotus crown */}
      <g stroke="#FFF5CF" strokeWidth="1.2">
        <path d="M200 416 C164 382 152 332 168 286 C188 312 198 356 200 416 Z" fill="url(#soul-petal)" opacity="0.88" />
        <path d="M200 416 C236 382 248 332 232 286 C212 312 202 356 200 416 Z" fill="url(#soul-petal)" opacity="0.88" />
        <path d="M200 418 C176 372 178 312 200 264 C222 312 224 372 200 418 Z" fill="url(#soul-petal)" />
      </g>

      {/* Meditative silhouette inside the lotus light */}
      <g fill="#0A0F2E" stroke="#FCE7A2" strokeWidth="1.2">
        <circle cx="200" cy="330" r="13" />
        <path d="M174 378 C174 356 184 346 200 346 C216 346 226 356 226 378 L242 396 C232 404 218 408 200 408 C182 408 168 404 158 396 Z" />
      </g>
      {/* Crown chakra spark */}
      <circle cx="200" cy="306" r="3" fill="#FFF8DC" />

      {/* Embossed gold foil frame */}
      <rect x="18" y="18" width="364" height="564" rx="6" fill="none" stroke="url(#soul-gold)" strokeWidth="2.2" opacity="0.85" />
      <rect x="26" y="26" width="348" height="548" rx="3" fill="none" stroke="url(#soul-gold)" strokeWidth="0.9" opacity="0.55" />
    </svg>
  );
}

function HabitIllustration() {
  return (
    <svg
      viewBox="0 0 400 600"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="habit-bg" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#0E172E" />
          <stop offset="48%" stopColor="#5E0E24" />
          <stop offset="100%" stopColor="#160916" />
        </linearGradient>
        <radialGradient id="habit-sunrise" cx="0.5" cy="0.46" r="0.46">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.62" />
          <stop offset="40%" stopColor="#F59E0B" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#450A18" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="habit-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      <rect width="400" height="600" fill="url(#habit-bg)" />
      <rect width="400" height="600" fill="url(#habit-sunrise)" />

      {/* Sunrise horizon beams */}
      <g stroke="#FDE68A" opacity="0.24">
        <line x1="200" y1="274" x2="40" y2="130" strokeWidth="1.4" />
        <line x1="200" y1="274" x2="115" y2="95" strokeWidth="1.2" />
        <line x1="200" y1="274" x2="200" y2="85" strokeWidth="1.6" />
        <line x1="200" y1="274" x2="285" y2="95" strokeWidth="1.2" />
        <line x1="200" y1="274" x2="360" y2="130" strokeWidth="1.4" />
      </g>

      {/* Lower labyrinth / maze lines representing breaking old loops */}
      <g stroke="#E2B96F" strokeWidth="1.8" fill="none" opacity="0.28">
        <rect x="64" y="346" width="272" height="122" rx="4" />
        <path d="M64 382 H164 V346 M236 346 V398 H336 M108 382 V432 H210 V398 M274 398 V446 H148 V468 M296 346 V374 H260" />
        <path d="M90 468 V414 H126 M312 468 V424 H240 V452" />
      </g>

      {/* Glowing compass star at the summit */}
      <circle cx="200" cy="274" r="32" fill="none" stroke="url(#habit-gold)" strokeWidth="1.6" opacity="0.85" />
      <polygon
        points="200,232 208,266 242,274 208,282 200,316 192,282 158,274 192,266"
        fill="url(#habit-gold)"
      />
      <circle cx="200" cy="274" r="5" fill="#FFFBEB" />

      {/* Ascending golden staircase breaking out of the maze */}
      <g fill="url(#habit-gold)" stroke="#FFF7D6" strokeWidth="0.9">
        <rect x="116" y="438" width="168" height="16" rx="2" opacity="0.72" />
        <rect x="132" y="416" width="136" height="16" rx="2" opacity="0.8" />
        <rect x="148" y="394" width="104" height="16" rx="2" opacity="0.88" />
        <rect x="164" y="372" width="72" height="16" rx="2" opacity="0.94" />
        <rect x="178" y="350" width="44" height="16" rx="2" />
        <polygon points="200,322 216,344 184,344" />
      </g>

      {/* Crimson & gold double embossed border */}
      <rect x="18" y="18" width="364" height="564" rx="6" fill="none" stroke="url(#habit-gold)" strokeWidth="2.2" opacity="0.88" />
      <rect x="26" y="26" width="348" height="548" rx="3" fill="none" stroke="url(#habit-gold)" strokeWidth="0.9" opacity="0.52" />
    </svg>
  );
}

function PracticeIllustration() {
  return (
    <svg
      viewBox="0 0 400 600"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="practice-bg" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#05261F" />
          <stop offset="52%" stopColor="#0D4539" />
          <stop offset="100%" stopColor="#041914" />
        </linearGradient>
        <radialGradient id="practice-glow" cx="0.5" cy="0.48" r="0.46">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.52" />
          <stop offset="45%" stopColor="#C9A24B" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#041914" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="practice-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C7" />
          <stop offset="50%" stopColor="#DFB753" />
          <stop offset="100%" stopColor="#946D1B" />
        </linearGradient>
      </defs>

      <rect width="400" height="600" fill="url(#practice-bg)" />
      <rect width="400" height="600" fill="url(#practice-glow)" />

      {/* Morning sun crest */}
      <circle cx="200" cy="296" r="46" fill="url(#practice-gold)" opacity="0.22" />
      <circle cx="200" cy="296" r="28" fill="url(#practice-gold)" opacity="0.4" />
      <g stroke="#FDE68A" strokeWidth="1.2" opacity="0.3">
        <line x1="200" y1="226" x2="200" y2="254" />
        <line x1="148" y1="244" x2="168" y2="264" />
        <line x1="252" y1="244" x2="232" y2="264" />
        <line x1="124" y1="286" x2="152" y2="290" />
        <line x1="276" y1="286" x2="248" y2="290" />
      </g>

      {/* Mountain peak summit */}
      <polygon points="82,424 166,312 238,424" fill="#0B3B31" stroke="url(#practice-gold)" strokeWidth="1.2" opacity="0.88" />
      <polygon points="168,424 248,322 324,424" fill="#083027" stroke="url(#practice-gold)" strokeWidth="1.1" opacity="0.85" />
      <polygon points="116,424 200,292 284,424" fill="#0F473B" stroke="url(#practice-gold)" strokeWidth="1.6" />
      {/* Sunlit snow/gold crest on main peak */}
      <polygon points="200,292 222,326 205,318 197,330 182,320" fill="url(#practice-gold)" opacity="0.9" />

      {/* Symmetrical golden laurel wreath framing summit */}
      <g fill="url(#practice-gold)" stroke="#FFF2C2" strokeWidth="0.6">
        {/* Left laurel arc */}
        <path d="M196 446 C128 438 88 386 92 318 C96 278 118 248 144 234" fill="none" stroke="url(#practice-gold)" strokeWidth="1.8" />
        <ellipse cx="142" cy="434" rx="11" ry="5.5" transform="rotate(-28 142 434)" />
        <ellipse cx="116" cy="410" rx="11" ry="5.5" transform="rotate(-48 116 410)" />
        <ellipse cx="99" cy="378" rx="11" ry="5.5" transform="rotate(-68 99 378)" />
        <ellipse cx="92" cy="342" rx="11" ry="5.5" transform="rotate(-84 92 342)" />
        <ellipse cx="98" cy="306" rx="11" ry="5.5" transform="rotate(-64 98 306)" />
        <ellipse cx="114" cy="272" rx="11" ry="5.5" transform="rotate(-46 114 272)" />
        <ellipse cx="136" cy="244" rx="10" ry="5" transform="rotate(-30 136 244)" />

        {/* Right laurel arc */}
        <path d="M204 446 C272 438 312 386 308 318 C304 278 282 248 256 234" fill="none" stroke="url(#practice-gold)" strokeWidth="1.8" />
        <ellipse cx="258" cy="434" rx="11" ry="5.5" transform="rotate(28 258 434)" />
        <ellipse cx="284" cy="410" rx="11" ry="5.5" transform="rotate(48 284 410)" />
        <ellipse cx="301" cy="378" rx="11" ry="5.5" transform="rotate(68 301 378)" />
        <ellipse cx="308" cy="342" rx="11" ry="5.5" transform="rotate(84 308 342)" />
        <ellipse cx="302" cy="306" rx="11" ry="5.5" transform="rotate(64 302 306)" />
        <ellipse cx="286" cy="272" rx="11" ry="5.5" transform="rotate(46 286 272)" />
        <ellipse cx="264" cy="244" rx="10" ry="5" transform="rotate(30 264 244)" />
      </g>

      {/* Embossed gold frame */}
      <rect x="18" y="18" width="364" height="564" rx="6" fill="none" stroke="url(#practice-gold)" strokeWidth="2.2" opacity="0.88" />
      <rect x="26" y="26" width="348" height="548" rx="3" fill="none" stroke="url(#practice-gold)" strokeWidth="0.9" opacity="0.54" />
    </svg>
  );
}

function WealthIllustration() {
  return (
    <svg
      viewBox="0 0 400 600"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wealth-bg" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#090A0D" />
          <stop offset="50%" stopColor="#1A1B22" />
          <stop offset="100%" stopColor="#08090B" />
        </linearGradient>
        <radialGradient id="wealth-glow" cx="0.5" cy="0.52" r="0.46">
          <stop offset="0%" stopColor="#FCE79C" stopOpacity="0.42" />
          <stop offset="48%" stopColor="#D4AF37" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#090A0D" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wealth-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF5CC" />
          <stop offset="50%" stopColor="#E6BC4C" />
          <stop offset="100%" stopColor="#9A6E14" />
        </linearGradient>
      </defs>

      <rect width="400" height="600" fill="url(#wealth-bg)" />
      <rect width="400" height="600" fill="url(#wealth-glow)" />

      {/* Subtle architectural financial grid */}
      <g stroke="#E5BD55" strokeWidth="0.6" opacity="0.14">
        <line x1="60" y1="260" x2="340" y2="260" />
        <line x1="60" y1="310" x2="340" y2="310" />
        <line x1="60" y1="360" x2="340" y2="360" />
        <line x1="60" y1="410" x2="340" y2="410" />
        <line x1="60" y1="460" x2="340" y2="460" />
        <line x1="110" y1="250" x2="110" y2="470" />
        <line x1="170" y1="250" x2="170" y2="470" />
        <line x1="230" y1="250" x2="230" y2="470" />
        <line x1="290" y1="250" x2="290" y2="470" />
      </g>

      {/* Sovereign gold coin / diamond crest emblem */}
      <circle cx="200" cy="306" r="64" fill="none" stroke="url(#wealth-gold)" strokeWidth="2" opacity="0.65" />
      <circle cx="200" cy="306" r="54" fill="none" stroke="url(#wealth-gold)" strokeWidth="0.9" strokeDasharray="4 4" opacity="0.55" />
      <polygon points="200,256 244,306 200,356 156,306" fill="url(#wealth-gold)" opacity="0.22" stroke="url(#wealth-gold)" strokeWidth="1.6" />
      <polygon points="200,272 228,306 200,340 172,306" fill="none" stroke="#FFF4C4" strokeWidth="1.2" opacity="0.85" />

      {/* Rising golden growth bars */}
      <g fill="url(#wealth-gold)" opacity="0.34">
        <rect x="86" y="420" width="24" height="40" rx="2" />
        <rect x="136" y="398" width="24" height="62" rx="2" />
        <rect x="186" y="378" width="24" height="82" rx="2" />
        <rect x="236" y="352" width="24" height="108" rx="2" />
        <rect x="286" y="316" width="24" height="144" rx="2" />
      </g>

      {/* Crisp rising golden growth trend line & nodes */}
      <polyline
        points="82,434 148,402 198,388 248,342 316,274"
        fill="none"
        stroke="url(#wealth-gold)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon points="324,266 300,272 316,288" fill="#FFF3C4" />
      <g fill="#FFF5CF" stroke="#9A6E14" strokeWidth="1.5">
        <circle cx="82" cy="434" r="4.5" />
        <circle cx="148" cy="402" r="4.5" />
        <circle cx="198" cy="388" r="4.5" />
        <circle cx="248" cy="342" r="4.5" />
      </g>

      {/* Luxury beveled gold border with notched corners */}
      <rect x="18" y="18" width="364" height="564" rx="6" fill="none" stroke="url(#wealth-gold)" strokeWidth="2.2" opacity="0.9" />
      <rect x="26" y="26" width="348" height="548" rx="3" fill="none" stroke="url(#wealth-gold)" strokeWidth="0.9" opacity="0.55" />
    </svg>
  );
}

export function BespokeAuthorCover({
  book,
  variant,
}: {
  book: BookItem;
  variant: BespokeCoverVariant;
}) {
  return (
    <div className="relative h-full w-full select-none overflow-hidden bg-[#0B0D14]">
      {variant === 'soul' && <SoulIllustration />}
      {variant === 'habit' && <HabitIllustration />}
      {variant === 'practice' && <PracticeIllustration />}
      {variant === 'wealth' && <WealthIllustration />}

      {/* Metallic gold foil typography overlay */}
      <div className="relative flex h-full w-full flex-col justify-between px-2.5 py-2.5 pl-3 sm:px-5 sm:py-5 sm:pl-5.5 md:px-6 md:py-6">
        {/* Top edition signature */}
        <div className="text-center">
          <p className="font-display text-[6px] font-semibold tracking-[0.18em] uppercase text-[#F5DC93]/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] sm:text-[9px] md:text-[10px]">
            Collector Edition
          </p>
        </div>

        {/* Main title lockup */}
        <div className="mb-auto mt-2 text-center sm:mt-3 md:mt-4">
          <h3 className="font-display text-[11px] font-bold leading-[1.12] tracking-tight text-[#FFF1C2] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] text-balance sm:text-[17px] sm:leading-[1.14] md:text-[22px]">
            {book.bengaliTitle}
          </h3>
          <div
            aria-hidden="true"
            className="mx-auto mt-1 h-px w-8 bg-gradient-to-r from-transparent via-[#F6DC8C]/85 to-transparent sm:mt-2 sm:w-16"
          />
        </div>

        {/* Bottom gold-embossed author imprint */}
        <div className="mt-auto text-center">
          <p className="font-display text-[7px] font-semibold tracking-[0.14em] uppercase text-[#F8E4A8] drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] sm:text-[10.5px] md:text-xs">
            {book.author}
          </p>
        </div>
      </div>
    </div>
  );
}
