import type { BookItem } from '../data/books';

interface CoverTheme {
  surface: string;
  frame: string;
  accent: string;
  title: string;
  subtitle: string;
  author: string;
  band?: string;
}

const COVER_THEMES: readonly CoverTheme[] = [
  {
    surface: 'bg-gradient-to-br from-[#16181D] via-[#1D2027] to-[#111318]',
    frame: 'border-[#C6A76B]/40',
    accent: 'text-[#C6A76B]',
    title: 'text-[#F6F3EC]',
    subtitle: 'text-[#D6C7A9]/80',
    author: 'text-[#C9CDD6]',
  },
  {
    surface: 'bg-gradient-to-br from-[#132921] via-[#19362C] to-[#0E1F19]',
    frame: 'border-[#CBB68A]/35',
    accent: 'text-[#CBB68A]',
    title: 'text-[#F4F1EA]',
    subtitle: 'text-[#CFE0D8]/75',
    author: 'text-[#C4D3CC]',
  },
  {
    surface: 'bg-gradient-to-br from-[#152338] via-[#1D314F] to-[#101B2B]',
    frame: 'border-[#C9B38C]/38',
    accent: 'text-[#C9B38C]',
    title: 'text-[#F5F6F8]',
    subtitle: 'text-[#CBD6E6]/78',
    author: 'text-[#BCC9DC]',
  },
  {
    surface: 'bg-[#F2EFE8]',
    frame: 'border-[#1E252E]/22',
    accent: 'text-[#7F2323]',
    title: 'text-[#17191C]',
    subtitle: 'text-[#4B4F56]',
    author: 'text-[#3A3E45]',
    band: 'bg-[#1D242D]/8',
  },
  {
    surface: 'bg-gradient-to-br from-[#3B171B] via-[#4D1E24] to-[#2B1013]',
    frame: 'border-[#DFC496]/38',
    accent: 'text-[#DFC496]',
    title: 'text-[#FAF5EC]',
    subtitle: 'text-[#EBD8BA]/78',
    author: 'text-[#DFCDD0]',
  },
  {
    surface: 'bg-gradient-to-br from-[#23201E] via-[#302B27] to-[#181614]',
    frame: 'border-[#CFAF7E]/38',
    accent: 'text-[#CFAF7E]',
    title: 'text-[#F7F3EC]',
    subtitle: 'text-[#DDD1BF]/76',
    author: 'text-[#CEC6BC]',
  },
  {
    surface: 'bg-gradient-to-br from-[#112A30] via-[#173A42] to-[#0C1F24]',
    frame: 'border-[#C9BA98]/36',
    accent: 'text-[#C9BA98]',
    title: 'text-[#F3F6F6]',
    subtitle: 'text-[#C6DADD]/76',
    author: 'text-[#B9CFD3]',
  },
  {
    surface: 'bg-[#F4F1EB]',
    frame: 'border-[#7C2D12]/28',
    accent: 'text-[#7C2D12]',
    title: 'text-[#1A1816]',
    subtitle: 'text-[#524B44]',
    author: 'text-[#3F3A35]',
    band: 'bg-[#7C2D12]/6',
  },
  {
    surface: 'bg-gradient-to-br from-[#1D1E34] via-[#272947] to-[#141526]',
    frame: 'border-[#CBC1A8]/35',
    accent: 'text-[#D3C6A4]',
    title: 'text-[#F5F5F9]',
    subtitle: 'text-[#D0D2E6]/78',
    author: 'text-[#C1C4DA]',
  },
  {
    surface: 'bg-gradient-to-br from-[#252B22] via-[#31392D] to-[#1B2019]',
    frame: 'border-[#CFC19E]/35',
    accent: 'text-[#CFC19E]',
    title: 'text-[#F4F2EC]',
    subtitle: 'text-[#D5D9CE]/76',
    author: 'text-[#C6CBBF]',
  },
];

function CoverOrnament({ variant, className }: { variant: number; className: string }) {
  switch (variant % 6) {
    case 0:
      return (
        <svg viewBox="0 0 64 24" fill="none" aria-hidden="true" className={className}>
          <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="1" />
          <polygon points="32,4 40,12 32,20 24,12" stroke="currentColor" strokeWidth="1" />
          <circle cx="32" cy="12" r="2" fill="currentColor" />
          <line x1="42" y1="12" x2="62" y2="12" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 64 28" fill="none" aria-hidden="true" className={className}>
          <path d="M12 24 A20 20 0 0 1 52 24" stroke="currentColor" strokeWidth="1" />
          <path d="M20 24 A12 12 0 0 1 44 24" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
          <line x1="6" y1="24" x2="58" y2="24" stroke="currentColor" strokeWidth="1" />
          <circle cx="32" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 64 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="32" cy="12" r="8" stroke="currentColor" strokeWidth="1" />
          <line x1="32" y1="1" x2="32" y2="23" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
          <line x1="8" y1="12" x2="56" y2="12" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 64 24" fill="none" aria-hidden="true" className={className}>
          <rect x="24" y="4" width="16" height="16" stroke="currentColor" strokeWidth="1" />
          <rect x="28" y="8" width="8" height="8" stroke="currentColor" strokeWidth="0.8" opacity="0.75" />
          <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="0.9" />
          <line x1="44" y1="12" x2="60" y2="12" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 64 26" fill="none" aria-hidden="true" className={className}>
          <line x1="20" y1="22" x2="20" y2="12" stroke="currentColor" strokeWidth="1.2" />
          <line x1="26" y1="22" x2="26" y2="8" stroke="currentColor" strokeWidth="1.2" />
          <line x1="32" y1="22" x2="32" y2="4" stroke="currentColor" strokeWidth="1.2" />
          <line x1="38" y1="22" x2="38" y2="8" stroke="currentColor" strokeWidth="1.2" />
          <line x1="44" y1="22" x2="44" y2="12" stroke="currentColor" strokeWidth="1.2" />
          <line x1="10" y1="22" x2="54" y2="22" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 24" fill="none" aria-hidden="true" className={className}>
          <line x1="6" y1="9" x2="58" y2="9" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
          <line x1="16" y1="15" x2="48" y2="15" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
          <circle cx="32" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
  }
}

interface ArtisticBookCoverProps {
  book: BookItem;
  size?: 'grid' | 'modal';
}

export function ArtisticBookCover({ book, size = 'grid' }: ArtisticBookCoverProps) {
  // Spread themes across both horizontal 4-column neighbors and vertical rows.
  const themeIndex = ((book.id - 1) * 3) % COVER_THEMES.length;
  const theme = COVER_THEMES[themeIndex];
  const catalogNo = String(book.id).padStart(3, '0');
  const showEnglishSubtitle =
    book.bengaliTitle.trim().toLowerCase() !== book.englishSearchQuery.trim().toLowerCase();

  const isModal = size === 'modal';

  return (
    <div
      className={`relative h-full w-full select-none overflow-hidden ${theme.surface}`}
    >
      {theme.band && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-[24%] bottom-[26%] ${theme.band}`}
        />
      )}

      {/* Inset classic editorial frame */}
      <div
        className={`relative flex h-full w-full flex-col justify-between ${
          isModal ? 'p-5' : 'p-1.5 sm:p-3 md:p-3.5'
        }`}
      >
        <div
          className={`flex h-full w-full flex-col justify-between border ${theme.frame} ${
            isModal ? 'px-5 py-5 pl-6' : 'px-1.5 py-1.5 pl-2 sm:px-3 sm:py-3 sm:pl-3.5 md:px-4 md:py-4'
          }`}
        >
          {/* Top catalog numeral */}
          <div className="flex items-center justify-between">
            <span
              className={`font-display tabular-nums leading-none tracking-widest opacity-80 ${theme.accent} ${
                isModal ? 'text-xs' : 'text-[6px] sm:text-[9px] md:text-[10px]'
              }`}
            >
              No. {catalogNo}
            </span>
            <span
              className={`font-display leading-none tracking-wider opacity-70 ${theme.accent} ${
                isModal ? 'text-[11px]' : 'hidden sm:inline sm:text-[8px] md:text-[9px]'
              }`}
            >
              Edition
            </span>
          </div>

          {/* Center typographic title lockup & geometric press ornament */}
          <div className="my-auto flex flex-col items-center text-center">
            <CoverOrnament
              variant={book.id}
              className={`${theme.accent} opacity-75 ${
                isModal ? 'mb-4 h-5 w-16' : 'mb-1 h-2.5 w-8 sm:mb-2.5 sm:h-4 sm:w-12 md:mb-3 md:h-4.5 md:w-14'
              }`}
            />
            <p
              className={`font-semibold text-balance break-words ${theme.title} ${
                isModal
                  ? 'text-xl leading-snug'
                  : 'line-clamp-3 text-[8.5px] leading-[1.2] sm:text-xs sm:leading-snug md:text-[15px] md:leading-[1.28]'
              }`}
            >
              {book.bengaliTitle}
            </p>
            {showEnglishSubtitle && (
              <p
                className={`font-display italic ${theme.subtitle} ${
                  isModal
                    ? 'mt-2.5 text-sm leading-snug'
                    : 'mt-0.5 hidden line-clamp-2 sm:mt-1.5 sm:block sm:text-[10px] sm:leading-tight md:text-xs'
                }`}
              >
                {book.englishSearchQuery}
              </p>
            )}
          </div>

          {/* Bottom author credit & subtle imprint */}
          <div className="flex flex-col items-center text-center">
            <div
              aria-hidden="true"
              className={`w-2/5 border-t ${theme.frame} ${
                isModal ? 'mb-3' : 'mb-1 sm:mb-2'
              }`}
            />
            <p
              className={`w-full truncate font-medium tracking-wide ${theme.author} ${
                isModal ? 'text-xs' : 'text-[6.5px] leading-tight sm:text-[9px] md:text-[11px]'
              }`}
            >
              {book.author}
            </p>
            <p
              className={`font-display tracking-wider opacity-65 ${theme.accent} ${
                isModal ? 'mt-1 text-[10px]' : 'hidden md:mt-0.5 md:block md:text-[9px]'
              }`}
            >
              সংগ্রহ সংস্করণ
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
