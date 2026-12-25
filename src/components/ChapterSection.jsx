/* =========================================
   ChapterSection
   =========================================
   Reusable shell for every full-screen chapter.
   Provides scroll-snap section, background container,
   cinematic overlays, chapter counter and content wrapper.
   ========================================= */

import { useEffect, useRef } from 'react';
import { BackgroundContainer } from './BackgroundContainer';

export function ChapterSection({ index, total = 7, chapter = 'chapter1', children }) {
  const sectionRef = useRef();

  useEffect(() => {
    // Background entrance fade-in
    const section = sectionRef.current;
    const bg = section?.querySelector('.background-container');
    if (bg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      bg.classList.add('bg-fade-in');
    }

    if (!section) return undefined;
    if (!('IntersectionObserver' in window)) {
      if (index === 1) section.classList.add('chapter-section--active');
      return undefined;
    }

    const scrollContainer = section.closest('.scroll-container');
    const observer = new IntersectionObserver(
      ([entry]) => {
        section.classList.toggle(
          'chapter-section--active',
          entry.isIntersecting && entry.intersectionRatio >= 0.55
        );
      },
      { root: scrollContainer || null, threshold: [0, 0.55] }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [index]);

  return (
    <section ref={sectionRef} className="chapter-section">
      <BackgroundContainer chapter={chapter} />
      <div className="overlay" />
      <div className="vignette" />
      <div className="film-grain" />

      <span className="chapter-counter">
        {String(index).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>

      <div
        className={`chapter-content${chapter === 'chapter2' ? ' chapter-content--chapter2' : ''}${chapter === 'chapter3' ? ' chapter-content--chapter3' : ''}${chapter === 'chapter4' ? ' chapter-content--chapter4' : ''}${chapter === 'chapter5' ? ' chapter-content--chapter5' : ''}${chapter === 'chapter6' ? ' chapter-content--chapter6' : ''}${chapter === 'chapter7' ? ' chapter-content--chapter7' : ''}`}
      >
        {children}
      </div>
    </section>
  );
}
