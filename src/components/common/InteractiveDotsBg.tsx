import React, { useEffect, useRef } from 'react';

interface Dot {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  radius: number;
}

export const InteractiveDotsBg: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId: number;
    let dots: Dot[] = [];
    const pointer = { x: -9999, y: -9999 };
    const spacing = 30;
    const repulsionRadius = 110;
    let time = 0;

    const initDots = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          const isAmber = ((Math.round(x / spacing) + Math.round(y / spacing)) % 5) === 0;
          dots.push({
            baseX: x,
            baseY: y,
            x,
            y,
            vx: 0,
            vy: 0,
            color: isAmber ? 'rgba(245, 158, 11, 0.35)' : 'rgba(2, 132, 199, 0.28)',
            radius: isAmber ? 2 : 1.6,
          });
        }
      }
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
    };

    const handleMouseMove = (e: MouseEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const render = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);
      time += 0.02;

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];

        if (!prefersReducedMotion) {
          // Gentle ambient wave so mobile & desktop always feel alive
          const waveX = Math.sin(time + dot.baseY * 0.02) * 1.5;
          const waveY = Math.cos(time + dot.baseX * 0.02) * 1.5;
          const targetX = dot.baseX + waveX;
          const targetY = dot.baseY + waveY;

          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < repulsionRadius && dist > 0) {
            const force = (repulsionRadius - dist) / repulsionRadius;
            const angle = Math.atan2(dy, dx);
            dot.vx += Math.cos(angle) * force * 3.2;
            dot.vy += Math.sin(angle) * force * 3.2;
          }

          // Spring back to wave-animated base position
          dot.vx += (targetX - dot.x) * 0.08;
          dot.vy += (targetY - dot.y) * 0.08;

          // Damping
          dot.vx *= 0.82;
          dot.vy *= 0.82;

          dot.x += dot.vx;
          dot.y += dot.vy;
        }

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        ctx.fillStyle = dot.color;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    initDots();
    render();

    const parent = canvas.parentElement;
    window.addEventListener('resize', initDots);
    parent?.addEventListener('mousemove', handleMouseMove);
    parent?.addEventListener('mouseleave', handlePointerLeave);
    parent?.addEventListener('touchstart', handleTouchMove, { passive: true });
    parent?.addEventListener('touchmove', handleTouchMove, { passive: true });
    parent?.addEventListener('touchend', handlePointerLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', initDots);
      parent?.removeEventListener('mousemove', handleMouseMove);
      parent?.removeEventListener('mouseleave', handlePointerLeave);
      parent?.removeEventListener('touchstart', handleTouchMove);
      parent?.removeEventListener('touchmove', handleTouchMove);
      parent?.removeEventListener('touchend', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};
