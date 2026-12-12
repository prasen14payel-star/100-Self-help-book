import type { BookItem } from '../data/books';

const STORAGE_KEY = 'sde_book_covers_v1';
const CACHE_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days
const MAX_CONCURRENCY = 4;
const REQUEST_TIMEOUT_MS = 7500;
const GOOGLE_COOLDOWN_MS = 45000;

interface CacheEntry {
  urls: string[];
  updatedAt: number;
  hasOpenLibrary: boolean;
}

interface QueueTask<T> {
  priority: number;
  run: () => Promise<T>;
  resolve: (value: T) => void;
}

const memoryCache = new Map<string, CacheEntry>();
const inFlight = new Map<string, Promise<string[]>>();
const openLibraryInFlight = new Map<string, Promise<string[]>>();
const queue: QueueTask<unknown>[] = [];

let activeCount = 0;
let googleCooldownUntil = 0;
let cacheLoaded = false;
let persistTimer: number | null = null;

function buildCacheKey(book: Pick<BookItem, 'englishSearchQuery' | 'author'>): string {
  const title = book.englishSearchQuery.trim().toLowerCase().replace(/\s+/g, ' ');
  const authorLast = book.author.trim().toLowerCase().split(/\s+/).pop() ?? '';
  return `${title}::${authorLast}`;
}

function sanitizeQueryText(raw: string): string {
  return raw
    .replace(/f\*ck/gi, 'fuck')
    .replace(/[^\p{L}\p{N}\s'-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeGoogleImageUrl(url: string): string {
  let clean = url.replace(/^http:\/\//i, 'https://');
  clean = clean.replace(/&edge=curl/gi, '');
  if (clean.includes('zoom=')) {
    clean = clean.replace(/zoom=\d+/i, 'zoom=1');
  }
  return clean;
}

function dedupeUrls(urls: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const url of urls) {
    if (!url || seen.has(url)) continue;
    seen.add(url);
    result.push(url);
  }
  return result;
}

function ensureCacheLoaded(): void {
  if (cacheLoaded || typeof window === 'undefined') return;
  cacheLoaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, CacheEntry>;
    const now = Date.now();
    for (const [key, entry] of Object.entries(parsed)) {
      if (
        entry &&
        Array.isArray(entry.urls) &&
        entry.urls.length > 0 &&
        typeof entry.updatedAt === 'number' &&
        now - entry.updatedAt < CACHE_TTL_MS
      ) {
        memoryCache.set(key, entry);
      }
    }
  } catch {
    // Ignore storage read restrictions or malformed cached JSON.
  }
}

function schedulePersistCache(): void {
  if (typeof window === 'undefined' || persistTimer !== null) return;
  persistTimer = window.setTimeout(() => {
    persistTimer = null;
    try {
      const serializable: Record<string, CacheEntry> = {};
      for (const [key, entry] of memoryCache.entries()) {
        if (entry.urls.length > 0) {
          serializable[key] = entry;
        }
      }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // Ignore storage quota restrictions.
    }
  }, 600);
}

function drainQueue(): void {
  while (activeCount < MAX_CONCURRENCY && queue.length > 0) {
    let bestIdx = 0;
    for (let i = 1; i < queue.length; i += 1) {
      if (queue[i].priority > queue[bestIdx].priority) {
        bestIdx = i;
      }
    }
    const [task] = queue.splice(bestIdx, 1);
    activeCount += 1;
    task
      .run()
      .then(task.resolve)
      .catch(() => task.resolve([]))
      .finally(() => {
        activeCount -= 1;
        drainQueue();
      });
  }
}

function enqueue<T>(priority: number, run: () => Promise<T>): Promise<T> {
  return new Promise<T>((resolve) => {
    queue.push({
      priority,
      run,
      resolve: resolve as (value: unknown) => void,
    });
    drainQueue();
  });
}

async function fetchJsonWithTimeout<T>(url: string): Promise<{ status: number; data: T | null }> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      return { status: response.status, data: null };
    }
    const data = (await response.json()) as T;
    return { status: response.status, data };
  } catch {
    return { status: 0, data: null };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

interface GoogleBooksResponse {
  items?: Array<{
    volumeInfo?: {
      imageLinks?: {
        extraLarge?: string;
        large?: string;
        medium?: string;
        thumbnail?: string;
        smallThumbnail?: string;
      };
    };
  }>;
}

async function fetchFromGoogleBooks(title: string, author: string): Promise<string[]> {
  if (Date.now() < googleCooldownUntil) return [];

  const cleanTitle = sanitizeQueryText(title);
  const authorSurname = sanitizeQueryText(author).split(' ').pop() ?? '';
  const query = authorSurname
    ? `intitle:${cleanTitle} inauthor:${authorSurname}`
    : `intitle:${cleanTitle}`;

  const endpoint = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
    query
  )}&maxResults=5&printType=books&fields=items(volumeInfo(imageLinks))`;

  const { status, data } = await fetchJsonWithTimeout<GoogleBooksResponse>(endpoint);
  if (status === 429 || status === 403) {
    googleCooldownUntil = Date.now() + GOOGLE_COOLDOWN_MS;
    return [];
  }
  if (!data?.items?.length) return [];

  const urls: string[] = [];
  for (const item of data.items) {
    const links = item.volumeInfo?.imageLinks;
    if (!links) continue;
    const raw = links.thumbnail || links.smallThumbnail || links.medium || links.large;
    if (raw) {
      urls.push(normalizeGoogleImageUrl(raw));
    }
  }
  return dedupeUrls(urls);
}

interface OpenLibraryResponse {
  docs?: Array<{
    cover_i?: number;
    isbn?: string[];
  }>;
}

async function fetchFromOpenLibrary(title: string, author?: string): Promise<string[]> {
  const cleanTitle = sanitizeQueryText(title);
  const params = new URLSearchParams({
    title: cleanTitle,
    limit: '5',
    fields: 'cover_i,isbn',
  });
  if (author) {
    const surname = sanitizeQueryText(author).split(' ').pop();
    if (surname) {
      params.set('author', surname);
    }
  }

  const endpoint = `https://openlibrary.org/search.json?${params.toString()}`;
  const { data } = await fetchJsonWithTimeout<OpenLibraryResponse>(endpoint);
  if (!data?.docs?.length) return [];

  const urls: string[] = [];
  for (const doc of data.docs) {
    if (typeof doc.cover_i === 'number' && doc.cover_i > 0) {
      urls.push(`https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg?default=false`);
      urls.push(`https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg?default=false`);
    }
    if (Array.isArray(doc.isbn) && doc.isbn.length > 0) {
      const validIsbn = doc.isbn.find((code) => /^(?:\d{10}|\d{13})$/.test(code));
      if (validIsbn) {
        urls.push(`https://covers.openlibrary.org/b/isbn/${validIsbn}-M.jpg?default=false`);
      }
    }
    if (urls.length >= 6) break;
  }
  return dedupeUrls(urls);
}

export function orderCandidatesForEdition(urls: string[], editionOffset: number): string[] {
  if (urls.length <= 1 || editionOffset <= 0) return urls;
  const shift = editionOffset % urls.length;
  return [...urls.slice(shift), ...urls.slice(0, shift)];
}

export function getCachedBookCovers(book: BookItem): string[] | null {
  ensureCacheLoaded();
  const entry = memoryCache.get(buildCacheKey(book));
  return entry ? entry.urls : null;
}

export async function resolveBookCovers(book: BookItem, priority = 0): Promise<string[]> {
  ensureCacheLoaded();
  const key = buildCacheKey(book);
  const cached = memoryCache.get(key);
  if (cached && cached.urls.length > 0) {
    return cached.urls;
  }

  const existing = inFlight.get(key);
  if (existing) return existing;

  const promise = enqueue<string[]>(priority, async () => {
    let urls = await fetchFromGoogleBooks(book.englishSearchQuery, book.author);
    let hasOpenLibrary = false;

    if (urls.length === 0) {
      hasOpenLibrary = true;
      urls = await fetchFromOpenLibrary(book.englishSearchQuery, book.author);
    }

    if (urls.length === 0) {
      hasOpenLibrary = true;
      urls = await fetchFromOpenLibrary(book.englishSearchQuery);
    }

    const deduped = dedupeUrls(urls);
    if (deduped.length > 0) {
      memoryCache.set(key, {
        urls: deduped,
        updatedAt: Date.now(),
        hasOpenLibrary,
      });
      schedulePersistCache();
    }
    return deduped;
  }).finally(() => {
    inFlight.delete(key);
  });

  inFlight.set(key, promise);
  return promise;
}

export async function resolveSecondaryOpenLibraryCovers(
  book: BookItem,
  priority = 2
): Promise<string[]> {
  ensureCacheLoaded();
  const key = buildCacheKey(book);
  const cached = memoryCache.get(key);
  if (cached?.hasOpenLibrary) {
    return cached.urls;
  }

  const existing = openLibraryInFlight.get(key);
  if (existing) return existing;

  const promise = enqueue<string[]>(priority, async () => {
    let olUrls = await fetchFromOpenLibrary(book.englishSearchQuery, book.author);
    if (olUrls.length === 0) {
      olUrls = await fetchFromOpenLibrary(book.englishSearchQuery);
    }

    const merged = dedupeUrls([...(memoryCache.get(key)?.urls ?? []), ...olUrls]);
    memoryCache.set(key, {
      urls: merged,
      updatedAt: Date.now(),
      hasOpenLibrary: true,
    });
    if (merged.length > 0) {
      schedulePersistCache();
    }
    return merged;
  }).finally(() => {
    openLibraryInFlight.delete(key);
  });

  openLibraryInFlight.set(key, promise);
  return promise;
}
