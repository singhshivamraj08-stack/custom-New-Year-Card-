import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  rotation: number;
  vRot: number;
  kind: 'dust' | 'spark' | 'petal';
}

interface CelebrationCanvasProps {
  burstTrigger: number;
}

const COLORS = ['#E5C178', '#D4A853', '#FBF6EE', '#C87D7B', '#F0C9B8'];

export function CelebrationCanvas({ burstTrigger }: CelebrationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Seed soft ambient golden stardust
    const dustCount = reducedMotionRef.current ? 14 : 38;
    const seedDust: Particle[] = [];
    for (let i = 0; i < dustCount; i++) {
      seedDust.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -0.08 - Math.random() * 0.18,
        size: 0.9 + Math.random() * 1.9,
        color: i % 3 === 0 ? '#FBF6EE' : '#E5C178',
        alpha: 0.18 + Math.random() * 0.42,
        life: 0,
        maxLife: Infinity,
        rotation: 0,
        vRot: 0,
        kind: 'dust',
      });
    }
    particlesRef.current = seedDust;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      const next: Particle[] = [];

      for (const p of particlesRef.current) {
        if (p.kind === 'dust') {
          if (!reducedMotionRef.current) {
            p.x += p.vx;
            p.y += p.vy;
            if (p.y < -8) {
              p.y = height + 8;
              p.x = Math.random() * width;
            }
            if (p.x < -8) p.x = width + 8;
            if (p.x > width + 8) p.x = -8;
          }
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          next.push(p);
        } else {
          p.life += 1;
          if (p.life >= p.maxLife) continue;
          const progress = p.life / p.maxLife;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.kind === 'spark' ? 0.085 : 0.045;
          p.vx *= p.kind === 'spark' ? 0.985 : 0.992;
          p.rotation += p.vRot;

          const fade = Math.max(0, 1 - progress * progress);
          ctx.save();
          ctx.globalAlpha = p.alpha * fade;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.kind === 'spark') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Soft silk confetti petal
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 1.4, p.size * 0.65, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          next.push(p);
        }
      }

      particlesRef.current = next;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Spawn celebratory warm fireworks + rose-gold confetti on card open / replay
  useEffect(() => {
    if (burstTrigger === 0 || reducedMotionRef.current) return;
    const width = window.innerWidth;
    const height = window.innerHeight;

    const origins = [
      { x: width * 0.5, y: height * 0.42 },
      { x: width * 0.28, y: height * 0.34 },
      { x: width * 0.72, y: height * 0.34 },
    ];

    const additions: Particle[] = [];

    origins.forEach((origin, oIdx) => {
      const sparkCount = oIdx === 0 ? 44 : 26;
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.22;
        const speed = 1.8 + Math.random() * 4.4;
        additions.push({
          x: origin.x,
          y: origin.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          size: 1.4 + Math.random() * 2.2,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          alpha: 0.95,
          life: 0,
          maxLife: 65 + Math.floor(Math.random() * 40),
          rotation: 0,
          vRot: 0,
          kind: 'spark',
        });
      }
    });

    // Floating warm confetti petals
    for (let i = 0; i < 42; i++) {
      additions.push({
        x: width * 0.2 + Math.random() * width * 0.6,
        y: height * 0.12 + Math.random() * height * 0.25,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -1.6 - Math.random() * 2.4,
        size: 3.4 + Math.random() * 3.2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: 0.88,
        life: 0,
        maxLife: 120 + Math.floor(Math.random() * 55),
        rotation: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.14,
        kind: 'petal',
      });
    }

    particlesRef.current = [...particlesRef.current, ...additions];
  }, [burstTrigger]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 no-print"
    />
  );
}
