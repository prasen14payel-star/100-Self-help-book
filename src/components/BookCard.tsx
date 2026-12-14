import { useEffect, useRef, useState } from 'react';
import type { BookItem } from '../data/books';
import {
  getCachedBookCovers,
  orderCandidatesForEdition,
  resolveBookCovers,
  resolveSecondaryOpenLibraryCovers,
} from '../services/coverResolver';
import { ArtisticBookCover } from './ArtisticBookCover';

const RAZORPAY_URL = 'https://pages.razorpay.com/pl_UBYhdL0ZIVBjKu/view';

interface BookCardProps {
  book: BookItem;
  editionOffset: number;
  eager?: boolean;
}

export function BookCard({ book, editionOffset, eager = false }: BookCardProps) {
  const cardRef = useRef<HTMLAnchorElement | null>(null);
  const isMountedRef = useRef(true);
  const [shouldFetch, setShouldFetch] = useState(eager);
  const [candidates, setCandidates] = useState<string[]>(() => {
    if (book.customCoverUrl) {
      return [book.customCoverUrl];
    }
    const cached = getCachedBookCovers(book);
    return cached ? orderCandidatesForEdition(cached, editionOffset) : [];
  });
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [triedSecondary, setTriedSecondary] = useState(false);
  const [imageReady, setImageReady] = useState(false);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (shouldFetch || book.customCoverUrl) return;
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldFetch(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldFetch(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldFetch, book.customCoverUrl]);

  useEffect(() => {
    if (book.customCoverUrl || !shouldFetch || candidates.length > 0) return;
    let cancelled = false;
    const priority = eager ? 10 : 1;

    resolveBookCovers(book, priority).then((urls) => {
      if (cancelled || urls.length === 0) return;
      setCandidates(orderCandidatesForEdition(urls, editionOffset));
      setCandidateIndex(0);
    });

    return () => {
      cancelled = true;
    };
  }, [shouldFetch, candidates.length, book, editionOffset, eager]);

  const activeUrl = candidateIndex < candidates.length ? candidates[candidateIndex] : null;

  const advanceCandidate = () => {
    setImageReady(false);
    const nextIndex = candidateIndex + 1;
    if (nextIndex < candidates.length) {
      setCandidateIndex(nextIndex);
      return;
    }

    if (book.customCoverUrl) {
      setCandidateIndex(candidates.length);
      return;
    }

    if (!triedSecondary) {
      setTriedSecondary(true);
      const snapshot = candidates;
      resolveSecondaryOpenLibraryCovers(book, 2).then((merged) => {
        if (!isMountedRef.current) return;
        const attempted = new Set(snapshot);
        const fresh = orderCandidatesForEdition(
          merged.filter((url) => !attempted.has(url)),
          editionOffset
        );
        if (fresh.length > 0) {
          setCandidates([...snapshot, ...fresh]);
          setCandidateIndex(snapshot.length);
        } else {
          setCandidateIndex(snapshot.length);
        }
      });
      return;
    }

    setCandidateIndex(candidates.length);
  };

  return (
    <article className="min-w-0">
      <a
        ref={cardRef}
        href={RAZORPAY_URL}
        aria-label={`${book.id}. ${book.bengaliTitle} — ${book.author}`}
        className="group block w-full min-w-0 cursor-pointer text-center no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6B32] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA] rounded-[4px] sm:rounded-md"
      >
        <div className="book-elevation relative aspect-[2/3] w-full overflow-hidden rounded-[4px] bg-[#EAEAE6] transition-transform duration-200 ease-out group-hover:scale-[1.03] group-hover:-translate-y-1 sm:rounded-md md:rounded-lg">
          <ArtisticBookCover book={book} size="grid" />

          {activeUrl && (
            <img
              src={activeUrl}
              alt={`${book.englishSearchQuery} by ${book.author} book cover`}
              referrerPolicy="no-referrer"
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              onLoad={(event) => {
                const { naturalWidth, naturalHeight } = event.currentTarget;
                const aspect = naturalHeight > 0 ? naturalWidth / naturalHeight : 0;
                if (book.customCoverUrl) {
                  if (naturalWidth > 0 && naturalHeight > 0) {
                    setImageReady(true);
                  } else {
                    advanceCandidate();
                  }
                  return;
                }
                // Reject tiny 1px trackers or malformed placeholder stubs.
                if (naturalWidth >= 60 && naturalHeight >= 80 && aspect >= 0.42 && aspect <= 0.96) {
                  setImageReady(true);
                } else {
                  advanceCandidate();
                }
              }}
              onError={advanceCandidate}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out ${
                imageReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Subtle unifying book-spine crease & page sheen overlay */}
          <div
            aria-hidden="true"
            className="book-spine-sheen pointer-events-none absolute inset-0 rounded-[4px] sm:rounded-md md:rounded-lg"
          />
        </div>

        <h2 className="mt-1.5 line-clamp-2 break-words text-center text-[10px] font-semibold leading-[1.3] text-[#141517] sm:mt-2.5 sm:text-xs sm:leading-snug md:mt-3 md:text-sm">
          {book.bengaliTitle}
        </h2>
        <p className="mt-0.5 hidden truncate text-center text-[11px] font-normal text-[#5A5D64] sm:block md:text-xs">
          {book.author}
        </p>
      </a>
    </article>
  );
}
