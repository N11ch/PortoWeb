import { useEffect, useRef } from 'react';

/**
 * Subtle floating sea-spray & indigo mist particles drifting across the paper surface.
 */
export default function WashiAtmosphere({ isDarkMode }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = Math.min(34, Math.floor(width / 42));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.8,
      vx: (Math.random() - 0.35) * 0.28,
      vy: -(Math.random() * 0.22 + 0.08),
      alpha: Math.random() * 0.4 + 0.14,
      isAccent: Math.random() > 0.78,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x > width + 10) p.x = -10;
        if (p.x < -10) p.x = width + 10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        if (p.isAccent) {
          ctx.fillStyle = isDarkMode
            ? `rgba(230, 82, 69, ${p.alpha * 0.85})`
            : `rgba(209, 59, 46, ${p.alpha * 0.65})`;
        } else {
          ctx.fillStyle = isDarkMode
            ? `rgba(159, 199, 232, ${p.alpha * 0.85})`
            : `rgba(28, 78, 122, ${p.alpha * 0.45})`;
        }
        ctx.fill();
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDarkMode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1] opacity-80"
      aria-hidden="true"
    />
  );
}
