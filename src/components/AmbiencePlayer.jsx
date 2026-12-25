/* =========================================
   AmbiencePlayer
   =========================================
   Controls the shared library ambience track.
   ========================================= */

import { useLibraryAudio } from './LibraryAudioManager';

export default function AmbiencePlayer() {
  const {
    isAmbiencePlaying,
    isMuted,
    toggleAmbience,
    toggleMute,
  } = useLibraryAudio();

  return (
    <div className="ambience-player">
      <span className="ambience-label">Library ambience</span>
      <div className="ambience-controls">
        <button
          type="button"
          className={`ambience-btn ${isAmbiencePlaying ? 'active' : ''} ${isMuted ? 'muted' : ''}`}
          onClick={toggleAmbience}
          title="Library Music"
          aria-pressed={isAmbiencePlaying}
        >
          <span className="ambience-dot" />
          <span className="ambience-name">Library Music</span>
        </button>
        <button
          type="button"
          className="ambience-mute"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute ambience' : 'Mute ambience'}
          aria-pressed={isMuted}
        >
          {isMuted ? '🔇' : '🔊'}
        </button>
      </div>
    </div>
  );
}
