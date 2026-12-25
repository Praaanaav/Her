import { useCallback, useEffect, useRef, useState } from 'react';

export const MEMORY_PHOTOS = [
  { id: 'memory-01', src: '/memories/1.jpg', alt: 'Memory photo 1', caption: 'A hug worth keeping forever', tilt: -5 },
  { id: 'memory-02', src: '/memories/2.jpg', alt: 'Memory photo 2', caption: 'Two smiles, one sweet selfie', tilt: 4 },
  { id: 'memory-03', src: '/memories/3.jpg', alt: 'Memory photo 3', caption: 'Dressed up, glowing with joy', tilt: -2 },
  { id: 'memory-04', src: '/memories/4.jpeg', alt: 'Memory photo 4', caption: 'A quiet moment in green', tilt: 5 },
  { id: 'memory-05', src: '/memories/5.jpeg', alt: 'Memory photo 5', caption: 'A little sunshine among palms', tilt: 3 },
  { id: 'memory-06', src: '/memories/6.jpeg', alt: 'Memory photo 6', caption: 'Evening lights, little city adventure', tilt: -4 },
  { id: 'memory-07', src: '/memories/7.jpeg', alt: 'Memory photo 7', caption: 'Sunshine and flowers, just because', tilt: 2 },
  { id: 'memory-08', src: '/memories/8.jpeg', alt: 'Memory photo 8', caption: 'A day made for wandering', tilt: -3 },
];

const getPhotoLabel = (index) => `memory photo ${index + 1}`;

function PhotoContent({ photo, index, focused = false }) {
  if (photo.src) {
    return (
      <img
        className={focused ? 'memory-wall__focused-image' : 'memory-wall__photo-image'}
        src={photo.src}
        alt={photo.alt || getPhotoLabel(index)}
        loading={focused ? 'eager' : 'lazy'}
        decoding="async"
      />
    );
  }

  return (
    <span className="memory-wall__photo-placeholder">
      Add photo {String(index + 1).padStart(2, '0')}
    </span>
  );
}

function MemoryCassettePlayer({ active }) {
  const audioRef = useRef(null);
  const playbackAttemptRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [volume, setVolume] = useState(0.2);

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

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
        console.warn('Memory Wall audio could not be played.', error);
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

    audio.volume = volume;
    return undefined;
  }, [volume]);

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
    ? 'Add public/audio/memory-wall.mp3 to play'
    : autoplayBlocked
      ? 'Your browser blocked automatic playback.'
      : isPlaying
        ? 'Now playing'
        : 'Ready when you are';

  return (
    <section
      className={`memory-wall__cassette-player${isPlaying ? ' memory-wall__cassette-player--playing' : ''}`}
      aria-label="Vintage cassette player"
    >
      <audio
        ref={audioRef}
        src="/audio/memory-wall.mp3"
        preload="none"
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setAudioUnavailable(true);
        }}
      />

      <span className="memory-wall__headphones" aria-hidden="true">
        <span className="memory-wall__headphone-band" />
        <span className="memory-wall__earcup memory-wall__earcup--left" />
        <span className="memory-wall__earcup memory-wall__earcup--right" />
      </span>

      <div className="memory-wall__cassette-unit">
        <div className="memory-wall__deck-heading">
          <span>MEMORY DECK</span>
          <span className="memory-wall__power-light" aria-hidden="true" />
        </div>

        <button
          type="button"
          className="memory-wall__tape-button"
          onClick={togglePlayback}
          aria-label={isPlaying ? 'Pause young and beautiful by Lana Del Rey' : 'Play young and beautiful by Lana Del Rey'}
          aria-pressed={isPlaying}
        >
          <span className="memory-wall__tape-label">A song for these memories ♡</span>
          <span className="memory-wall__tape-reels" aria-hidden="true">
            <span className="memory-wall__reel memory-wall__reel--left" />
            <span className="memory-wall__tape-ribbon" />
            <span className="memory-wall__reel memory-wall__reel--right" />
          </span>
        </button>

        <div className="memory-wall__player-controls">
          <div className="memory-wall__physical-buttons">
            <button
              type="button"
              className="memory-wall__play-button"
              onClick={togglePlayback}
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
              aria-pressed={isPlaying}
            >
              <span aria-hidden="true">{isPlaying ? 'Ⅱ' : '▶'}</span>
            </button>
            <span className="memory-wall__small-button" aria-hidden="true">◀◀</span>
            <span className="memory-wall__small-button" aria-hidden="true">▶▶</span>
          </div>

          <label className="memory-wall__volume">
            <span>VOL</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              aria-label="Player volume"
              onChange={(event) => {
                const nextVolume = Number(event.target.value);
                setVolume(nextVolume);
                if (audioRef.current) audioRef.current.volume = nextVolume;
              }}
            />
          </label>
        </div>
      </div>

      <p className="memory-wall__track">young and beautiful <span>·</span> Lana Del Rey</p>
      <p className="memory-wall__audio-status" role="status" aria-live="polite">
        <span className={isPlaying ? 'memory-wall__status-light memory-wall__status-light--on' : 'memory-wall__status-light'} />
        {status}
      </p>
      {autoplayBlocked && (
        <button
          type="button"
          className="memory-wall__autoplay-button"
          onClick={togglePlayback}
        >
          Tap to play
        </button>
      )}
    </section>
  );
}

export default function Chapter03() {
  const wallRef = useRef(null);
  const [chapterActive, setChapterActive] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [viewerDirection, setViewerDirection] = useState(0);
  const selectedPhoto = selectedIndex === null ? null : MEMORY_PHOTOS[selectedIndex];
  const movePhoto = useCallback((direction) => {
    setViewerDirection(direction);
    setSelectedIndex((index) => (
      (index + direction + MEMORY_PHOTOS.length) % MEMORY_PHOTOS.length
    ));
  }, []);

  useEffect(() => {
    const section = wallRef.current?.closest('.chapter-section');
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
    if (!chapterActive) setSelectedIndex(null);
  }, [chapterActive]);

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedIndex(null);
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        movePhoto(event.key === 'ArrowLeft' ? -1 : 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movePhoto, selectedIndex]);

  return (
    <main
      ref={wallRef}
      className={`memory-wall${chapterActive ? ' memory-wall--active' : ''}`}
    >
      <div className="memory-wall__lights" aria-hidden="true">
        <span className="memory-wall__string memory-wall__string--one" />
        <span className="memory-wall__string memory-wall__string--two" />
        <span className="memory-wall__string memory-wall__string--three" />
      </div>

      <header className="memory-wall__heading">
        <p className="memory-wall__eyebrow">CHAPTER 03 · THE MEMORY WALL</p>
        <h1 id="memory-wall-title">A Wall Full of Little Moments</h1>
        <p>Some memories are too special to leave in the past.</p>
      </header>

      <div className="memory-wall__photos" aria-label="Photographs and memory placeholders">
        {MEMORY_PHOTOS.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            className="memory-wall__polaroid"
            style={{
              '--polaroid-tilt': `${photo.tilt}deg`,
              '--stagger-delay': `${index * 85}ms`,
              '--wind-shift': index % 2 === 0 ? '-4px' : '4px',
              '--wind-return': index % 2 === 0 ? '2px' : '-2px',
              '--wind-angle': index % 2 === 0 ? '1.2deg' : '-1.2deg',
              '--float-duration': `${6 + (index % 3) * 0.7}s`,
            }}
            onClick={() => {
              setViewerDirection(0);
              setSelectedIndex(index);
            }}
            aria-label={`Open ${photo.caption || getPhotoLabel(index)}`}
          >
            <span className="memory-wall__frame">
              <span className="memory-wall__tape" aria-hidden="true" />
              <span className="memory-wall__pin" aria-hidden="true" />
              <span className="memory-wall__photo">
                <PhotoContent photo={photo} index={index} />
              </span>
              <span className="memory-wall__caption">
                {photo.caption || 'Add a caption'}
              </span>
            </span>
          </button>
        ))}
      </div>

      <p className="memory-wall__footer">Some moments deserve to stay forever.</p>
      <MemoryCassettePlayer active={chapterActive} />

      {selectedPhoto && (
        <div
          className="memory-wall__viewer"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.caption || getPhotoLabel(selectedIndex)}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedIndex(null);
          }}
        >
          <button
            type="button"
            className="memory-wall__close"
            aria-label="Close photograph"
            onClick={() => setSelectedIndex(null)}
          >
            <span aria-hidden="true">&times;</span>
          </button>
          <button
            type="button"
            className="memory-wall__nav memory-wall__nav--previous"
            aria-label="Previous photograph"
            onClick={() => movePhoto(-1)}
          >
            <span aria-hidden="true">&larr;</span>
          </button>

          <figure
            key={selectedPhoto.id}
            className={`memory-wall__focused-frame${viewerDirection > 0 ? ' memory-wall__focused-frame--next' : ''}${viewerDirection < 0 ? ' memory-wall__focused-frame--previous' : ''}`}
          >
            <div className="memory-wall__focused-photo">
              <PhotoContent photo={selectedPhoto} index={selectedIndex} focused />
            </div>
            <figcaption className="memory-wall__focused-caption">
              {selectedPhoto.caption || 'Add a memory caption'}
            </figcaption>
          </figure>

          <button
            type="button"
            className="memory-wall__nav memory-wall__nav--next"
            aria-label="Next photograph"
            onClick={() => movePhoto(1)}
          >
            <span aria-hidden="true">&rarr;</span>
          </button>
          <span className="memory-wall__counter">
            {String(selectedIndex + 1).padStart(2, '0')} / {String(MEMORY_PHOTOS.length).padStart(2, '0')}
          </span>
        </div>
      )}
    </main>
  );
}
