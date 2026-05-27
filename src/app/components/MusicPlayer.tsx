import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// "Happy Birthday" melody — [semitone offset from C4, beats]
const MELODY: [number, number][] = [
  [0, 0.75], [0, 0.25], [2, 1], [0, 1], [5, 1], [4, 2],
  [0, 0.75], [0, 0.25], [2, 1], [0, 1], [7, 1], [5, 2],
  [0, 0.75], [0, 0.25], [12, 1], [9, 1], [5, 1], [4, 1], [2, 2],
  [10, 0.75], [10, 0.25], [9, 1], [5, 1], [7, 1], [5, 2],
];
const BPM = 92;
const BEAT = 60 / BPM;
const PHRASE_LEN = 25;
const A4 = 440;
const freq = (semi: number) => A4 * Math.pow(2, (semi - 9) / 12);

export function MusicPlayer() {
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [showVol, setShowVol] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);
  const volumeRef = useRef(volume);
  volumeRef.current = volume;

  const ensureCtx = () => {
    if (!ctxRef.current) {
      const Ctx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new Ctx();
      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      ctxRef.current = ctx;
      masterRef.current = master;
    }
    return { ctx: ctxRef.current!, master: masterRef.current! };
  };

  // Single instrument: warm sine lead with gentle envelope.
  const playNote = (ctx: AudioContext, dest: AudioNode, f: number, t: number, dur: number) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = f;
    const lvl = 0.28;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(lvl, t + 0.05);
    g.gain.exponentialRampToValueAtTime(lvl * 0.55, t + dur * 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest);
    o.start(t);
    o.stop(t + dur + 0.05);
  };

  const scheduleLoop = (ctx: AudioContext, dest: AudioNode) => {
    let t = ctx.currentTime + 0.1;
    MELODY.forEach(([semi, beats]) => {
      const dur = beats * BEAT * 0.92;
      playNote(ctx, dest, freq(semi), t, dur);
      t += beats * BEAT;
    });
    const total = PHRASE_LEN * BEAT;
    timerRef.current = window.setTimeout(() => {
      if (ctxRef.current && ctxRef.current.state === 'running') scheduleLoop(ctx, dest);
    }, (total - 0.2) * 1000);
  };

  const start = async () => {
    const { ctx, master } = ensureCtx();
    try { if (ctx.state === 'suspended') await ctx.resume(); } catch {}
    if (ctx.state !== 'running') {
      setNeedsGesture(true);
      return;
    }
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(volumeRef.current, ctx.currentTime + 1.5);
    if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; }
    scheduleLoop(ctx, master);
    setPlaying(true);
    setNeedsGesture(false);
  };

  const stop = () => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
    if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; }
    setTimeout(() => ctx.suspend().catch(() => {}), 500);
    setPlaying(false);
  };

  // Try to start immediately on load; fall back to first-gesture if blocked.
  useEffect(() => {
    start();
    const onFirst = () => { if (!playing) start(); };
    window.addEventListener('pointerdown', onFirst, { once: true });
    window.addEventListener('keydown', onFirst, { once: true });
    window.addEventListener('scroll', onFirst, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', onFirst);
      window.removeEventListener('keydown', onFirst);
      window.removeEventListener('scroll', onFirst);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (ctxRef.current && masterRef.current && playing) {
      const ctx = ctxRef.current;
      masterRef.current.gain.cancelScheduledValues(ctx.currentTime);
      masterRef.current.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.2);
    }
  }, [volume, playing]);

  const toggle = () => (playing ? stop() : start());

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex flex-col items-end gap-2"
    >
      <AnimatePresence>
        {needsGesture && !playing && (
          <motion.button
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            onClick={() => start()}
            className="glass rounded-full px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-[#d4af7a]"
          >
            tap anywhere to hear ♪
          </motion.button>
        )}
      </AnimatePresence>
      <div className="glass rounded-full px-4 py-3 flex items-center gap-3 pulse-glow">
        <button
          onClick={toggle}
          aria-label={playing ? 'Pause' : 'Play'}
          className="w-9 h-9 rounded-full bg-[#d4af7a] text-[#07080c] flex items-center justify-center hover:bg-[#fff3d6] transition"
        >
          {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
        </button>
        <div className="hidden sm:flex flex-col leading-tight">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#9a9281]">now playing</span>
          <span className="text-[12px] text-[#efe7d8]" style={{ fontFamily: 'var(--font-serif)' }}>
            생일 축하합니다 · for Caesar
          </span>
        </div>
        <Music size={14} className="sm:hidden text-[#d4af7a]" />
        <button
          onMouseEnter={() => setShowVol(true)}
          onMouseLeave={() => setShowVol(false)}
          onClick={() => setShowVol((s) => !s)}
          className="relative w-8 h-8 rounded-full flex items-center justify-center text-[#d4af7a] hover:bg-white/5"
          aria-label="Volume"
        >
          <Volume2 size={14} />
          <AnimatePresence>
            {showVol && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 4 }}
                className="absolute bottom-full mb-2 right-0 glass rounded-full px-3 py-2"
              >
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-24 accent-[#d4af7a]"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.div>
  );
}
