/* =========================================
   ScrollIndicator
   =========================================
   Bottom "LET'S BEGIN" + minimal downward arrow.
   Floating arrow animation; reduced-motion safe.
   ========================================= */

import { useEffect, useRef } from 'react';

export default function ScrollIndicator() {
  const ctaRef = useRef();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (ctaRef.current) {
      ctaRef.current.classList.add('indicator-fade');
    }
  }, []);

  return (
    <div ref={ctaRef} className="bottom-cta">
      <span className="cta-label">LET'S BEGIN</span>
      <svg className="arrow arrow-float" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3v17m-6-6 6 6 6-6" />
      </svg>
    </div>
  );
}
