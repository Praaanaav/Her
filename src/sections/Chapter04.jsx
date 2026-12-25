import { useCallback, useEffect, useRef, useState } from 'react';

const REASON_MESSAGES = [
  'You make ordinary days feel softer.',
  'Your kindness leaves a little light.',
  'The world feels brighter with you in it.',
  'You make laughter come easier.',
  'Your presence brings a quiet comfort.',
  'You make small moments matter.',
  'There is only one you, and that is magic.',
  'You deserve the gentleness you give.',
  'You make joy feel close.',
  'Your heart is worth celebrating.',
  'You bring warmth without trying.',
  'You make being yourself beautiful.',
  'Your smile feels like a little sunrise.',
  'You make people feel welcome.',
  'You are more than enough, always.',
  'You turn simple things into something lovely.',
  'Your way of caring matters.',
  'You make the quiet moments sweeter.',
  'You have a light all your own.',
  'You make kindness feel effortless.',
  'Your laugh deserves to be heard often.',
  'You make life feel a little less heavy.',
  'You are easy to be grateful for.',
  'You make the everyday feel special.',
  'You bring a little hope wherever you go.',
  'You are lovely in ways you may not see.',
  'Your thoughtfulness means more than you know.',
  'You make warmth feel like home.',
  'You have a way of making things brighter.',
  'You are worth every kind word.',
  'You make room for tenderness.',
  'Your presence is its own gift.',
  'You make good things feel possible.',
  'You deserve to feel deeply appreciated.',
  'You make the world more gentle.',
  'Your little joys are worth protecting.',
  'You make being here feel worthwhile.',
  'You have a beautiful way of being you.',
  'You make love feel easy to give.',
  'You are someone to be thankful for.',
  'Your softness is a kind of strength.',
  'You make a little kindness go far.',
  'You deserve a day as lovely as you.',
  'You make the stars seem less far away.',
  'Your heart gives the world more color.',
  'You make happiness feel close enough to hold.',
  'You are a bright spot in this world.',
  'You make people glad you are here.',
  'Your existence is reason enough to celebrate.',
  'You make the good days even better.',
  'You deserve to be chosen, every day.',
  'Your way of seeing things is precious.',
  'You bring a calm that stays.',
  'You make a difference just by being you.',
  'You are the kind of person worth keeping close.',
  'You make life feel more beautiful.',
  'Your happiness matters, always.',
  'You make ordinary kindness feel extraordinary.',
  'You deserve all the soft things.',
  'Your spirit makes this world brighter.',
  'You make even silence feel gentle.',
  'You are a lovely reason to smile.',
  'Your heart makes room for so much good.',
  'You make the future feel a little warmer.',
  'You deserve to see yourself with kinder eyes.',
  'You make being cared for feel important.',
  'Your little light reaches farther than you think.',
  'You make every version of you worth loving.',
  'You bring a sweetness that cannot be copied.',
  'You deserve more joy than you can count.',
  'You make this moment better by being in it.',
  'Your care leaves the world better.',
  'You are a beautiful thought to return to.',
  'You make hope feel personal.',
  'You deserve to be celebrated without a reason.',
  'You make life gentler around the edges.',
  'Your presence is something to treasure.',
  'You are worthy on your hardest days, too.',
  'You make simple happiness feel profound.',
  'Your heart is a lovely place to know.',
  'You make the world feel less lonely.',
  'You deserve love that feels like peace.',
  'You make every good thing more meaningful.',
  'Your light does not need to be loud.',
  'You are worth showing up for.',
  'You make the little things glow.',
  'You deserve to feel proud of who you are.',
  'You make today a little more beautiful.',
  'Your kindness is never a small thing.',
  'You are a gift in your own quiet way.',
  'You make love feel worth believing in.',
  'You deserve the same care you give.',
  'Your presence turns enough into plenty.',
  'You make good hearts feel at home.',
  'You are a reason to look forward.',
  'You make the world sweeter simply by being you.',
  'You deserve to be loved exactly as you are.',
  'You make every star feel like a small thank-you.',
  'You are wonderful, even on ordinary days.',
  'Because you are you, and that is everything.',
];

const createUniverseReasons = () => {
  let seed = 41025;
  const random = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
  const reasons = [];
  let attempts = 0;

  while (reasons.length < 100 && attempts < 50000) {
    attempts += 1;
    const x = 4 + random() * 92;
    const y = 4 + random() * 92;
    const overlapsChapterCounter = x > 75 && y < 7;
    const overlapsBottomControls = y > 92 && (x < 38 || x > 46);
    if (overlapsChapterCounter || overlapsBottomControls) continue;

    const hasRoom = reasons.every((reason) => (
      Math.hypot((x - reason.x) * 0.462, y - reason.y) >= 3.7
    ));

    if (hasRoom) {
      reasons.push({
        id: `reason-${String(reasons.length + 1).padStart(3, '0')}`,
        x,
        y,
        size: 12 + Math.round(random() * 14),
        message: REASON_MESSAGES[reasons.length],
      });
    }
  }

  if (reasons.length !== 100) {
    throw new Error(`Could only place ${reasons.length} of 100 universe stars.`);
  }

  return reasons;
};

const UNIVERSE_REASONS = createUniverseReasons();

const SKY_TWINKLES = [
  { x: 12, y: 26, delay: '0s', size: 4 },
  { x: 26, y: 46, delay: '1.1s', size: 3 },
  { x: 42, y: 25, delay: '0.5s', size: 3 },
  { x: 67, y: 31, delay: '1.7s', size: 4 },
  { x: 91, y: 27, delay: '0.8s', size: 3 },
  { x: 9, y: 68, delay: '1.4s', size: 3 },
  { x: 87, y: 68, delay: '0.3s', size: 4 },
  { x: 34, y: 83, delay: '1.9s', size: 3 },
  { x: 79, y: 82, delay: '0.9s', size: 3 },
];

function CelestialMusic({ active }) {
  const audioRef = useRef(null);
  const playbackAttemptRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.2;
    const attempt = ++playbackAttemptRef.current;
    setAutoplayBlocked(false);
    setAudioUnavailable(false);

    try {
      await audio.play();
      if (attempt === playbackAttemptRef.current) setIsPlaying(true);
    } catch (error) {
      if (attempt !== playbackAttemptRef.current) return;

      setIsPlaying(false);
      if (error.name === 'NotAllowedError') {
        setAutoplayBlocked(true);
      } else {
        setAudioUnavailable(true);
        console.warn('Universe music could not be played.', error);
      }
    }
  }, []);

  const togglePlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      void startPlayback();
    } else {
      playbackAttemptRef.current += 1;
      audio.pause();
      setAutoplayBlocked(false);
    }
  }, [startPlayback]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    if (active) {
      audio.currentTime = 0;
      void startPlayback();
    } else {
      playbackAttemptRef.current += 1;
      audio.pause();
      audio.currentTime = 0;
      setIsPlaying(false);
      setAutoplayBlocked(false);
      setAudioUnavailable(false);
    }

    return () => {
      playbackAttemptRef.current += 1;
      audio.pause();
      audio.currentTime = 0;
    };
  }, [active, startPlayback]);

  const status = audioUnavailable
    ? 'Add public/audio/ch-3.mp3'
    : autoplayBlocked
      ? 'Press play to listen'
      : isPlaying
        ? 'Now playing'
        : 'Optional music';

  return (
    <div className="universe-scene__music" aria-label="Celestial music player">
      <audio
        ref={audioRef}
        src="/audio/ch-3.mp3"
        preload="none"
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setAudioUnavailable(true);
        }}
      />
      <button
        type="button"
        className="universe-scene__music-button"
        onClick={togglePlayback}
        aria-label={isPlaying ? 'Pause celestial music' : 'Play celestial music'}
        aria-pressed={isPlaying}
      >
        <span className="universe-scene__music-icon" aria-hidden="true">
          {isPlaying ? 'Ⅱ' : '▶'}
        </span>
        <span>{isPlaying ? 'MUSIC ON' : 'MUSIC'}</span>
      </button>
      <span className="universe-scene__music-status" role="status" aria-live="polite">
        {status}
      </span>
    </div>
  );
}

export default function Chapter04() {
  const sceneRef = useRef(null);
  const [chapterActive, setChapterActive] = useState(false);
  const [discoveredReasons, setDiscoveredReasons] = useState([]);
  const [selectedReasonId, setSelectedReasonId] = useState(null);
  const selectedReason = UNIVERSE_REASONS.find(({ id }) => id === selectedReasonId);
  const selectedDiscoveryOrder = selectedReason
    ? discoveredReasons.indexOf(selectedReason.id) + 1
    : null;
  const allDiscovered = discoveredReasons.length === UNIVERSE_REASONS.length;
  const messagePlacement = selectedReason
    ? selectedReason.y > 55
      ? 'universe-scene__message--above'
      : 'universe-scene__message--below'
    : 'universe-scene__message--final';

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
    if (!chapterActive) {
      setDiscoveredReasons([]);
      setSelectedReasonId(null);
    }
  }, [chapterActive]);

  const discoverReason = useCallback((reason) => {
    setDiscoveredReasons((reasons) => (
      reasons.includes(reason.id) ? reasons : [...reasons, reason.id]
    ));
    setSelectedReasonId(reason.id);
  }, []);

  const constellationPoints = discoveredReasons
    .map((id) => UNIVERSE_REASONS.find((reason) => reason.id === id))
    .filter(Boolean)
    .map(({ x, y }) => `${x},${y}`)
    .join(' ');
  const completeConstellationPoints = allDiscovered
    ? `${constellationPoints} ${UNIVERSE_REASONS[0].x},${UNIVERSE_REASONS[0].y}`
    : constellationPoints;

  return (
    <main
      ref={sceneRef}
      className={`universe-scene${chapterActive ? ' universe-scene--active' : ''}`}
      aria-labelledby="universe-title"
    >
      <div className="universe-scene__sky" aria-hidden="true" />
      <svg className="universe-scene__moon" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M68 8C40 10 18 29 18 52s22 40 50 40C49 79 39 66 39 50S49 19 68 8Z" />
      </svg>

      <header className="universe-scene__heading universe-scene__entrance">
        <p className="universe-scene__eyebrow">CHAPTER 04 · A CELESTIAL COLLECTION</p>
        <h1 id="universe-title">A Universe of Reasons</h1>
        <p>
          If I could count all the stars in the sky, I&apos;d still need more to
          describe what makes you special.
        </p>
      </header>

      <div className="universe-scene__field universe-scene__entrance" aria-label="Reasons among the stars">
        <svg
          className="universe-scene__constellations"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polyline className="universe-scene__distant-constellation" points="8,22 12,18 16,21 20,16 24,19" />
          <polyline className="universe-scene__distant-constellation" points="76,18 80,22 84,17 89,21 93,18" />
          {discoveredReasons.length > 1 && (
            <polyline
              key={discoveredReasons.join('-')}
              className={`universe-scene__discovered-constellation${allDiscovered ? ' universe-scene__discovered-constellation--complete' : ''}`}
              points={completeConstellationPoints}
            />
          )}
        </svg>

        {SKY_TWINKLES.map((star, index) => (
          <span
            key={`sky-${index}`}
            className="universe-scene__twinkle"
            style={{
              '--star-x': `${star.x}%`,
              '--star-y': `${star.y}%`,
              '--star-delay': star.delay,
              '--star-size': `${star.size}px`,
            }}
            aria-hidden="true"
          />
        ))}

        {UNIVERSE_REASONS.map((reason) => {
          const discoveryIndex = discoveredReasons.indexOf(reason.id);
          const discovered = discoveryIndex !== -1;
          const discoveryOrder = discovered ? discoveryIndex + 1 : null;

          return (
            <button
              key={reason.id}
              type="button"
              className={`universe-scene__star${discovered ? ' universe-scene__star--discovered' : ''}`}
              style={{
                '--star-x': `${reason.x}%`,
                '--star-y': `${reason.y}%`,
                '--star-size': `${reason.size}px`,
              }}
              onClick={() => discoverReason(reason)}
              aria-label={discovered ? `View discovered star ${discoveryOrder}` : 'Discover a new star'}
              aria-pressed={discovered}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m12 1.8 3 6.7 7.2.8-5.4 4.8 1.5 7.1-6.3-3.8-6.3 3.8 1.5-7.1-5.4-4.8 7.2-.8z" />
              </svg>
              {discovered && (
                <span className="universe-scene__star-number">{discoveryOrder}</span>
              )}
            </button>
          );
        })}
      </div>

      <p className="universe-scene__progress" aria-live="polite">
        {discoveredReasons.length} of {UNIVERSE_REASONS.length} stars discovered
      </p>

      {(selectedReason || allDiscovered) && (
        <aside
          className={`universe-scene__message ${messagePlacement}`}
          style={selectedReason ? {
            '--message-x': `${selectedReason.x}%`,
            '--message-y': `${selectedReason.y}%`,
            '--message-align': selectedReason.x < 40
              ? '0%'
              : selectedReason.x > 60
                ? '-100%'
                : '-50%',
          } : undefined}
          aria-live="polite"
        >
          {selectedReason && (
            <>
              <p className="universe-scene__message-label">
                STAR {selectedDiscoveryOrder}
              </p>
              <p className="universe-scene__message-copy">{selectedReason.message}</p>
            </>
          )}
          {allDiscovered && (
            <p className="universe-scene__final-message">
              And that&apos;s just a little part of what makes you, you.
            </p>
          )}
          {selectedReason && (
            <button
              type="button"
              className="universe-scene__message-close"
              onClick={() => setSelectedReasonId(null)}
              aria-label="Close reason"
            >
              &times;
            </button>
          )}
        </aside>
      )}

      <CelestialMusic active={chapterActive} />
    </main>
  );
}
