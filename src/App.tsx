import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { BOOKS, EDITION_OFFSETS, type BookItem } from './data/books';
import { BookCard } from './components/BookCard';
import { WhatsAppOfferModal } from './components/WhatsAppOfferModal';

const HERO_IMAGE_PATH = '/src/assets/images/hero_library_editorial_1797052267042.jpg';

export default function App() {
  const [query, setQuery] = useState('');
  const [heroImageFailed, setHeroImageFailed] = useState(false);
  const [selectedBook, setSelectedBook] = useState<{
    book: BookItem;
    coverUrl: string | null;
  } | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredBooks = useMemo(() => {
    if (!normalizedQuery) return BOOKS;
    return BOOKS.filter(
      (book) =>
        book.bengaliTitle.toLowerCase().includes(normalizedQuery) ||
        book.englishSearchQuery.toLowerCase().includes(normalizedQuery) ||
        book.author.toLowerCase().includes(normalizedQuery) ||
        String(book.id) === normalizedQuery
    );
  }, [normalizedQuery]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#141517]">
      {/* Editorial Hero Header & Bilingual Motivation */}
      <section className="relative overflow-hidden bg-[#101215] text-white">
        {!heroImageFailed && (
          <img
            src={HERO_IMAGE_PATH}
            alt="Quiet classic library shelves filled with hardcover books"
            onError={() => setHeroImageFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0D0F12]/80 via-[#0D0F12]/72 to-[#0D0F12]/92"
        />

        <div className="relative mx-auto max-w-4xl px-4 py-12 text-center sm:px-8 sm:py-16 md:py-20">
          <p className="text-xs font-medium tracking-wider text-[#D4BE92] sm:text-sm">
            Curated Reading Collection · <span className="tabular-nums">{BOOKS.length}</span> Volumes
          </p>

          <h1 className="mt-3 font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight text-white text-balance sm:mt-4 sm:text-5xl md:text-6xl">
            100+ Self Development E-Book
          </h1>

          {/* Golden-Bordered Highlight Offer Banner (no external redirect) */}
          <div className="mx-auto mt-6 max-w-2xl rounded-xl border border-amber-400/70 bg-gradient-to-r from-amber-950/80 via-amber-900/55 to-amber-950/80 px-4 py-4 text-center shadow-[0_0_28px_-4px_rgba(245,158,11,0.42)] sm:mt-7 sm:px-6 sm:py-5">
            <span className="inline-block rounded-md border border-amber-300/60 bg-gradient-to-r from-amber-500/30 via-yellow-500/25 to-amber-500/30 px-3 py-1 text-[11px] font-bold tracking-wider text-amber-200 sm:text-xs">
              🎉 LIFETIME ACCESS • JUST ₹199 ONCE
            </span>

            <p className="mt-3 text-sm font-bold leading-relaxed text-amber-300 sm:text-base md:text-[17px]">
              🔥 মাত্র ₹১৯৯ এককালীন পেমেন্ট — আজীবন অ্যাক্সেস পান ১০০+ সেরা ই-বুকের লাইফটাইম লাইব্রেরিতে!
            </p>

            <p className="mt-1.5 text-xs font-semibold leading-relaxed text-white sm:text-sm md:text-[15px]">
              ⚡ Limited Time Offer: Get Lifetime Access to 100+ Self-Development E-Books for Just ₹199 (One-Time Payment)!
            </p>
          </div>

          <div
            aria-hidden="true"
            className="mx-auto my-5 h-px w-16 bg-[#C6A76B]/70 sm:my-7 sm:w-20"
          />

          <div className="mx-auto max-w-2xl space-y-3 sm:space-y-4">
            <p className="text-sm font-medium leading-relaxed text-[#F5F3EE] sm:text-base md:text-lg">
              আজকের একটি বই, আগামীকালের সফল জীবনের চাবিকাঠি — আপনার চিন্তা ও জীবন বদলে দেওয়ার ১০০+ সেরা বইয়ের সম্ভার।
            </p>

            <p className="font-display text-lg italic leading-snug tracking-wide text-[#E2DDD2] sm:text-xl md:text-[1.4rem]">
              “A reader today, a leader tomorrow. Change your mindset, habits, and future with 100+ life-changing books.”
            </p>

            <div className="mx-auto max-w-xl border-t border-white/15 pt-3 sm:pt-4">
              <p className="text-xs font-normal leading-relaxed text-[#D8CFC0] sm:text-sm md:text-base">
                বিনিয়োগ যখন নিজের জ্ঞানে হয়, তার লভ্যাংশ পাওয়া যায় সারাজীবন।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Slim Sticky Instant Search Bar (compact mobile height <= 10% viewport) */}
      <div className="sticky top-0 z-30 border-b border-[#E6E6E3] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-3 sm:h-16 sm:gap-6 sm:px-6 lg:px-8">
          <label htmlFor="book-catalog-search" className="sr-only">
            Search Bengali or English book title or author
          </label>
          <div className="relative flex min-w-0 flex-1 items-center">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 h-4 w-4 text-[#6B6E75]"
              strokeWidth={1.75}
            />
            <input
              id="book-catalog-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search Bengali or English title, or author..."
              autoComplete="off"
              spellCheck={false}
              className="h-10 w-full rounded-lg border border-[#DCDCD8] bg-[#FAFAFA] pr-9 pl-9 text-sm text-[#141517] placeholder:text-[#73767D] transition-colors duration-150 focus:border-[#8A6B32] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6B32]/25 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-1.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[#6B6E75] transition-colors duration-150 hover:bg-[#ECECE8] hover:text-[#141517]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            )}
          </div>

          <p className="shrink-0 whitespace-nowrap text-xs font-medium text-[#5A5D64] tabular-nums sm:text-sm">
            {normalizedQuery ? `${filteredBooks.length} of ${BOOKS.length}` : `${BOOKS.length} books`}
          </p>
        </div>
      </div>

      {/* Main 111-Book Catalog — Strict 4-Books-Per-Row on ALL Devices */}
      <main className="mx-auto max-w-6xl px-2.5 pt-5 pb-16 sm:px-6 sm:pt-9 sm:pb-24 lg:px-8">
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-4 gap-x-2 gap-y-4 sm:gap-x-4 sm:gap-y-7 md:gap-x-6 md:gap-y-10">
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                editionOffset={EDITION_OFFSETS.get(book.id) ?? 0}
                eager={book.id <= 16}
                onSelect={(clickedBook, activeCoverUrl) =>
                  setSelectedBook({ book: clickedBook, coverUrl: activeCoverUrl })
                }
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center sm:py-28">
            <p className="font-display text-2xl font-semibold text-[#141517] sm:text-3xl">
              No matching books found
            </p>
            <p className="mt-2 text-sm text-[#5A5D64]">
              Try searching with another Bengali title, English title, or author name.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-6 cursor-pointer rounded-lg bg-[#141517] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2A2C31] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6B32] focus-visible:ring-offset-2 whitespace-nowrap"
            >
              Clear search
            </button>
          </div>
        )}
      </main>

      {/* Quiet Link-Free Colophon Footer */}
      <footer className="border-t border-[#E6E6E3] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-1.5 px-4 py-7 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p className="font-display text-base font-semibold tracking-tight text-[#141517]">
            100+ Self Development E-Book
          </p>
          <p className="text-xs text-[#666970] tabular-nums">
            Complete showcase · {BOOKS.length} books
          </p>
        </div>
      </footer>

      <WhatsAppOfferModal
        book={selectedBook?.book ?? null}
        coverUrl={selectedBook?.coverUrl ?? null}
        onClose={() => setSelectedBook(null)}
      />
    </div>
  );
}
