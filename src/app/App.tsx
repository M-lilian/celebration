import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Particles } from './components/Particles';
import { Starfield } from './components/Starfield';
import { Cake } from './components/Cake';
import { Balloons } from './components/Balloons';
import { MusicPlayer } from './components/MusicPlayer';

const serif = { fontFamily: 'var(--font-serif)' };
const sans = { fontFamily: 'var(--font-sans)' };
const kr = { fontFamily: 'var(--font-kr)' };

const memories = [
  {
    chapter: '01',
    kr: '웃음',
    title: 'The laughing days',
    text: 'All those random afternoons we couldn’t stop laughing at nothing. I still don’t remember what was funny — only that my stomach always hurt afterward.',
    img: 'https://images.unsplash.com/photo-1720731375441-80fa2aa8e87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    chapter: '02',
    kr: '곁',
    title: 'The quiet support',
    text: 'You never made a big deal out of being there. You just were — in the small moments, the ordinary ones, the ones nobody else noticed.',
    img: 'https://images.unsplash.com/photo-1497010184051-25b08385ab1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    chapter: '03',
    kr: '여정',
    title: 'The little adventures',
    text: 'The walks, the detours, the random plans that turned into stories. Half the time we didn’t know where we were going — that was always the best part.',
    img: 'https://images.unsplash.com/photo-1515445702422-3a80ccfdb236?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    chapter: '04',
    kr: '존경',
    title: 'The quiet courage',
    text: 'Watching you handle the hard years taught me more than any book ever did. You made strength look like kindness.',
    img: 'https://images.unsplash.com/photo-1617541016107-b62971c6e27f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
];

function Reveal({ children, delay = 0, y = 28 }: { children: React.ReactNode; delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [lit, setLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const vh = (typeof window !== 'undefined' && window.innerHeight) || 800;
  const progress = Math.min(1, Math.max(0, scrollY / vh)) || 0;
  const heroY = progress * 140;
  const heroOpacity = 1 - progress * 0.85;
  const moonY = progress * -60;

  const colors = ['#d4af7a', '#fff3d6', '#7a6b9c', '#efe7d8', '#b88a4a'];

  const burstAt = (x: number, y: number) => {
    confetti({ particleCount: 90, spread: 80, origin: { x, y }, colors, scalar: 0.95 });
    setTimeout(() => confetti({ particleCount: 60, angle: 60, spread: 60, origin: { x: x - 0.2, y }, colors }), 180);
    setTimeout(() => confetti({ particleCount: 60, angle: 120, spread: 60, origin: { x: x + 0.2, y }, colors }), 360);
  };

  const handleCake = () => {
    setLit(false);
    setWishMade(true);
    burstAt(0.5, 0.55);
    setTimeout(() => setLit(true), 2200);
  };

  const finaleFiredRef = useRef(false);
  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY / total > 0.92 && !finaleFiredRef.current) {
        finaleFiredRef.current = true;
        burstAt(0.5, 0.7);
        setTimeout(() => burstAt(0.2, 0.6), 400);
        setTimeout(() => burstAt(0.8, 0.6), 800);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#07080c] text-[#efe7d8] overflow-x-hidden relative" style={sans}>
      {/* Global ambience */}
      <Particles density={70} />
      <MusicPlayer />

      {/* Vertical Hangul decorative rail */}
      <div className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-6 text-[#d4af7a]/70">
        <span className="h-16 w-px bg-[#d4af7a]/30" />
        <span style={kr} className="vertical-text text-xs tracking-widest">생일 축하해 오빠</span>
        <span className="h-16 w-px bg-[#d4af7a]/30" />
      </div>
      <div className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-6 text-[#d4af7a]/70">
        <span className="h-16 w-px bg-[#d4af7a]/30" />
        <span style={sans} className="vertical-text text-[10px] uppercase tracking-[0.4em]">For Caesar · 2026</span>
        <span className="h-16 w-px bg-[#d4af7a]/30" />
      </div>

      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-[#07080c]/40 border-b border-[#d4af7a]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          <span style={serif} className="italic text-[#d4af7a] text-sm sm:text-base">C.</span>
          <nav className="flex gap-5 sm:gap-8 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#9a9281]">
            <a href="#letter" className="hover:text-[#d4af7a] transition">letter</a>
            <a href="#memories" className="hover:text-[#d4af7a] transition">memories</a>
            <a href="#wish" className="hover:text-[#d4af7a] transition">wish</a>
          </nav>
        </div>
      </header>

      {/* ============== HERO ============== */}
      <section ref={heroRef} style={{ position: 'relative' }} className="min-h-[100svh] flex items-center justify-center overflow-hidden">
        {/* Stars layered behind */}
        <Starfield />
        {/* Moon glow */}
        <motion.div
          style={{ y: moonY, willChange: 'transform' }}
          className="absolute top-[14%] right-[8%] sm:right-[12%] w-48 h-48 sm:w-72 sm:h-72 rounded-full pulse-glow"
        >
          <div className="w-full h-full rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff8e1_0%,#d4af7a_45%,#3a2a1a_100%)] opacity-90" />
        </motion.div>
        {/* Bottom mist */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#07080c] via-[#07080c]/70 to-transparent z-[2]" />
        {/* Soft vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(7,8,12,0.85)_100%)] z-[2]" />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity, willChange: 'transform, opacity' }}
          className="relative z-10 text-center px-5 sm:px-8 max-w-5xl mx-auto"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            style={kr}
            className="text-[#d4af7a]/90 text-sm sm:text-base tracking-[0.4em] mb-6"
          >
            생일 축하해, 오빠
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30, letterSpacing: '0.2em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '-0.02em' }}
            transition={{ delay: 0.5, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            style={serif}
            className="text-[clamp(3rem,11vw,9.5rem)] leading-[0.95] tracking-tight"
          >
            Happy Birthday
            <br />
            <span className="shimmer italic">Caesar</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 1 }}
            style={serif}
            className="mt-8 text-lg sm:text-xl md:text-2xl text-[#efe7d8]/80 italic max-w-2xl mx-auto leading-relaxed"
          >
            From your little one — who still copies your playlists, steals your hoodies, and counts every year with you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 1 }}
            className="mt-14 sm:mt-16 flex justify-center"
          >
            <Cake onClick={handleCake} lit={lit} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 1 }}
            className="mt-12 flex flex-col items-center gap-2 text-[#9a9281]"
          >
            <span style={sans} className="text-[10px] uppercase tracking-[0.4em]">scroll gently</span>
            <span className="h-10 w-px bg-gradient-to-b from-[#d4af7a] to-transparent" />
          </motion.div>
        </motion.div>
      </section>

      {/* ============== EMOTIONAL LETTER ============== */}
      <section id="letter" className="relative px-5 sm:px-8 py-28 sm:py-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(122,107,156,0.12)_0%,transparent_60%)] pointer-events-none" />
        <div className="max-w-3xl mx-auto relative">
          <Reveal>
            <p style={kr} className="text-[#d4af7a] text-sm tracking-[0.4em] mb-4 text-center">편지</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 style={serif} className="text-center text-4xl sm:text-5xl md:text-6xl italic mb-16 text-[#efe7d8] tracking-tight">
              A letter, at midnight
            </h2>
          </Reveal>

          <div className="glass rounded-3xl p-7 sm:p-12 md:p-16 relative">
            <div className="absolute -top-px left-12 right-12 h-px bg-gradient-to-r from-transparent via-[#d4af7a]/60 to-transparent" />

            <Reveal delay={0.1}>
              <p style={serif} className="text-xl sm:text-2xl md:text-[1.6rem] leading-[1.7] text-[#efe7d8]/95 mb-6">
                <span className="float-left mr-3 text-7xl sm:text-8xl leading-[0.8] italic text-[#d4af7a]" style={serif}>C</span>
                aesar — it’s late, and I’m writing this because words always come easier when the world is quiet.
                You probably won’t expect this from me. I’m not the sentimental one, remember?
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p style={serif} className="text-lg sm:text-xl leading-[1.85] text-[#efe7d8]/85 mb-6">
                But tonight I wanted to tell you something I never quite say out loud: thank you. For being patient
                with the version of me that didn’t know anything. For laughing with me when I was loud, and sitting
                with me when I wasn’t. For making every house we’ve lived in feel like home, just by being in it.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p style={serif} className="text-lg sm:text-xl leading-[1.85] text-[#efe7d8]/85 mb-6">
                You’ve always walked a few steps ahead, turning back to make sure I’m still there. I hope you know
                I see you — not just as my older brother, but as the person I quietly try to become.
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <p style={serif} className="text-lg sm:text-xl leading-[1.85] text-[#efe7d8]/85">
                I hope this year is gentle with you. I hope it gives you back even a fraction of what you’ve given
                everyone else. I hope you laugh until your face hurts. I hope you feel impossibly loved — because
                you are.
              </p>
            </Reveal>
            <Reveal delay={0.5}>
              <p style={serif} className="mt-10 italic text-[#d4af7a] text-lg sm:text-xl">
                — yours, always,
                <br />
                <span style={kr} className="text-base">너의 동생</span>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============== MEMORY TIMELINE ============== */}
      <section id="memories" className="relative px-5 sm:px-8 py-28 sm:py-40 bg-[#0a0c14]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,122,0.06)_0%,transparent_70%)]" />
        <div className="max-w-6xl mx-auto relative">
          <Reveal>
            <div className="flex flex-col items-center mb-20 gap-3">
              <span style={kr} className="text-[#d4af7a] text-sm tracking-[0.4em]">기억</span>
              <h2 style={serif} className="text-4xl sm:text-5xl md:text-6xl italic tracking-tight text-center">
                Moments I keep
              </h2>
              <span className="w-16 h-px bg-[#d4af7a]/50 mt-3" />
            </div>
          </Reveal>

          <div className="relative">
            {/* center line on desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#d4af7a]/30 to-transparent" />
            <div className="space-y-16 sm:space-y-24">
              {memories.map((m, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <Reveal key={m.chapter} delay={i * 0.08}>
                    <div className={`grid md:grid-cols-2 gap-8 md:gap-16 items-center ${isLeft ? '' : 'md:[&>*:first-child]:order-2'}`}>
                      <div className="relative group">
                        <div className="aspect-[4/5] sm:aspect-[5/6] rounded-2xl overflow-hidden glass">
                          <ImageWithFallback
                            src={m.img}
                            alt={m.title}
                            className="w-full h-full object-cover opacity-75 group-hover:opacity-95 group-hover:scale-105 transition-all duration-[1200ms]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#07080c] via-transparent to-transparent" />
                          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                            <span style={serif} className="italic text-[#d4af7a] text-2xl">{m.chapter}</span>
                            <span style={kr} className="text-[#efe7d8]/80 text-xl">{m.kr}</span>
                          </div>
                        </div>
                        <div className="absolute inset-0 -z-10 rounded-2xl blur-2xl bg-[#d4af7a]/0 group-hover:bg-[#d4af7a]/15 transition duration-700" />
                      </div>
                      <div className={`${isLeft ? 'md:pl-6' : 'md:pr-6'}`}>
                        <p style={sans} className="text-[11px] uppercase tracking-[0.4em] text-[#d4af7a] mb-4">
                          chapter {m.chapter}
                        </p>
                        <h3 style={serif} className="text-3xl sm:text-4xl md:text-5xl italic mb-5 tracking-tight">
                          {m.title}
                        </h3>
                        <p style={serif} className="text-lg sm:text-xl leading-relaxed text-[#efe7d8]/75 max-w-md">
                          {m.text}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============== INTERACTIVE CELEBRATION ============== */}
      <section id="wish" className="relative px-5 sm:px-8 py-28 sm:py-40 overflow-hidden">
        <Balloons />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,122,0.12)_0%,transparent_60%)]" />

        <div className="max-w-4xl mx-auto relative text-center">
          <Reveal>
            <p style={kr} className="text-[#d4af7a] text-sm tracking-[0.4em] mb-4">소원</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 style={serif} className="text-4xl sm:text-5xl md:text-6xl italic mb-6 tracking-tight">
              Make a wish, 오빠.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={serif} className="text-lg sm:text-xl text-[#efe7d8]/75 max-w-xl mx-auto mb-14 leading-relaxed">
              Tap the cake. Close your eyes. Whatever it is — I’m wishing for it too, from over here.
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="flex justify-center">
              <Cake onClick={handleCake} lit={lit} />
            </div>
          </Reveal>

          <Reveal delay={0.35}>
            <div className="mt-14 min-h-[3rem]">
              {wishMade && (
                <motion.p
                  key={Date.now()}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9 }}
                  style={serif}
                  className="text-2xl sm:text-3xl italic text-[#d4af7a]"
                >
                  may every wish find its way to you ✦
                </motion.p>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============== FINAL ============== */}
      <section className="relative px-5 sm:px-8 py-32 sm:py-48 overflow-hidden border-t border-[#d4af7a]/10">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(122,107,156,0.18)_0%,transparent_60%)]" />
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1507502707541-f369a3b18502?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt="moon"
            className="absolute inset-0 w-full h-full object-cover opacity-[0.12]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07080c] via-transparent to-[#07080c]" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <Reveal>
            <p style={kr} className="text-[#d4af7a] tracking-[0.5em] text-sm mb-8">언제나 나의 오빠</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={serif} className="text-2xl sm:text-3xl md:text-4xl italic leading-[1.5] text-[#efe7d8]/90 max-w-3xl mx-auto mb-16">
              No matter how much we grow,
              <br />
              <span className="text-[#d4af7a]">you’ll always be my big brother.</span>
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <h2 style={serif} className="text-[clamp(2.5rem,9vw,7rem)] leading-[0.95] tracking-tight">
              Happy Birthday
              <br />
              <span className="shimmer italic">Caesar</span>
            </h2>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-14 flex flex-col items-center gap-4">
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#d4af7a] to-transparent" />
              <p style={sans} className="text-[10px] uppercase tracking-[0.5em] text-[#9a9281]">
                made with love · 사랑을 담아
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
