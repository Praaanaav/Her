/* =========================================
   BookReader
   =========================================
   Realistic open-book reading interface using StPageFlip.
   Two facing pages, warm cream paper with texture,
   page shadows, curved-page effects, click/drag page-turn,
   page numbers, next/prev controls, and close action.
   ========================================= */

import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { PageFlip } from 'page-flip/src/PageFlip';

const extractReadableText = (content) => {
  if (typeof DOMParser === 'undefined') return content || '';

  const document = new DOMParser().parseFromString(content || '', 'text/html');
  document.querySelectorAll('script, style, noscript, svg').forEach((el) => {
    el.remove();
  });

  const blocks = Array.from(
    document.body.querySelectorAll('h1, h2, h3, h4, p, li, blockquote, pre')
  )
    .map((el) => el.textContent.trim())
    .filter(Boolean);

  return blocks.length
    ? blocks.join('\n\n')
    : (document.body.textContent || '').trim();
};

/* Split book text into pages by approximate character count */
const paginate = (text, charsPerPage = 1600) => {
  if (!text) return [''];
  const paragraphs = text.split(/\n\s*\n/);
  const pages = [];
  let current = '';

  for (const para of paragraphs) {
    if ((current + para).length > charsPerPage && current) {
      pages.push(current.trim());
      current = para;
    } else {
      current = current ? current + '\n\n' + para : para;
    }
  }
  if (current.trim()) pages.push(current.trim());
  return pages.length ? pages : [''];
};

export default function BookReader({ book, content, onClose }) {
  const pages = useMemo(
    () => paginate(extractReadableText(content)),
    [content]
  );
  const totalPages = pages.length;

  const bookRef = useRef();
  const pageRefs = useRef([]);
  const [currentSpread, setCurrentSpread] = useState(0);
  const [orientation, setOrientation] = useState('landscape');
  const pageFlipRef = useRef(null);
  const cleanupTimerRef = useRef(null);
  const pageTurnSound = useRef(null);

  const pagesPerSpread = orientation === 'portrait' ? 1 : 2;
  const totalSpreads = Math.ceil(totalPages / pagesPerSpread);
  const isFirstSpread = currentSpread === 0;
  const isLastSpread = currentSpread >= totalSpreads - 1;

  /* Initialize page-turn sound */
  useEffect(() => {
    try {
      pageTurnSound.current = new Audio('/audio/page-turn.mp3');
      pageTurnSound.current.preload = 'auto';
      pageTurnSound.current.volume = 0.4;
    } catch (err) {
      console.warn('Failed to load page-turn audio:', err);
    }
  }, []);

  /* Initialize StPageFlip after mount */
  useEffect(() => {
    if (!bookRef.current) return;

    if (cleanupTimerRef.current !== null) {
      window.clearTimeout(cleanupTimerRef.current);
      cleanupTimerRef.current = null;
    }

    try {
      const validPages = pageRefs.current.filter(Boolean);
      let flip = pageFlipRef.current;

      if (!flip) {
        flip = new PageFlip(bookRef.current, {
          width: 340,
          height: 480,
          flippingTime: 600,
          drawShadow: true,
        });

        flip.on('init', (event) => {
          const mode = event.data.mode;
          const pagesInSpread = mode === 'portrait' ? 1 : 2;
          setOrientation(mode);
          setCurrentSpread(
            Math.floor(event.object.getCurrentPageIndex() / pagesInSpread)
          );
        });

        flip.on('changeOrientation', (event) => {
          const mode = event.data;
          const pagesInSpread = mode === 'portrait' ? 1 : 2;
          setOrientation(mode);
          setCurrentSpread(
            Math.floor(event.object.getCurrentPageIndex() / pagesInSpread)
          );
        });

        flip.on('flip', (event) => {
          const pagesInSpread =
            event.object.getOrientation() === 'portrait' ? 1 : 2;
          const pageIndex = Number(event.data) || 0;
          setCurrentSpread(Math.floor(pageIndex / pagesInSpread));
        });
      }

      flip.loadFromHTML(validPages);
      pageFlipRef.current = flip;
    } catch (err) {
      console.warn('StPageFlip initialization failed:', err);
    }

    return () => {
      cleanupTimerRef.current = window.setTimeout(() => {
        const flip = pageFlipRef.current;
        pageFlipRef.current = null;

        try {
          flip?.destroy();
        } catch (err) {
          console.warn('Failed to destroy StPageFlip:', err);
        }

        cleanupTimerRef.current = null;
      }, 0);
    };
  }, [pages]);

  const turnPage = useCallback((direction) => {
    const flip = pageFlipRef.current;
    if (!flip) return;

    const canTurn =
      direction === 'next' ? !isLastSpread : !isFirstSpread;
    if (!canTurn) return;

    /* Play page-turn sound */
    try {
      pageTurnSound.current?.pause();
      pageTurnSound.current?.play();
    } catch {}

    if (direction === 'next') {
      flip.flipNext();
    } else {
      flip.flipPrev();
    }
  }, [isFirstSpread, isLastSpread]);

  const closeBook = useCallback(() => {
    setCurrentSpread(0);
    onClose();
  }, [onClose]);

  return (
    <div className="book-reader">
      <button
        type="button"
        className="book-reader__close"
        onClick={closeBook}
        aria-label="Close book"
      >
        ✕
      </button>

      <div className="book-reader__toolbar">
        <span className="book-reader__book-title">{book.title}</span>
        <div className="book-reader__page-info">
          {orientation === 'portrait' ? 'Page' : 'Spread'} {currentSpread + 1} / {totalSpreads}
        </div>
      </div>

      <div ref={bookRef} className="book-reader__book">
        <div className="book-reader__spine" />

        {pages.map((pageContent, index) => {
          const isLeft = index % 2 === 0;
          return (
            <div
              key={index}
              ref={(el) => {
                pageRefs.current[index] = el;
              }}
              className={`book-reader__page book-reader__page--${isLeft ? 'left' : 'right'} ${pageContent ? 'has-content' : 'blank'}`}
            >
              {pageContent ? (
                <div className="book-reader__page-content">
                  <div
                    className="book-reader__page-text"
                  >
                    {pageContent}
                  </div>
                  <span className="book-reader__page-number">
                    {index + 1}
                  </span>
                </div>
              ) : (
                <div className="book-reader__page-blank" />
              )}
            </div>
          );
        })}
      </div>

      <div className="book-reader__controls">
        <button
          type="button"
          className="book-reader__btn book-reader__btn--prev"
          disabled={isFirstSpread}
          onClick={() => turnPage('prev')}
          aria-label="Previous page"
        >
          ←
        </button>
        <button
          type="button"
          className="book-reader__btn book-reader__btn--next"
          disabled={isLastSpread}
          onClick={() => turnPage('next')}
          aria-label="Next page"
        >
          →
        </button>
      </div>
    </div>
  );
}
