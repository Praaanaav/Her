/* =========================================
   LibraryAudioManager
   =========================================
   Handles the library door sound and shared ambience.
   ========================================= */

import { useState, useEffect, useRef, useCallback } from 'react';
import { createContext, useContext } from 'react';

const AudioContext = createContext(null);

const AUDIO_PATHS = {
  door: '/audio/door-open.mp3',
  ambience: '/audio/library-music.mp3',
};

let audioRef = null;

export const LibraryAudioProvider = ({ children }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isAmbiencePlaying, setIsAmbiencePlaying] = useState(false);
  const isMutedRef = useRef(isMuted);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const playSound = useCallback((key, { loop = false, volume: level = 1 } = {}) => {
    const audio = audioRef?.[key];
    if (!audio) return Promise.resolve(false);

    audio.pause();
    audio.currentTime = 0;
    audio.volume = key === 'ambience' && isMutedRef.current ? 0 : level;
    audio.loop = loop;

    try {
      const promise = audio.play();
      return promise
        ? promise.then(() => true).catch(() => false)
        : Promise.resolve(true);
    } catch {
      return Promise.resolve(false);
    }
  }, []);

  const playDoor = useCallback(
    () => playSound('door', { volume: 0.5 }),
    [playSound]
  );

  const startAmbience = useCallback(async () => {
    const started = await playSound('ambience', { loop: true, volume: 0.3 });
    setIsAmbiencePlaying(started);
    return started;
  }, [playSound]);

  const toggleAmbience = useCallback(async () => {
    const audio = audioRef?.ambience;
    if (!audio) return false;

    if (!audio.paused) {
      audio.pause();
      audio.currentTime = 0;
      setIsAmbiencePlaying(false);
      return false;
    }

    return startAmbience();
  }, [startAmbience]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      isMutedRef.current = next;
      const ambience = audioRef?.ambience;
      if (ambience) {
        ambience.volume = next ? 0 : 0.3;
      }
      return next;
    });
  }, []);

  const stopAll = useCallback(() => {
    if (audioRef) {
      Object.values(audioRef).forEach((audio) => {
        if (audio) {
          audio.pause();
          audio.currentTime = 0;
        }
      });
    }
    setIsAmbiencePlaying(false);
  }, []);

  useEffect(() => {
    const els = {};
    Object.entries(AUDIO_PATHS).forEach(([key, src]) => {
      try {
        const audio = new Audio(src);
        audio.preload = 'auto';
        audio.volume = key === 'ambience' ? 0.35 : 1;
        if (key === 'ambience') audio.loop = true;
        els[key] = audio;
      } catch (err) {
        console.warn(`Failed to load audio ${key}:`, err);
      }
    });
    audioRef = els;

    return () => stopAll();
  }, [stopAll]);

  const value = {
    isMuted,
    isAmbiencePlaying,
    playDoor,
    startAmbience,
    toggleAmbience,
    toggleMute,
    stopAll,
  };

  return (
    <AudioContext.Provider value={value}>{children}</AudioContext.Provider>
  );
};

export const useLibraryAudio = () => {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error('useLibraryAudio must be used within LibraryAudioProvider');
  return ctx;
};
