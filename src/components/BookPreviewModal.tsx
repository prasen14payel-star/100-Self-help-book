import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { BookItem } from '../data/books';
import { ArtisticBookCover } from './ArtisticBookCover';

interface BookPreviewModalProps {
  book: BookItem | null;
  coverUrl: string | null;
  onClose: () => void;
}

export function BookPreviewModal({ book, coverUrl, onClose }: BookPreviewModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [book?.id, coverUrl]);

  useEffect(() => {
    if (!book) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [book, onClose]);

  if (!book) return null;

  const catalogNo = String(book.id).padStart(3, '0');
  const showEnglishLine =
    book.bengaliTitle.trim().toLowerCase() !== book.englishSearchQuery.trim().toLowerCase();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-preview-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0F12]/75 p-4 backdrop-blur-[2px] sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-sm rounded-xl bg-white p-6 text-center shadow-2xl sm:max-w-md sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute top-3.5 right-3.5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#52555C] transition-colors duration-150 hover:bg-[#F2F2F0] hover:text-[#141517] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6B32]"
        >
          <X className="h-4.5 w-4.5" strokeWidth={1.75} />
        </button>

        <div className="book-elevation-modal relative mx-auto mt-1 aspect-[2/3] w-48 overflow-hidden rounded-md bg-[#EAEAE6] sm:w-56 sm:rounded-lg">
          <ArtisticBookCover book={book} size="modal" />
          {coverUrl && !imageError && (
            <img
              src={coverUrl}
              alt={`${book.englishSearchQuery} by ${book.author} book cover`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div
            aria-hidden="true"
            className="book-spine-sheen pointer-events-none absolute inset-0 rounded-md sm:rounded-lg"
          />
        </div>

        <p className="mt-5 font-display text-xs tracking-widest text-[#6B6E75] tabular-nums">
          Volume {catalogNo} of 111
        </p>

        <h3
          id="book-preview-title"
          className="mt-1.5 text-lg font-semibold leading-snug text-[#141517] text-balance sm:text-xl"
        >
          {book.bengaliTitle}
        </h3>

        {showEnglishLine && (
          <p className="mt-1 font-display text-base italic text-[#4B4E55] sm:text-lg">
            {book.englishSearchQuery}
          </p>
        )}

        <p className="mt-2.5 text-sm font-normal text-[#5A5D64]">
          By {book.author}
        </p>

        <div className="mt-6 border-t border-[#EAEAE8] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg bg-[#141517] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2A2C31] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6B32] focus-visible:ring-offset-2 whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
