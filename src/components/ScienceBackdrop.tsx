import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  accent: boolean;
}

export function ScienceBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animId = 0;
    let angle = 0;

    const mouse = { x: -9999, y: -9999 };
    let particles: Particle[] = [];

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 24 : 46;
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: i % 6 === 0 ? 2.1 : 1.3,
        accent: i % 5 === 0
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle large cosmic orbital arcs behind the hero
      const cx = width * 0.68;
      const cy = height * 0.48;
      const radii = [160, 270, 390];
      radii.forEach((rad, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.strokeStyle =
          idx === 1 ? 'rgba(0, 217, 146, 0.06)' : 'rgba(255, 255, 255, 0.035)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Tiny orbiting satellite dot
        const a = angle * (idx % 2 === 0 ? 1 : -0.7) + idx * 2.1;
        const ox = cx + Math.cos(a) * rad;
        const oy = cy + Math.sin(a) * rad;
        ctx.beginPath();
        ctx.arc(ox, oy, idx === 1 ? 2.4 : 1.6, 0, Math.PI * 2);
        ctx.fillStyle =
          idx === 1 ? 'rgba(0, 217, 146, 0.45)' : 'rgba(228, 228, 231, 0.25)';
        ctx.fill();
      });

      // 2. Drifting molecular / constellation network
      const maxDist = width < 768 ? 95 : 135;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Subtle mouse repulsion/drift
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist > 0 && mdist < 110) {
            p.x += (mdx / mdist) * 0.35;
            p.y += (mdy / mdist) * 0.35;
          }
        }

        // Draw connecting bonds
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              p.accent || q.accent
                ? `rgba(0, 217, 146, ${alpha.toFixed(3)})`
                : `rgba(228, 228, 231, ${(alpha * 0.65).toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Draw node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.accent
          ? 'rgba(0, 217, 146, 0.48)'
          : 'rgba(228, 228, 231, 0.26)';
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        angle += 0.0022;
        animId = window.requestAnimationFrame(draw);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    setup();
    draw();

    window.addEventListener('resize', setup);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', setup);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="science-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} className="science-backdrop-canvas" />
      <div className="science-backdrop-vignette" />
    </div>
  );
}
