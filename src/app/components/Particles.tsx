import { useEffect, useRef } from 'react';

type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; hue: string; rot: number; vr: number };

export function Particles({ density = 60 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    let raf = 0;
    let particles: P[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const colors = ['#d4af7a', '#fff3d6', '#b88a4a', '#efe7d8', '#7a6b9c'];

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.scale(dpr, dpr);
    };

    const spawn = (initial = false): P => ({
      x: Math.random() * window.innerWidth,
      y: initial ? Math.random() * window.innerHeight : window.innerHeight + 10,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -0.2 - Math.random() * 0.5,
      r: 1 + Math.random() * 2.5,
      a: 0.3 + Math.random() * 0.6,
      hue: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.02,
    });

    const init = () => {
      particles = Array.from({ length: density }, () => spawn(true));
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.x += p.vx + Math.sin(p.rot) * 0.2;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y < -20) particles[i] = spawn();
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.hue;
        ctx.shadowColor = p.hue;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      raf = requestAnimationFrame(tick);
    };

    resize();
    init();
    tick();
    window.addEventListener('resize', () => { resize(); init(); });
    return () => cancelAnimationFrame(raf);
  }, [density]);

  return <canvas ref={ref} className="fixed inset-0 pointer-events-none z-[1]" />;
}
