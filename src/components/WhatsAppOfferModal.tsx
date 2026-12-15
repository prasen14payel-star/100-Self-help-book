import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { BookItem } from '../data/books';
import { ArtisticBookCover } from './ArtisticBookCover';

interface WhatsAppOfferModalProps {
  book: BookItem | null;
  coverUrl: string | null;
  onClose: () => void;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.03 2C6.51 2 2.02 6.49 2.02 12.01c0 1.77.46 3.49 1.34 5.01L2 22l5.1-1.34a9.96 9.96 0 0 0 4.93 1.3h.01c5.52 0 10-4.49 10-10.01C22.04 6.49 17.55 2 12.03 2Zm5.82 14.23c-.24.69-1.42 1.31-1.96 1.39-.5.07-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.16.07.15.12.32.02.51-.1.2-.14.32-.29.49-.14.17-.31.38-.44.51-.14.15-.3.3-.13.6.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.48.21.55.33.07.12.07.7-.17 1.39Z" />
    </svg>
  );
}

export function WhatsAppOfferModal({ book, coverUrl, onClose }: WhatsAppOfferModalProps) {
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

  const showEnglishSubtitle =
    book.bengaliTitle.trim().toLowerCase() !== book.englishSearchQuery.trim().toLowerCase();

  const whatsappMessage = `Hello! Ami 199 taka payment kore Lifetime 100+ E-Book access nite chai. (Selected Book: ${book.bengaliTitle}${
    showEnglishSubtitle ? ` / ${book.englishSearchQuery}` : ''
  })`;
  const whatsappUrl = `https://wa.me/918961260151?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0F12]/78 p-4 backdrop-blur-[2px] sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border border-amber-300/60 bg-white p-5 text-center shadow-2xl sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3 right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#52555C] transition-colors duration-150 hover:bg-[#F2F2F0] hover:text-[#141517] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6B32]"
        >
          <X className="h-5 w-5" strokeWidth={1.75} />
        </button>

        {/* Clicked book preview header */}
        <div className="mx-auto mt-1 flex flex-col items-center">
          <div className="book-elevation-modal relative aspect-[2/3] w-24 overflow-hidden rounded-md bg-[#EAEAE6] sm:w-28 sm:rounded-lg">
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

          <h3
            id="offer-modal-title"
            className="mt-3 text-base font-bold leading-snug text-[#141517] text-balance sm:text-lg"
          >
            {book.bengaliTitle}
          </h3>
          {showEnglishSubtitle && (
            <p className="mt-0.5 font-display text-sm italic text-[#52555C] sm:text-base">
              {book.englishSearchQuery}
            </p>
          )}
          <p className="mt-0.5 text-xs text-[#666970]">By {book.author}</p>
        </div>

        {/* Special ₹199 Lifetime Offer Block */}
        <div className="mt-4 rounded-xl border border-amber-300/80 bg-gradient-to-b from-amber-50/90 to-[#FFFDF7] p-4 sm:mt-5 sm:p-5">
          <span className="inline-block rounded-md border border-amber-400/70 bg-amber-100/90 px-3 py-1 text-xs font-bold tracking-wide text-amber-950 sm:text-sm">
            🎉 স্পেশাল লাইফটাইম অফার • মাত্র ₹১৯৯
          </span>

          <p className="mt-3 text-sm font-medium leading-relaxed text-[#1F2227] sm:text-[15px]">
            মাত্র ₹১৯৯ টাকা একবার পেমেন্ট করলেই আপনি আজীবনের (Lifetime) জন্য ১০০+ সেরা সেলফ-ডেভেলপমেন্ট ই-বুকের সম্পূর্ণ সংগ্রহের অ্যাক্সেস পেয়ে যাবেন! কোনো মাসিক চার্জ নেই — একবার নিলেই সারা জীবন পড়তে পারবেন। বইগুলো সংগ্রহ করতে এখনই নিচের বাটনে ক্লিক করে সরাসরি হোয়াটসঅ্যাপে যোগাযোগ করুন।
          </p>

          <p className="mt-2.5 border-t border-amber-200/70 pt-2.5 text-xs font-medium leading-relaxed text-[#4B4F58] sm:text-sm">
            Pay just ₹199 once and get instant Lifetime Access to 100+ life-changing E-Books. Contact us on WhatsApp now to get your bundle!
          </p>
        </div>

        {/* Direct WhatsApp CTA */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-4 py-3.5 text-sm font-bold text-[#052E16] no-underline shadow-[0_6px_20px_-4px_rgba(37,211,102,0.55)] transition-all duration-150 hover:bg-[#1FD060] hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2 sm:mt-5 sm:text-base"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span>এখনই WhatsApp-এ যোগাযোগ করুন (Chat on WhatsApp)</span>
        </a>
      </div>
    </div>
  );
}
