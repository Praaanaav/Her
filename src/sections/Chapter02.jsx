/* =========================================
   Chapter02 — The Librarian's Desk
   =========================================
   The visitor enters through a full-screen door photo
   before the librarian search is revealed.
   ========================================= */

import { useState, useCallback, useEffect, useRef } from 'react';
import { searchBooks } from '../services/bookApi';
import { fetchGutendexContent } from '../services/gutendex';
import { useLibraryAudio } from '../components/LibraryAudioManager';
import { getChapterBg } from '../bgConfig';
import AmbiencePlayer from '../components/AmbiencePlayer';
import Parchment from '../components/Parchment';
import BookSearchResults from '../components/BookSearchResults';
import BookReader from '../components/BookReader';

const SEARCH_TIMEOUT_MS = 25_000;

export default function Chapter02() {
  const { playDoor, startAmbience, stopAll } = useLibraryAudio();
  const chapterRef = useRef(null);
  const requestIdRef = useRef(0);
  const entryAttemptRef = useRef(0);
  const searchControllerRef = useRef(null);
  const contentControllerRef = useRef(null);
  const [chapterActive, setLocalChapterActive] = useState(false);
  const [doorOpening, setDoorOpening] = useState(false);
  const [insideLibrary, setInsideLibrary] = useState(false);

  /* The notification and search appear only after entering the library. */
  const [notificationVisible, setNotificationVisible] = useState(false);
  const [searchOpened, setSearchOpened] = useState(false);

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);
  const [bookContent, setBookContent] = useState(null);

  useEffect(() => {
    const section = chapterRef.current?.closest('.chapter-section');
    const scrollContainer = section?.closest('.scroll-container');
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isActive = entry.isIntersecting && entry.intersectionRatio >= 0.5;
        setLocalChapterActive((current) =>
          current === isActive ? current : isActive
        );
      },
      { root: scrollContainer || null, threshold: [0, 0.5] }
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    requestIdRef.current += 1;
    entryAttemptRef.current += 1;
    searchControllerRef.current?.abort();
    contentControllerRef.current?.abort();
    setDoorOpening(false);
    setInsideLibrary(false);
    setNotificationVisible(false);
    setSearchOpened(false);
    setBooks([]);
    setLoading(false);
    setError(null);
    setSelectedBook(null);
    setBookContent(null);

    if (!chapterActive) stopAll();
  }, [chapterActive, stopAll]);

  useEffect(
    () => () => {
      requestIdRef.current += 1;
      searchControllerRef.current?.abort();
      contentControllerRef.current?.abort();
    },
    []
  );

  const handleEnterLibrary = useCallback(() => {
    if (!chapterActive || doorOpening || insideLibrary) return;
    setDoorOpening(true);
    playDoor();
    startAmbience();
  }, [chapterActive, doorOpening, insideLibrary, playDoor, startAmbience]);

  const handleDoorAnimationEnd = useCallback((event) => {
    if (
      event.target !== event.currentTarget ||
      event.animationName !== 'library-door-reveal'
    ) {
      return;
    }

    const attempt = entryAttemptRef.current;
    setDoorOpening(false);
    setInsideLibrary(true);
    if (attempt === entryAttemptRef.current && chapterActive) {
      setNotificationVisible(true);
    }
  }, [chapterActive]);

  const handleNotificationClick = useCallback(() => {
    setSearchOpened(true);
    setNotificationVisible(false);
  }, []);

  const handleCloseSearch = useCallback(() => {
    requestIdRef.current += 1;
    searchControllerRef.current?.abort();
    contentControllerRef.current?.abort();
    searchControllerRef.current = null;
    contentControllerRef.current = null;
    setSearchOpened(false);
    setNotificationVisible(true);
    setBooks([]);
    setLoading(false);
    setError(null);
    setSelectedBook(null);
    setBookContent(null);
  }, []);

  const handleSearch = useCallback(async (query) => {
    const requestId = ++requestIdRef.current;
    searchControllerRef.current?.abort();
    const controller = new AbortController();
    searchControllerRef.current = controller;
    const timeout = setTimeout(
      () => controller.abort(),
      SEARCH_TIMEOUT_MS
    );
    setLoading(true);
    setError(null);
    setSelectedBook(null);
    setBookContent(null);
    contentControllerRef.current?.abort();
    try {
      const results = await searchBooks(query, { signal: controller.signal });
      if (requestId === requestIdRef.current) setBooks(results);
    } catch {
      if (requestId === requestIdRef.current) {
        setError(true);
        setBooks([]);
      }
    } finally {
      clearTimeout(timeout);
      if (requestId === requestIdRef.current) {
        searchControllerRef.current = null;
        setLoading(false);
      }
    }
  }, []);

  const handleSelectBook = useCallback((book) => {
    const requestId = ++requestIdRef.current;
    contentControllerRef.current?.abort();
    const controller = new AbortController();
    contentControllerRef.current = controller;
    setSelectedBook(book);
    setBookContent(null);
    setLoading(true);
    setError(null);

    const formatUrl = book.html || book.text;
    fetchGutendexContent(formatUrl, { signal: controller.signal })
      .then((content) => {
        if (requestId === requestIdRef.current) setBookContent(content);
      })
      .catch(() => {
        if (requestId === requestIdRef.current) setError(true);
      })
      .finally(() => {
        if (requestId === requestIdRef.current) {
          contentControllerRef.current = null;
          setLoading(false);
        }
      });
  }, []);

  const handleCloseBook = useCallback(() => {
    requestIdRef.current += 1;
    contentControllerRef.current?.abort();
    setSelectedBook(null);
    setBookContent(null);
    setLoading(false);
    setError(null);
  }, []);
  const doorSrc = getChapterBg('chapter2').doorSrc;

  return (
    <div className="chapter02" ref={chapterRef}>
      {!insideLibrary && (
        <div
          className={`library-door-screen${doorOpening ? ' is-opening' : ''}`}
          onAnimationEnd={handleDoorAnimationEnd}
          aria-hidden={!chapterActive}
          aria-labelledby="library-door-title"
          style={doorSrc ? { '--library-door-photo': `url("${doorSrc}")` } : undefined}
        >
          <div className="library-door-photo" aria-hidden="true" />
          <div className="library-door-scene">
            <p className="library-door-kicker">CHAPTER 02 · THE LIBRARY</p>
            <div className="library-door-welcome">
              <h1 id="library-door-title">A Quiet Place Awaits</h1>
              <p>A doorway to quiet moments, faraway places, and stories waiting to be discovered.</p>
            </div>
            <div className="library-door-invitation">
              <p>Step inside and lose yourself in a story.</p>
              <button
                type="button"
                className="library-enter-button"
                onClick={handleEnterLibrary}
                disabled={!chapterActive || doorOpening}
              >
                Enter the Library
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Librarian notification — only entry point to search */}
      {insideLibrary && notificationVisible && (
        <div
          className="librarian-notification"
          onClick={handleNotificationClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleNotificationClick();
            }
          }}
          aria-label="Open the librarian's message"
        >
          <div className="notification__wrapper">
            <div className="notification__icon">
              <div className="envelope">
                <div className="envelope__flap" />
                <div className="envelope__body" />
              </div>
              <span className="notification__dot" aria-hidden="true" />
            </div>
            <span className="notification__label">
              A message from the librarian
            </span>
          </div>
        </div>
      )}

      {insideLibrary && !searchOpened && (
        <section className="library-welcome" aria-labelledby="library-welcome-title">
          <p className="library-welcome__kicker">WELCOME, READER</p>
          <h1 id="library-welcome-title">Make yourself at home</h1>
          <p>
            The shelves are yours to explore. Ask the librarian to find a freely
            readable edition of a book you have in mind.
          </p>
          <span>Open the note below whenever you&apos;re ready to begin.</span>
        </section>
      )}

      {/* Search interface — revealed only after notification click */}
      {insideLibrary && searchOpened && (
        <div className="search-reveal" role="region" aria-label="Book search">
          <button
            type="button"
            className="search-reveal__close"
            onClick={handleCloseSearch}
            aria-label="Close book search and return to the library"
          >
            <span aria-hidden="true">←</span>
            <span>Back to library</span>
          </button>
          <Parchment onSearch={handleSearch} />
          <AmbiencePlayer />

          {selectedBook && bookContent ? (
            <BookReader
              book={selectedBook}
              content={bookContent}
              onClose={handleCloseBook}
            />
          ) : (
            <>
              <BookSearchResults
                books={books}
                loading={loading}
                error={error}
                empty={!loading && !error && books.length === 0}
                onSelectBook={handleSelectBook}
              />
            </>
          )}
        </div>
      )}
    </div>
  );
}
