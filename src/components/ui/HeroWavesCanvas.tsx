'use client';

import React, { useEffect, useRef } from 'react';

export const HeroWavesCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let time = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const waves = [
      {
        yOffset: 0.55,
        amplitude: 65,
        frequency: 0.003,
        speed: 0.015,
        color1: 'rgba(73, 181, 174, 0.22)', // Teal claro
        color2: 'rgba(45, 114, 109, 0.05)',
      },
      {
        yOffset: 0.6,
        amplitude: 85,
        frequency: 0.0022,
        speed: 0.02,
        color1: 'rgba(226, 168, 104, 0.18)', // Oro sutil
        color2: 'rgba(179, 115, 43, 0.03)',
      },
      {
        yOffset: 0.65,
        amplitude: 55,
        frequency: 0.004,
        speed: 0.025,
        color1: 'rgba(117, 212, 206, 0.16)', // Cyan suave
        color2: 'rgba(73, 181, 174, 0.02)',
      },
      {
        yOffset: 0.7,
        amplitude: 95,
        frequency: 0.0018,
        speed: 0.012,
        color1: 'rgba(45, 114, 109, 0.20)', // Jade
        color2: 'transparent',
      },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      time += 1;

      waves.forEach((wave, idx) => {
        ctx.beginPath();
        const baseHeight = height * wave.yOffset;
        ctx.moveTo(0, height);
        ctx.lineTo(0, baseHeight);

        for (let x = 0; x <= width; x += 6) {
          const sine1 = Math.sin(x * wave.frequency + time * wave.speed + idx);
          const sine2 = Math.cos(x * (wave.frequency * 0.5) + time * (wave.speed * 0.7));
          const y = baseHeight + sine1 * wave.amplitude + sine2 * (wave.amplitude * 0.4);
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();

        // Gradiente vertical para dar sensación de agua/ola fluida y sedosa
        const gradient = ctx.createLinearGradient(0, baseHeight - 100, 0, height);
        gradient.addColorStop(0, wave.color1);
        gradient.addColorStop(1, wave.color2);

        ctx.fillStyle = gradient;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-80 transition-opacity duration-1000"
      aria-hidden="true"
    />
  );
};
