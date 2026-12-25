/* =========================================
   Readable book search service
   Uses Gutendex for books with full HTML or text.
   ========================================= */

import { searchGutendex } from './gutendex';

const SEARCH_CACHE_LIMIT = 20;
const searchCache = new Map();

export const searchBooks = async (query, { signal } = {}) => {
  const normalizedQuery = query.trim().replace(/\s+/g, ' ').toLowerCase();
  if (!normalizedQuery) return [];

  if (searchCache.has(normalizedQuery)) {
    const cachedBooks = searchCache.get(normalizedQuery);
    searchCache.delete(normalizedQuery);
    searchCache.set(normalizedQuery, cachedBooks);
    return cachedBooks;
  }

  const books = await searchGutendex(normalizedQuery, { signal });
  if (signal?.aborted) return [];

  const readableBooks = books.filter((book) => book.readable);
  if (readableBooks.length > 0) {
    searchCache.set(normalizedQuery, readableBooks);
    if (searchCache.size > SEARCH_CACHE_LIMIT) {
      searchCache.delete(searchCache.keys().next().value);
    }
  }

  return readableBooks;
};

export const availabilityLabel = (book) => {
  switch (book.availability) {
    case 'freely-readable':
      return 'Free to read';
    case 'preview-only':
      return 'Preview available';
    case 'borrowable':
      return 'Borrowable';
    default:
      return 'Catalogue only';
  }
};

export const availabilityColor = (book) => {
  switch (book.availability) {
    case 'freely-readable':
      return '#725C50';
    case 'preview-only':
      return '#B49A7D';
    case 'borrowable':
      return '#A7AA91';
    default:
      return '#6E6B63';
  }
};
