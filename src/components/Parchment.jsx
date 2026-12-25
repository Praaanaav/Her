/* =========================================
   Parchment
   =========================================
   Antique parchment search element.
   Warm cream/brown tones, paper texture,
   delicate edges, elegant serif typography.
   ========================================= */

import { useState } from 'react';

export default function Parchment({ onSearch }) {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsSearching(true);
    try {
      await onSearch(query.trim());
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <section className="parchment">
      <div className="parchment__paper">
        <div className="parchment__label">A NOTE FROM THE LIBRARIAN</div>

        <div className="parchment__text">
          Looking for a story?
          <br />
          Tell me the name of the book, and I'll find it for you.
        </div>

        <form className="parchment__form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="parchment__input"
            placeholder="Write a book title here…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={isSearching}
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="submit"
            className="parchment__button"
            disabled={isSearching}
          >
            {isSearching ? 'Let me find that for you…' : 'Find my book'}
          </button>
        </form>
      </div>
    </section>
  );
}
