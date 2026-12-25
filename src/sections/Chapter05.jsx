import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useValley } from './her-garden/source/store';

const HerGardenExperience = lazy(() => import('./her-garden/HerGardenExperience'));

export default function Chapter05() {
  const chapterRef = useRef(null);
  const [chapterActive, setChapterActive] = useState(false);

  useEffect(() => {
    const section = chapterRef.current?.closest('.chapter-section');
    const scrollContainer = section?.closest('.scroll-container');
    if (!section) return undefined;

    if (!('IntersectionObserver' in window)) {
      setChapterActive(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setChapterActive(entry.isIntersecting && entry.intersectionRatio >= 0.5);
      },
      { root: scrollContainer || null, threshold: [0, 0.5] }
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    useValley.getState().set({
      started: false,
      scrolled: 0,
      focus: null,
    });
  }, [chapterActive]);

  return (
    <main ref={chapterRef} className="her-garden-chapter" aria-label="Chapter 05 — Her Garden">
      {chapterActive
        ? (
          <Suspense fallback={
            <div
              className="her-garden-placeholder"
              role="status"
              style={{
                display: 'grid',
                placeItems: 'center',
                color: '#f5ead1',
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(20px, 3vw, 30px)',
              }}
            >
              The garden is waking...
            </div>
          }>
            <HerGardenExperience />
          </Suspense>
        )
        : <div className="her-garden-placeholder" aria-hidden="true" />}
    </main>
  );
}
