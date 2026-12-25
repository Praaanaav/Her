import { useCallback, useEffect, useRef, useState } from 'react';
import { LETTER_AUDIO_SRC, LETTER_PHOTO, MAIN_LETTER, POSTSCRIPT } from '../data/chapter07Letter';
import './Chapter07.css';

function PressedFlower() {
  return (
    <svg viewBox="0 0 96 128" aria-hidden="true">
      <path d="M47 58c-2 23 0 42 3 62" fill="none" stroke="#718064" strokeWidth="2" />
      <path d="M48 91c-13-13-23-14-29-12 5 10 16 17 30 18m4-17c11-15 21-18 28-17-4 12-14 20-28 23" fill="#849274" stroke="#657452" strokeWidth="1.5" />
      <g fill="#c99a91" stroke="#aa766f" strokeWidth="1">
        <ellipse cx="48" cy="33" rx="8" ry="17" />
        <ellipse cx="48" cy="33" rx="8" ry="17" transform="rotate(60 48 42)" />
        <ellipse cx="48" cy="33" rx="8" ry="17" transform="rotate(120 48 42)" />
        <ellipse cx="48" cy="33" rx="8" ry="17" transform="rotate(180 48 42)" />
        <ellipse cx="48" cy="33" rx="8" ry="17" transform="rotate(240 48 42)" />
        <ellipse cx="48" cy="33" rx="8" ry="17" transform="rotate(300 48 42)" />
      </g>
      <circle cx="48" cy="42" r="5" fill="#b49458" />
    </svg>
  );
}

export default function Chapter07() {
  const sceneRef = useRef(null);
  const audioRef = useRef(null);
  const [chapterActive, setChapterActive] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [letterVisible, setLetterVisible] = useState(false);
  const [visibleCharacters, setVisibleCharacters] = useState(0);
  const [flowerNoteVisible, setFlowerNoteVisible] = useState(false);
  const [postscriptOpen, setPostscriptOpen] = useState(false);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioError, setAudioError] = useState('');
  const [audioAvailable, setAudioAvailable] = useState(Boolean(LETTER_AUDIO_SRC));
  const [volume, setVolume] = useState(0.7);

  const letterComplete = visibleCharacters >= MAIN_LETTER.length;

  const resetExperience = useCallback(() => {
    setEnvelopeOpen(false);
    setLetterVisible(false);
    setVisibleCharacters(0);
    setFlowerNoteVisible(false);
    setPostscriptOpen(false);
    setPhotoOpen(false);
    setAudioPlaying(false);
    setAudioAvailable(Boolean(LETTER_AUDIO_SRC));
    setAudioError('');
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, []);

  useEffect(() => {
    const section = sceneRef.current?.closest('.chapter-section');
    const scrollContainer = section?.closest('.scroll-container');
    if (!section) return undefined;

    if (!('IntersectionObserver' in window)) {
      setChapterActive(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setChapterActive(entry.isIntersecting && entry.intersectionRatio >= 0.5),
      { root: scrollContainer || null, threshold: [0, 0.5] }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!chapterActive) resetExperience();
  }, [chapterActive, resetExperience]);

  useEffect(() => {
    if (!envelopeOpen || !chapterActive) return undefined;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setLetterVisible(true), reducedMotion ? 50 : 1050);
    return () => window.clearTimeout(timer);
  }, [chapterActive, envelopeOpen]);

  useEffect(() => {
    if (!letterVisible || !chapterActive || letterComplete) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleCharacters(MAIN_LETTER.length);
      return undefined;
    }

    const timer = window.setInterval(() => {
      setVisibleCharacters((current) => Math.min(current + 1, MAIN_LETTER.length));
    }, 19);
    return () => window.clearInterval(timer);
  }, [chapterActive, letterComplete, letterVisible]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume, letterVisible]);

  const openEnvelope = () => {
    if (chapterActive && !envelopeOpen) setEnvelopeOpen(true);
  };

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError('');
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setAudioError('Playback could not start. Please try again.');
      }
    } else {
      audio.pause();
    }
  };

  return (
    <main
      ref={sceneRef}
      className={`letter-chapter${envelopeOpen ? ' letter-chapter--opening' : ''}${letterVisible ? ' letter-chapter--reading' : ''}`}
      aria-labelledby="letter-chapter-title"
    >
      <div className="letter-chapter__sunlight" aria-hidden="true" />
      <div className="letter-chapter__desk-edge" aria-hidden="true" />
      <div className="letter-chapter__petal letter-chapter__petal--one" aria-hidden="true" />
      <div className="letter-chapter__petal letter-chapter__petal--two" aria-hidden="true" />
      <div className="letter-chapter__pen" aria-hidden="true"><span /></div>

      <header className="letter-chapter__heading">
        <p className="letter-chapter__kicker">A LITTLE SOMETHING I WROTE FOR YOU</p>
        <h1 id="letter-chapter-title">Some Things Are Better Left Written...</h1>
        {!letterVisible && (
          <p className="letter-chapter__intro">
            Not every feeling needs a big celebration. Some deserve a quiet moment and a little letter.
          </p>
        )}
      </header>

      {!letterVisible && (
        <section className="letter-chapter__waiting" aria-label="A sealed letter waiting to be opened">
          <button
            type="button"
            className={`letter-envelope${envelopeOpen ? ' letter-envelope--opened' : ''}`}
            onClick={openEnvelope}
            disabled={envelopeOpen}
            aria-label="Open the sealed letter"
          >
            <span className="letter-envelope__back" />
            <span className="letter-envelope__paper" />
            <span className="letter-envelope__flap" />
            <span className="letter-envelope__front" />
            <span className="letter-envelope__recipient">A letter for you</span>
            <span className="letter-envelope__seal" aria-hidden="true">♡</span>
          </button>
          <p className="letter-chapter__instruction">
            {envelopeOpen ? 'The seal is opening...' : "There's a letter waiting for you."}
          </p>
        </section>
      )}

      {letterVisible && (
        <section className="letter-chapter__reading" aria-label="The letter">
          <article className="letter-paper">
            <div className="letter-paper__body">
              <p className="letter-paper__text" aria-label={MAIN_LETTER} aria-live="off">
                {MAIN_LETTER.slice(0, visibleCharacters)}
                {!letterComplete && <span className="letter-paper__caret" aria-hidden="true" />}
              </p>

              {LETTER_PHOTO.src && (
                <button
                  type="button"
                  className="letter-photo"
                  onClick={() => setPhotoOpen(true)}
                  aria-label="Enlarge the photograph"
                >
                  <span className="letter-photo__tape" aria-hidden="true" />
                  <img src={LETTER_PHOTO.src} alt={LETTER_PHOTO.caption || 'A photograph tucked into the letter'} />
                  <span className="letter-photo__caption">{LETTER_PHOTO.caption}</span>
                </button>
              )}

              <div className="letter-paper__flower-column">
                <button
                  type="button"
                  className={`pressed-flower${flowerNoteVisible ? ' pressed-flower--lifted' : ''}`}
                  onClick={() => setFlowerNoteVisible((visible) => !visible)}
                  aria-expanded={flowerNoteVisible}
                  aria-label="Reveal the pressed flower's little note"
                >
                  <PressedFlower />
                </button>
                {flowerNoteVisible && (
                  <p className="pressed-flower__note">
                    Just a little reminder that even the smallest things can make a day beautiful.
                  </p>
                )}
              </div>
            </div>

            {letterComplete && (
              <div className="letter-paper__afterword">
                <button
                  type="button"
                  className={`letter-ps${postscriptOpen ? ' letter-ps--open' : ''}`}
                  onClick={() => setPostscriptOpen((open) => !open)}
                  aria-expanded={postscriptOpen}
                >
                  <span className="letter-ps__hint">Wait... there&apos;s one more thing.</span>
                  <span className="letter-ps__fold" aria-hidden="true" />
                  {postscriptOpen && <span className="letter-ps__message">{POSTSCRIPT}</span>}
                </button>

                {postscriptOpen && (
                  <div className="letter-chapter__ending">
                    <p>Keep this letter. Some words are meant to be read more than once.</p>
                    <button type="button" onClick={resetExperience}>Read it again</button>
                  </div>
                )}
              </div>
            )}
          </article>

          {LETTER_AUDIO_SRC && audioAvailable && (
            <div className="letter-audio">
              <audio
                ref={audioRef}
                src={LETTER_AUDIO_SRC}
                preload="metadata"
                onPlay={() => setAudioPlaying(true)}
                onPause={() => setAudioPlaying(false)}
                onEnded={() => setAudioPlaying(false)}
                onError={() => {
                  setAudioAvailable(false);
                  setAudioPlaying(false);
                }}
              />
              <button type="button" onClick={toggleAudio} aria-label={audioPlaying ? 'Pause letter recording' : 'Play letter recording'}>
                {audioPlaying ? 'Pause voice letter' : 'Listen to the letter'}
              </button>
              <label>
                <span>Volume</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(event) => setVolume(Number(event.target.value))}
                  aria-label="Letter recording volume"
                />
              </label>
              <span className={`letter-audio__indicator${audioPlaying ? ' letter-audio__indicator--playing' : ''}`}>
                {audioPlaying ? 'Playing' : 'Ready'}
              </span>
              {audioError && <p role="status">{audioError}</p>}
            </div>
          )}
        </section>
      )}

      {photoOpen && LETTER_PHOTO.src && (
        <div className="letter-photo-modal" role="dialog" aria-modal="true" aria-label="Photograph from the letter" onClick={() => setPhotoOpen(false)}>
          <button type="button" onClick={() => setPhotoOpen(false)} aria-label="Close enlarged photograph">×</button>
          <img src={LETTER_PHOTO.src} alt={LETTER_PHOTO.caption || 'Enlarged photograph'} onClick={(event) => event.stopPropagation()} />
          {LETTER_PHOTO.caption && <p>{LETTER_PHOTO.caption}</p>}
        </div>
      )}
    </main>
  );
}
