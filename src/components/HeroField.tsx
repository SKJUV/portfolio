"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

/**
 * Interactive Architectural Matrix Field (Hero Background)
 * Draws crisp orthogonal vector cells & cipher crosshairs that respond smoothly to cursor proximity.
 */
export default function HeroField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const themeRef = useRef(resolvedTheme);

  useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = 0;
    let h = 0;
    let size = 56;
    let cols = 0;
    let rows = 0;
    let rafId = 0;
    let running = false;
    let visible = true;

    interface Cell {
      x: number;
      y: number;
      kind: number;
      heat: number;
      seed: number;
    }

    let cells: Cell[] = [];
    let pointerX = -9999;
    let pointerY = -9999;
    let sweep: {
      t0: number;
      dur: number;
      x0: number;
      y0: number;
      x1: number;
      y1: number;
    } | null = null;

    const pseudoRnd = (i: number) => {
      const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
      return v - Math.floor(v);
    };

    const draw = (t: number) => {
      const isDark = themeRef.current !== "light";
      const gridColor = isDark
        ? "rgba(242, 239, 233, 0.038)"
        : "rgba(20, 21, 24, 0.045)";
      const oxideColor = isDark ? "#FF6338" : "#D94826";
      const indigoColor = isDark ? "#7B96FF" : "#2541B2";
      const inkColor = isDark ? "#F2EFE9" : "#141518";

      ctx.clearRect(0, 0, w, h);

      const radius = size * 3.2;
      ctx.lineWidth = 1;

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        const cx = c.x * size + size / 2;
        const cy = c.y * size + size / 2;

        const dist = Math.hypot(cx - pointerX, cy - pointerY);
        const target = dist < radius ? Math.pow(1 - dist / radius, 1.5) : 0;
        c.heat += (target - c.heat) * 0.14;

        // Subtle base blueprint cell border
        ctx.strokeStyle = gridColor;
        ctx.strokeRect(c.x * size + 0.5, c.y * size + 0.5, size, size);

        const ambient =
          c.seed < 0.08 ? 0.5 + 0.5 * Math.sin(t * 0.0009 + c.seed * 50) : 0;

        if (c.heat > 0.02) {
          const alpha = Math.min(0.85, c.heat * 0.9);
          const color = c.kind % 2 === 0 ? oxideColor : indigoColor;
          const arm = (size * 0.28) * (0.4 + 0.6 * c.heat);

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = color;
          ctx.fillStyle = color;
          ctx.lineWidth = 1.4;

          if (c.kind === 0) {
            // Precision Crosshair
            ctx.beginPath();
            ctx.moveTo(cx - arm, cy);
            ctx.lineTo(cx + arm, cy);
            ctx.moveTo(cx, cy - arm);
            ctx.lineTo(cx, cy + arm);
            ctx.stroke();
          } else if (c.kind === 1) {
            // Chamfered Corner Bracket
            ctx.beginPath();
            ctx.moveTo(cx - arm, cy + arm * 0.4);
            ctx.lineTo(cx - arm, cy - arm);
            ctx.lineTo(cx + arm * 0.4, cy - arm);
            ctx.stroke();
          } else if (c.kind === 2) {
            // Micro Node Square
            const s = arm * 0.75;
            ctx.fillRect(cx - s / 2, cy - s / 2, s, s);
          } else {
            // Ring Target
            ctx.beginPath();
            ctx.arc(cx, cy, arm * 0.65, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        } else if (ambient > 0.05) {
          ctx.save();
          ctx.globalAlpha = ambient * (c.seed < 0.02 ? 0.25 : 0.08);
          ctx.fillStyle = c.seed < 0.02 ? oxideColor : inkColor;
          ctx.fillRect(cx - 1.5, cy - 1.5, 3, 3);
          ctx.restore();
        }
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      size = w < 640 ? 44 : w < 1100 ? 54 : 62;
      cols = Math.ceil(w / size) + 1;
      rows = Math.ceil(h / size) + 1;
      cells = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          cells.push({
            x,
            y,
            kind: Math.floor(pseudoRnd(i) * 4),
            heat: 0,
            seed: pseudoRnd(i + 19),
          });
        }
      }

      if (reduceMotion) {
        cells.forEach((c) => {
          c.heat = c.seed < 0.07 ? 0.65 : 0;
        });
      }
      draw(performance.now());
    };

    const loop = (t: number) => {
      if (!running) return;
      if (sweep) {
        const p = Math.min(1, (t - sweep.t0) / sweep.dur);
        const ease = 1 - Math.pow(1 - p, 3);
        pointerX = sweep.x0 + (sweep.x1 - sweep.x0) * ease;
        pointerY =
          sweep.y0 +
          (sweep.y1 - sweep.y0) * ease +
          Math.sin(p * Math.PI * 2) * h * 0.08;
        if (p >= 1) {
          sweep = null;
          pointerX = -9999;
          pointerY = -9999;
        }
      }
      draw(t);
      rafId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduceMotion || !visible) return;
      running = true;
      rafId = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
    };

    resize();

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    };
    window.addEventListener("resize", onResize);

    const host = canvas.parentElement;
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      sweep = null;
    };
    const onLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    host?.addEventListener("pointermove", onMove, { passive: true });
    host?.addEventListener("pointerleave", onLeave);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    if (host) observer.observe(host);

    if (!reduceMotion) {
      sweep = {
        t0: performance.now() + 200,
        dur: 2400,
        x0: -60,
        y0: h * 0.72,
        x1: w + 60,
        y1: h * 0.22,
      };
      start();
    }

    return () => {
      stop();
      clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      host?.removeEventListener("pointermove", onMove);
      host?.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
