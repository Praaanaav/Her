/* =========================================
   Chapter01 — The Beginning
   =========================================
   First chapter of the cinematic birthday experience.
   ========================================= */

import { useEffect, useRef } from 'react';
import ScrollIndicator from '../components/ScrollIndicator';

export default function Chapter01() {
  const headingRef = useRef();
  const supportRef = useRef();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const sequence = [
      () => headingRef.current?.classList.add('heading-reveal'),
      () => supportRef.current?.classList.add('support-fade'),
    ];

    // Background fades in via ChapterSection; heading next, then support,
    // then the scroll indicator (ScrollIndicator handles its own fade).
    const t1 = setTimeout(sequence[0], 400);
    const t2 = setTimeout(sequence[1], 800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="chapter-content">
      <span className="chapter-kicker">A LITTLE WORLD MADE FOR YOU</span>

      <p className="eyebrow">A SPECIAL DAY &middot; JUST FOR YOU</p>

      <h1
        ref={headingRef}
        className="chapter-heading"
        style={{ opacity: 0, transform: 'translateY(22px)' }}
      >
        For all the little things<br className="desktop-break" />
        that make you, you.
      </h1>

      <p
        ref={supportRef}
        className="chapter-support"
        style={{ opacity: 0 }}
      >
        A little collection of moments, favourites and memories.
      </p>

      <ScrollIndicator />
    </div>
  );
}
