/* =========================================
   BackgroundContainer
   =========================================
   Full-viewport background image container.
   - background-size: cover, background-position: center
   - No distortion across dimensions
   - Configurable focal point (desktop + mobile)
   - Gentle parallax on mouse move (respects prefers-reduced-motion)
   - Falls back to temporary charcoal when no image src is supplied
   ========================================= */

import { useEffect, useRef } from 'react';
import { getChapterBg } from '../bgConfig';

export function BackgroundContainer({ chapter = 'chapter1', config }) {
  const cfg = config || getChapterBg(chapter);
  const ref = useRef();
  const reduced = useRef(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (reduced.current) return;

    const el = ref.current;
    if (!el) return;

    const onMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth: w, innerHeight: h } = window;
      const strength = cfg.parallaxStrength ?? 20;

      const x = ((clientX / w) * 2 - 1) * strength;
      const y = ((clientY / h) * 2 - 1) * strength;

      el.style.setProperty('--bg-x', `${x}px`);
      el.style.setProperty('--bg-y', `${y}px`);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [cfg.parallaxStrength]);

  const style = {
    ...(cfg.src ? { backgroundImage: `url(${cfg.src})` } : {}),
    backgroundColor: cfg.tempColor,
  };

  return (
    <div
      ref={ref}
      className="background-container"
      style={style}
      aria-label="Background photograph"
    />
  );
}
