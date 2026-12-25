/* =========================================
   BookSearchResults
   =========================================
   Displays freely readable Gutendex books.
   ========================================= */

import {
  availabilityLabel,
  availabilityColor,
} from '../services/bookApi';

export default function BookSearchResults({
  books,
  loading,
  error,
  empty,
  onSelectBook,
}) {
  if (loading) {
    return (
      <div className="search-state search-state--loading">
        <span className="search-state__spinner" />
        <span className="search-state__msg">
          Let me find that for you… This can take up to 25 seconds.
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="search-state search-state--error">
        <p className="search-state__msg">
          The shelves are taking too long to respond. Please try again.
        </p>
      </div>
    );
  }

  if (empty) {
    return (
      <div className="search-state search-state--empty">
        <p className="search-state__msg">
          I couldn't find a freely readable book by that name.
        </p>
      </div>
    );
  }

  if (!books || books.length === 0) {
    return null;
  }

  return (
    <div className="search-results">
      <ul className="search-results__list">
        {books.map((book) => {
          return (
            <li key={book.id} className="search-results__item">
              <div className="search-results__card">
                <div className="search-results__cover">
                  {book.cover ? (
                    <img
                      src={book.cover}
                      alt={book.title}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="search-results__cover-placeholder" />
                  )}
                  <span className="search-results__badge">
                    {availabilityLabel(book)}
                  </span>
                </div>
                <div className="search-results__info">
                  <h3 className="search-results__title">{book.title}</h3>
                  <p className="search-results__author">
                    {book.author}
                  </p>
                  {book.year && (
                    <span className="search-results__year">
                      {book.year}
                    </span>
                  )}
                  <span
                    className="search-results__availability"
                    style={{ color: availabilityColor(book) }}
                  >
                    {availabilityLabel(book)}
                  </span>
                </div>
                <button
                  type="button"
                  className="search-results__read-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectBook(book);
                  }}
                >
                  Read in library
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
