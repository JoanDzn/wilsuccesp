'use client';

import React, { useEffect, useRef } from 'react';

interface CodeArtCanvasProps {
  artType: 'waveform' | '3d-mesh' | 'cyber-ring' | 'aurora';
  className?: string;
}

export const CodeArtCanvas: React.FC<CodeArtCanvasProps> = ({ artType, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 400);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 220);
    let time = 0;

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    const drawWaveform = () => {
      ctx.clearRect(0, 0, width, height);
      const lines = 4;
      for (let i = 0; i < lines; i++) {
        ctx.beginPath();
        const amplitude = 25 + i * 8;
        const frequency = 0.012 + i * 0.002;
        const speed = 0.04 + i * 0.01;
        for (let x = 0; x < width; x += 3) {
          const y =
            height / 2 +
            Math.sin(x * frequency + time * speed) * amplitude * Math.sin((x / width) * Math.PI) +
            Math.cos(x * 0.02 - time * 0.03) * 10;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          i === 0
            ? 'rgba(226, 168, 104, 0.7)' // Gold accent
            : `rgba(45, 114, 109, ${0.8 - i * 0.15})`; // Teal accent
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    };

    const draw3dMesh = () => {
      ctx.clearRect(0, 0, width, height);
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) * 0.28;
      const points = 18;

      for (let i = 0; i < points; i++) {
        const angle1 = (i / points) * Math.PI * 2 + time * 0.02;
        const x1 = centerX + Math.cos(angle1) * radius;
        const y1 = centerY + Math.sin(angle1) * radius * 0.5;

        for (let j = i + 1; j < points; j++) {
          const angle2 = (j / points) * Math.PI * 2 + time * 0.02;
          const x2 = centerX + Math.cos(angle2) * radius;
          const y2 = centerY + Math.sin(angle2) * radius * 0.5;

          const dist = Math.hypot(x1 - x2, y1 - y2);
          if (dist < radius * 1.4) {
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.strokeStyle = `rgba(73, 181, 174, ${0.25 * (1 - dist / (radius * 1.4))})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(x1, y1, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? '#e2a868' : '#2D726D';
        ctx.fill();
      }
    };

    const drawCyberRing = () => {
      ctx.clearRect(0, 0, width, height);
      const centerX = width / 2;
      const centerY = height / 2;
      const baseRadius = Math.min(width, height) * 0.25;

      for (let ring = 1; ring <= 3; ring++) {
        ctx.beginPath();
        const r = baseRadius + ring * 12 + Math.sin(time * 0.05 + ring) * 5;
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
        ctx.strokeStyle =
          ring === 2 ? 'rgba(226, 168, 104, 0.5)' : 'rgba(45, 114, 109, 0.4)';
        ctx.lineWidth = ring === 2 ? 2 : 1;
        ctx.setLineDash(ring === 1 ? [10, 15] : []);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Orbital glowing point
      const orbitAngle = time * 0.04;
      const ox = centerX + Math.cos(orbitAngle) * (baseRadius + 24);
      const oy = centerY + Math.sin(orbitAngle) * (baseRadius + 24);
      ctx.beginPath();
      ctx.arc(ox, oy, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#e2a868';
      ctx.shadowColor = '#e2a868';
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    const drawAurora = () => {
      ctx.clearRect(0, 0, width, height);
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, 'rgba(45, 114, 109, 0.15)');
      gradient.addColorStop(0.5, 'rgba(226, 168, 104, 0.12)');
      gradient.addColorStop(1, 'rgba(18, 18, 18, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Partículas flotantes
      for (let i = 0; i < 15; i++) {
        const px = ((i * 45 + time * 12) % width);
        const py = (height / 2 + Math.sin(i + time * 0.03) * 40);
        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(73, 181, 174, 0.6)' : 'rgba(226, 168, 104, 0.6)';
        ctx.fill();
      }
    };

    const render = () => {
      time += 1;
      if (artType === 'waveform') drawWaveform();
      else if (artType === '3d-mesh') draw3dMesh();
      else if (artType === 'cyber-ring') drawCyberRing();
      else drawAurora();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [artType]);

  return (
    <div
      className={`relative w-full h-44 sm:h-52 lg:h-60 rounded-2xl overflow-hidden bg-gradient-to-b from-[#16171c] to-[#121317] border border-white/10 ${className}`}
      role="img"
      aria-label={`Visualización abstracta de arte de código para ${artType}`}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        style={{ width: '100%', height: '100%' }}
      />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#15161a] via-transparent to-transparent opacity-60" />
    </div>
  );
};
