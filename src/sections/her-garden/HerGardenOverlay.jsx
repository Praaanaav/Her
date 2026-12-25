import { useValley } from './source/store';

const Icon = {
  full: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" /></svg>,
};

function moveChapter(event, direction) {
  const section = event.currentTarget.closest('.chapter-section');
  const target = direction < 0 ? section?.previousElementSibling : section?.nextElementSibling;
  target?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start',
  });
}

export default function HerGardenOverlay() {
  const { started, scrolled, focus, set } = useValley();
  const toggleFull = (event) => {
    const garden = event.currentTarget.closest('.her-garden');
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void garden?.requestFullscreen?.();
    }
  };

  return (
    <div className="her-garden__ui">
      <header className="her-garden__bar">
        <span className="her-garden__brand">
          Where flowers dream
          <small>Step into a world that blooms with life</small>
        </span>
        <nav className="her-garden__controls" aria-label="Garden controls">
          <button
            className="her-garden__pill her-garden__pill--icon"
            type="button"
            onClick={toggleFull}
            aria-label="Fullscreen garden"
            title="Fullscreen"
          >
            {Icon.full}
          </button>
        </nav>
      </header>

      {!started && (
        <p className="her-garden__loading" role="status">
          The garden is waking...
        </p>
      )}

      <div className={`her-garden__scroll-hint${started && scrolled < 0.02 && !focus ? ' her-garden__scroll-hint--visible' : ''}`}>
        <span className="her-garden__track"><span /></span>
        <span>Scroll to wander · tap a flower</span>
      </div>

      <div className="her-garden__journey" aria-hidden="true">
        <span style={{ transform: `scaleY(${scrolled})` }} />
      </div>

      <div className={`her-garden__focus-card${focus ? ' her-garden__focus-card--visible' : ''}`} aria-live="polite">
        {focus && (
          <>
            <strong>{focus.name}</strong>
            <em>{focus.latin}</em>
            <button className="her-garden__pill" type="button" onClick={() => set({ focus: null })}>
              Return to the path
            </button>
          </>
        )}
      </div>

      <nav className="her-garden__chapter-nav" aria-label="Chapter navigation">
        <button type="button" onClick={(event) => moveChapter(event, -1)}>
          <span aria-hidden="true">←</span> Previous
        </button>
        <button type="button" onClick={(event) => moveChapter(event, 1)}>
          Continue <span aria-hidden="true">→</span>
        </button>
      </nav>
    </div>
  );
}
