/* =========================================
   Gutendex API service (Project Gutenberg)
   https://gutendex.com/books
   ========================================= */

const BASE_URL = 'https://gutendex.com/books';
let popularBooksCache = null;

const findFormat = (formats, mimeType) =>
  Object.entries(formats).find(
    ([type, url]) => type.toLowerCase().startsWith(mimeType) && url
  )?.[1] || null;

const normalizeBook = (book) => {
  const formats = book.formats || {};
  const cover = findFormat(formats, 'image/jpeg')
    || findFormat(formats, 'image/png')
    || findFormat(formats, 'image/webp');
  const html = findFormat(formats, 'text/html');
  const text = findFormat(formats, 'text/plain');
  const readable = Boolean(html || text);

  return {
    id: `gut:${book.id}`,
    source: 'gutendex',
    title: book.title,
    author: book.authors
      ?.map((author) => author.name)
      .filter(Boolean)
      .join(', ') || 'Unknown',
    year: null,
    cover: cover || null,
    gutenbergId: book.id,
    html,
    text,
    availability: readable ? 'freely-readable' : 'catalogue-only',
    readable,
  };
};

const matchesQuery = (book, query) => {
  const terms = query
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (terms.length === 0) return false;

  const bookText = `${book.title} ${book.author}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ');

  return terms.every((term) => bookText.includes(term));
};

const getPopularBooks = async (signal) => {
  if (popularBooksCache) return popularBooksCache;

  const response = await fetch(`${BASE_URL}/`, { signal });
  if (!response.ok) throw new Error('Gutendex popular books request failed');
  const data = await response.json();
  popularBooksCache = data.results.map(normalizeBook);
  return popularBooksCache;
};

export const searchGutendex = async (query, { signal } = {}) => {
  try {
    const popularBooks = await getPopularBooks(signal);
    const matches = popularBooks.filter(
      (book) => book.readable && matchesQuery(book, query)
    );
    if (matches.length > 0) return matches;
  } catch (error) {
    if (signal?.aborted) throw error;
  }

  const searchUrl = new URL(BASE_URL);
  searchUrl.searchParams.set('search', query);
  searchUrl.searchParams.set('mime_type', 'text/');
  const response = await fetch(searchUrl, { signal });
  if (!response.ok) throw new Error('Gutendex search failed');
  const data = await response.json();
  return data.results.map(normalizeBook).filter((book) => book.readable);
};

/* Fetch HTML or text content of a public domain book */
export const fetchGutendexContent = async (formatUrl, { signal } = {}) => {
  const res = await fetch(formatUrl, { signal });
  if (!res.ok) throw new Error('Failed to load book content');
  return await res.text();
};
