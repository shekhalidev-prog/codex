import { useCallback, useEffect, useRef } from "react";

/** Optional, opt-in ambience. Nothing is created until the user enables sound. */
export function useCodexSound(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);
  const droneRef = useRef<{ stop: () => void } | null>(null);

  const ctx = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) return null;
      ctxRef.current = new Ctor();
    }
    void ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  useEffect(() => {
    if (!enabled) {
      droneRef.current?.stop();
      droneRef.current = null;
      return;
    }
    const audio = ctx();
    if (!audio) return;

    const gain = audio.createGain();
    gain.gain.value = 0;
    gain.connect(audio.destination);
    gain.gain.linearRampToValueAtTime(0.035, audio.currentTime + 3);

    const osc = audio.createOscillator();
    osc.type = "sine";
    osc.frequency.value = 55;
    const osc2 = audio.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.value = 82.5;
    const sub = audio.createGain();
    sub.gain.value = 0.35;
    osc2.connect(sub).connect(gain);
    osc.connect(gain);
    osc.start();
    osc2.start();

    droneRef.current = {
      stop: () => {
        gain.gain.linearRampToValueAtTime(0, audio.currentTime + 0.6);
        setTimeout(() => {
          osc.stop();
          osc2.stop();
          gain.disconnect();
        }, 800);
      },
    };

    return () => {
      droneRef.current?.stop();
      droneRef.current = null;
    };
  }, [enabled, ctx]);

  const pageTurn = useCallback(() => {
    if (!enabled) return;
    const audio = ctx();
    if (!audio) return;
    const length = Math.floor(audio.sampleRate * 0.42);
    const buffer = audio.createBuffer(1, length, audio.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      const t = i / length;
      channel[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.4) * Math.min(1, t * 14);
    }
    const src = audio.createBufferSource();
    src.buffer = buffer;
    const filter = audio.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1600;
    filter.Q.value = 0.7;
    const gain = audio.createGain();
    gain.gain.value = 0.28;
    src.connect(filter).connect(gain).connect(audio.destination);
    src.start();
  }, [enabled, ctx]);

  return { pageTurn };
}
