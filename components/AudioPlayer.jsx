// src/components/AudioPlayer.jsx
import React, { useState, useRef, useEffect } from 'react';

function AudioPlayer({ audioSrc, audioText, meaning }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // cleanup on unmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const playFallbackTTS = (text) => {
    if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.9;
    utterance.pitch = 1.05;

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    // pick Arabic voice if available
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length) {
      const ar = voices.find(v => v.lang && v.lang.startsWith('ar')) || voices[0];
      if (ar) utterance.voice = ar;
    }

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const handlePlay = async () => {
    // If an audioSrc is provided, prefer playing that file
    if (audioSrc) {
      try {
        if (!audioRef.current) audioRef.current = new Audio(audioSrc);

        // attach events once
        audioRef.current.onplay = () => setIsPlaying(true);
        audioRef.current.onended = () => setIsPlaying(false);
        audioRef.current.onerror = () => {
          setIsPlaying(false);
          // fallback to TTS if file fails
          playFallbackTTS(audioText || meaning || '');
        };

        await audioRef.current.play();
      } catch (e) {
        console.warn('Audio play failed, falling back to TTS', e);
        playFallbackTTS(audioText || meaning || '');
      }

      return;
    }

    // No audioSrc: use TTS
    playFallbackTTS(audioText || meaning || '');
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    }
  };

  return (
    <div className="audio-controls">
      <button
        className="play-btn"
        onClick={isPlaying ? handleStop : handlePlay}
        aria-label={isPlaying ? 'إيقاف الصوت' : 'تشغيل الصوت'}
      >
        <span style={{ marginRight: 8 }}>{isPlaying ? '⏹️' : '▶️'}</span>
        <span>{isPlaying ? 'إيقاف' : 'تشغيل الاسم'}</span>
      </button>
    </div>
  );
}

export default AudioPlayer;