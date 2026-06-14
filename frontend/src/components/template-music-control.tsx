"use client";

import { Music2, Pause, Play } from "lucide-react";
import { useRef, useState } from "react";

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

export function TemplateMusicControl({ accent }: { accent: string }) {
  const [playing, setPlaying] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  function startMusic() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const context = contextRef.current ?? new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(392, context.currentTime);
    oscillator.frequency.linearRampToValueAtTime(523.25, context.currentTime + 1.8);
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.045, context.currentTime + 0.5);

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();

    contextRef.current = context;
    oscillatorRef.current = oscillator;
    gainRef.current = gain;
    setPlaying(true);
  }

  function stopMusic() {
    const context = contextRef.current;
    const oscillator = oscillatorRef.current;
    const gain = gainRef.current;

    if (context && oscillator && gain) {
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.3);
      oscillator.stop(context.currentTime + 0.35);
    }

    oscillatorRef.current = null;
    gainRef.current = null;
    setPlaying(false);
  }

  return (
    <button
      type="button"
      onClick={playing ? stopMusic : startMusic}
      className="music-float fixed bottom-5 right-5 z-50 flex h-14 items-center gap-3 rounded-full px-4 text-sm font-bold text-white shadow-2xl ring-1 ring-white/35"
      style={{ backgroundColor: accent }}
      aria-label={playing ? "Matikan musik" : "Putar musik"}
    >
      <Music2 size={19} />
      {playing ? <Pause size={18} /> : <Play size={18} />}
      <span>{playing ? "Musik On" : "Putar Musik"}</span>
    </button>
  );
}
