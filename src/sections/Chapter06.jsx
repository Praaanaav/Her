import { useCallback, useEffect, useRef, useState } from 'react';

const MAGIC_PARTICLES = Array.from({ length: 56 }, (_, index) => {
  const x = ((index * 37) % 93) + 3;
  const y = ((index * 53) % 89) + 5;

  return {
    id: index,
    x,
    y,
    size: 2 + (index % 3),
    delay: `${-((index * 7) % 60) / 10}s`,
    duration: `${5 + (index % 5)}s`,
    gatherDelay: `${index * 12}ms`,
    gatherX: `${50 - x}vw`,
    gatherY: `${50 - y}vh`,
  };
});

const CANDLE_POSITIONS = [35, 44, 53, 62];

function BirthdayCake({ candlesVisible, litCount, flamesLit }) {
  return (
    <div className="birthday-scene__cake-art" role="img" aria-label="A handmade pink and sage birthday cake">
      <svg viewBox="0 0 480 330" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="birthday-cake-side" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#d88193" />
            <stop offset="0.52" stopColor="#c96f84" />
            <stop offset="1" stopColor="#9b5364" />
          </linearGradient>
          <linearGradient id="birthday-cake-top" x1="0" x2="0.8" y1="0" y2="1">
            <stop offset="0" stopColor="#f4b7c1" />
            <stop offset="1" stopColor="#df91a1" />
          </linearGradient>
          <linearGradient id="birthday-cake-plate" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#e9d8bd" />
            <stop offset="1" stopColor="#a88e6c" />
          </linearGradient>
        </defs>
        <ellipse cx="240" cy="285" rx="194" ry="20" fill="rgba(13, 12, 14, .42)" />
        <path d="M43 254c12-10 33-16 58-18h278c27 2 49 9 59 19l-15 18H58z" fill="url(#birthday-cake-plate)" />
        <path d="M58 254c26 12 60 17 182 17s159-5 182-17" fill="none" stroke="#f3e5ce" strokeWidth="3" opacity=".8" />
        <path d="M91 158c10 23 10 69 5 98 32 17 76 23 144 23s112-6 144-23c-5-29-5-75 5-98z" fill="url(#birthday-cake-side)" />
        <ellipse cx="240" cy="158" rx="149" ry="49" fill="url(#birthday-cake-top)" />
        <path d="M93 158c13 24 33 12 47 28 16 17 28 1 43 15 13 12 27-1 42 13 17 15 29-3 44 12 13 12 29-4 44 10 15 14 29-4 45 4 14 8 25-2 34-11v27c-32 19-78 27-152 27s-120-8-152-27z" fill="#df91a1" opacity=".92" />
        <path d="M99 164c12 7 24 13 35 6s23-2 31 8 22 7 31 0 21-1 30 9 22 6 31-2 21-1 31 9 22 4 31-5 19 0 28 8 21 3 35-8" fill="none" stroke="#93a978" strokeWidth="7" strokeLinecap="round" />
        <path d="M119 145c9-15 23-19 35-5m-13-19c11 9 15 18 13 28m191-7c-8-16-22-20-35-6m13-19c-11 9-14 18-13 28" fill="none" stroke="#81936a" strokeWidth="5" strokeLinecap="round" />
        <path d="M166 204c8-13 18-14 27-3m-14-18c9 9 12 18 10 28m109-7c-8-13-18-14-27-3m14-18c-9 9-12 18-10 28" fill="none" stroke="#81936a" strokeWidth="4" strokeLinecap="round" />
        <circle cx="148" cy="178" r="4" fill="#f3ddc8" />
        <circle cx="333" cy="179" r="4" fill="#f3ddc8" />
      </svg>
      {candlesVisible && (
        <div className={`birthday-scene__candles${flamesLit ? '' : ' birthday-scene__candles--out'}`} aria-hidden="true">
          {CANDLE_POSITIONS.map((position, index) => (
            <span
              className="birthday-scene__candle"
              key={position}
              style={{ left: `${position}%`, '--candle-order': index }}
            >
              {index < litCount && <i className="birthday-scene__flame" />}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function WishCharm({ settled, caught, onCatch }) {
  return (
    <button
      type="button"
      className={`birthday-scene__charm${settled ? ' birthday-scene__charm--settled' : ''}${caught ? ' birthday-scene__charm--caught' : ''}`}
      onClick={onCatch}
      aria-label="Catch the golden wish charm"
      title="Catch the golden wish charm"
    >
      <svg viewBox="0 0 164 94" aria-hidden="true">
        <defs>
          <linearGradient id="birthday-charm-gold" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#fbe6a2" />
            <stop offset="0.5" stopColor="#d6a64c" />
            <stop offset="1" stopColor="#a9712e" />
          </linearGradient>
        </defs>
        <path className="birthday-scene__charm-ribbon birthday-scene__charm-ribbon--left" d="M72 48C45 9 22 18 16 37c-5 16 17 25 52 15C38 57 29 75 43 82c17 8 29-10 37-30" />
        <path className="birthday-scene__charm-ribbon birthday-scene__charm-ribbon--right" d="M91 48c27-39 50-30 56-11 5 16-17 25-52 15 30 5 39 23 25 30-17 8-29-10-37-30" />
        <path className="birthday-scene__charm-star" d="m82 19 7 18 19 2-14 12 4 19-16-10-16 10 4-19-14-12 19-2z" />
        <circle className="birthday-scene__charm-glint" cx="77" cy="40" r="3" />
      </svg>
    </button>
  );
}

export default function Chapter06() {
  const sceneRef = useRef(null);
  const [chapterActive, setChapterActive] = useState(false);
  const [phase, setPhase] = useState('idle');
  const [messageStep, setMessageStep] = useState(0);
  const [canLight, setCanLight] = useState(false);
  const [litCount, setLitCount] = useState(0);
  const [charmSettled, setCharmSettled] = useState(false);
  const [hiddenMessageVisible, setHiddenMessageVisible] = useState(false);
  const [finalMessageVisible, setFinalMessageVisible] = useState(false);

  useEffect(() => {
    const section = sceneRef.current?.closest('.chapter-section');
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
    setPhase(chapterActive ? 'intro' : 'idle');
    setMessageStep(0);
    setCanLight(false);
    setLitCount(0);
    setCharmSettled(false);
    setHiddenMessageVisible(false);
    setFinalMessageVisible(false);
  }, [chapterActive]);

  useEffect(() => {
    if (!chapterActive) return undefined;

    if (phase === 'intro') {
      const timer = window.setTimeout(() => setPhase('gathering'), 2700);
      return () => window.clearTimeout(timer);
    }

    if (phase === 'gathering') {
      const timer = window.setTimeout(() => setPhase('cake'), 1150);
      return () => window.clearTimeout(timer);
    }

    if (phase === 'cake') {
      const firstMessage = window.setTimeout(() => setMessageStep(1), 700);
      const secondMessage = window.setTimeout(() => setMessageStep(2), 1700);
      const candles = window.setTimeout(() => setCanLight(true), 2650);
      return () => {
        window.clearTimeout(firstMessage);
        window.clearTimeout(secondMessage);
        window.clearTimeout(candles);
      };
    }

    if (phase === 'lighting') {
      const timers = CANDLE_POSITIONS.map((_, index) => (
        window.setTimeout(() => setLitCount(index + 1), 180 + index * 430)
      ));
      timers.push(window.setTimeout(() => setPhase('wish'), 2300));
      return () => timers.forEach(window.clearTimeout);
    }

    if (phase === 'snuffing') {
      const timer = window.setTimeout(() => setPhase('flight'), 1250);
      return () => window.clearTimeout(timer);
    }

    if (phase === 'flight') {
      const timer = window.setTimeout(() => setCharmSettled(true), 3900);
      return () => window.clearTimeout(timer);
    }

    if (phase === 'caught') {
      const hiddenMessage = window.setTimeout(() => setHiddenMessageVisible(true), 550);
      const finalMessage = window.setTimeout(() => setFinalMessageVisible(true), 1850);
      return () => {
        window.clearTimeout(hiddenMessage);
        window.clearTimeout(finalMessage);
      };
    }

    return undefined;
  }, [chapterActive, phase]);

  const replay = useCallback(() => {
    setMessageStep(0);
    setCanLight(false);
    setLitCount(0);
    setCharmSettled(false);
    setHiddenMessageVisible(false);
    setFinalMessageVisible(false);
    setPhase('intro');
  }, []);

  const lightCandles = useCallback(() => {
    if (phase !== 'cake' || !canLight) return;
    setLitCount(0);
    setPhase('lighting');
  }, [canLight, phase]);

  const makeWish = useCallback(() => {
    if (phase === 'wish') setPhase('snuffing');
  }, [phase]);

  const catchCharm = useCallback(() => {
    if (phase !== 'flight') return;
    setCharmSettled(true);
    setPhase('caught');
  }, [phase]);

  const candlesVisible = canLight || phase === 'lighting' || phase === 'wish' || phase === 'snuffing' || phase === 'flight' || phase === 'caught';
  const flamesLit = phase === 'lighting' || phase === 'wish';
  const cakeVisible = phase !== 'idle' && phase !== 'intro' && phase !== 'gathering';
  const charmVisible = phase === 'flight' || phase === 'caught';

  return (
    <main
      ref={sceneRef}
      className={`birthday-scene birthday-scene--${phase}${chapterActive ? ' birthday-scene--active' : ''}`}
      aria-labelledby="birthday-scene-title"
    >
      <div className="birthday-scene__dust" aria-hidden="true">
        {MAGIC_PARTICLES.map((particle) => (
          <span
            className="birthday-scene__particle"
            key={particle.id}
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              '--particle-delay': particle.delay,
              '--particle-duration': particle.duration,
              '--gather-delay': particle.gatherDelay,
              '--gather-x': particle.gatherX,
              '--gather-y': particle.gatherY,
            }}
          />
        ))}
      </div>

      <header className="birthday-scene__header">
        <p>CHAPTER 06 · A WISH IN THE MAKING</p>
        <h1 id="birthday-scene-title">A Little Bit of Magic</h1>
      </header>

      <button className="birthday-scene__replay" type="button" onClick={replay}>
        Replay the magic
      </button>

      {(phase === 'intro' || phase === 'gathering') && (
        <p className="birthday-scene__opening" aria-live="polite">
          Sometimes, the best surprises arrive with a little magic...
        </p>
      )}

      {cakeVisible && (
        <section className="birthday-scene__reveal" aria-live="polite">
          <div className="birthday-scene__cake-column">
            <BirthdayCake candlesVisible={candlesVisible} litCount={litCount} flamesLit={flamesLit} />
            {charmVisible && (
              <WishCharm settled={charmSettled} caught={phase === 'caught'} onCatch={catchCharm} />
            )}
          </div>

          <aside className={`birthday-scene__parchment${phase === 'caught' ? ' birthday-scene__parchment--unfolded' : ''}`}>
            <span className="birthday-scene__parchment-kicker">
              {phase === 'caught' ? 'A LITTLE NOTE FOR YOU' : 'A NOTE BESIDE THE CAKE'}
            </span>

            {messageStep >= 1 && phase !== 'caught' && (
              <p className="birthday-scene__written-message">
                A little sweetness, made just for your special day.
              </p>
            )}
            {messageStep >= 2 && phase !== 'caught' && (
              <p className="birthday-scene__written-message birthday-scene__written-message--second">
                May this year bring you warmth, wonder, and all the things you love.
              </p>
            )}

            {phase === 'cake' && canLight && (
              <div className="birthday-scene__step birthday-scene__step--appear">
                <p>Every birthday deserves a little wish...</p>
                <button type="button" onClick={lightCandles}>
                  Light the candles <span aria-hidden="true">✦</span>
                </button>
              </div>
            )}
            {phase === 'lighting' && (
              <p className="birthday-scene__step" role="status">A little light for your birthday...</p>
            )}
            {phase === 'wish' && (
              <div className="birthday-scene__step birthday-scene__step--appear">
                <p>Now close your eyes, make a wish, and keep it tucked away...</p>
                <button type="button" onClick={makeWish}>I&apos;ve made my wish</button>
              </div>
            )}
            {phase === 'snuffing' && (
              <p className="birthday-scene__step" role="status">Your wish is on its way...</p>
            )}
            {phase === 'flight' && (
              <div className="birthday-scene__step birthday-scene__step--appear">
                <p>Looks like a little surprise escaped...</p>
                <span className="birthday-scene__instruction">Catch the golden wish charm</span>
              </div>
            )}
            {phase === 'caught' && (
              <>
                {hiddenMessageVisible && (
                  <p className="birthday-scene__hidden-message">
                    Even without a letter from a faraway school of magic, you&apos;re still someone worth celebrating.
                  </p>
                )}
                {finalMessageVisible && (
                  <p className="birthday-scene__final-message">Happiest birthday to you Fizu! <span aria-hidden="true">♡</span></p>
                )}
              </>
            )}
          </aside>
        </section>
      )}
    </main>
  );
}
