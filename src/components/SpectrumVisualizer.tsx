import { useEffect, useRef } from 'react';
import { audioEngine } from '../audio/synthEngine';

interface SpectrumVisualizerProps {
  isPlaying: boolean;
  accentFrom: string;
  accentTo: string;
  height?: number;
}

export function SpectrumVisualizer({
  isPlaying,
  accentFrom,
  accentTo,
  height = 96,
}: SpectrumVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const barCount = 48;
    const smoothed = new Float32Array(barCount);
    const freqData = new Uint8Array(64);
    let phase = 0;

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(200, Math.floor(rect.width));
      const targetH = height;

      if (canvas.width !== width * dpr || canvas.height !== targetH * dpr) {
        canvas.width = width * dpr;
        canvas.height = targetH * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, targetH);

      const analyser = audioEngine.getAnalyser();
      if (isPlaying && analyser) {
        analyser.getByteFrequencyData(freqData);
      }

      phase += isPlaying ? 0.08 : 0.022;
      const gap = 3;
      const barWidth = Math.max(2, (width - gap * (barCount - 1)) / barCount);

      const grad = ctx.createLinearGradient(0, targetH, 0, 4);
      grad.addColorStop(0, accentFrom);
      grad.addColorStop(0.6, accentTo);
      grad.addColorStop(1, '#FFFFFF');

      for (let i = 0; i < barCount; i++) {
        let targetVal = 0.08;
        if (isPlaying && analyser) {
          const binIdx = Math.min(freqData.length - 1, Math.floor((i / barCount) * 42));
          targetVal = Math.max(0.08, freqData[binIdx] / 255);
        } else {
          // Subtle ambient studio breath when idle
          targetVal = 0.09 + 0.08 * Math.sin(phase + i * 0.28) * Math.cos(phase * 0.5 + i * 0.12);
        }

        smoothed[i] = smoothed[i] * 0.72 + targetVal * 0.28;
        const barH = Math.max(4, smoothed[i] * (targetH - 12));
        const x = i * (barWidth + gap);
        const y = targetH - barH;

        ctx.fillStyle = grad;
        ctx.globalAlpha = isPlaying ? 0.95 : 0.4;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barH, [3, 3, 1, 1]);
        ctx.fill();

        // Peak cap dot
        if (isPlaying && smoothed[i] > 0.2) {
          ctx.fillStyle = '#FFFFFF';
          ctx.globalAlpha = 0.85;
          ctx.fillRect(x, Math.max(2, y - 4), barWidth, 2);
        }
      }

      ctx.restore();
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, accentFrom, accentTo, height]);

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#050508]/90 px-3 pt-3 pb-2">
      <canvas ref={canvasRef} style={{ height: `${height}px` }} className="block w-full" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </div>
  );
}
