"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

const CELL_SIZE = 22;

function inkHash(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function CursorGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999, active: false };
    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      const isDark = themeRef.current === "dark";
      ctx.fillStyle = isDark ? "#0F0F0F" : "#FFFFFF";
      ctx.fillRect(0, 0, width, height);

      const cols = Math.ceil(width / CELL_SIZE) + 1;
      const rows = Math.ceil(height / CELL_SIZE) + 1;

      if (!prefersReduced && pointer.active) {
        const hoverCol = Math.floor(pointer.x / CELL_SIZE);
        const hoverRow = Math.floor(pointer.y / CELL_SIZE);

        if (isDark) {
          // Red Hood: solid tactical cells brightening toward blood red near cursor
          for (let dy = -4; dy <= 4; dy++) {
            for (let dx = -4; dx <= 4; dx++) {
              const dist = Math.hypot(dx, dy);
              if (dist > 4.2) continue;
              const cx = (hoverCol + dx) * CELL_SIZE;
              const cy = (hoverRow + dy) * CELL_SIZE;
              if (dist < 1.2) {
                ctx.fillStyle = "#5B0D11";
              } else if (dist < 2.5) {
                ctx.fillStyle = "#330B0D";
              } else {
                ctx.fillStyle = "#1D0E0F";
              }
              ctx.fillRect(cx + 1, cy + 1, CELL_SIZE - 2, CELL_SIZE - 2);
            }
          }
        } else {
          // Rorschach: symmetric inkblot cells mirrored across vertical center axis
          const centerCol = Math.floor(width / 2 / CELL_SIZE);
          for (let dy = -4; dy <= 4; dy++) {
            for (let dx = -4; dx <= 4; dx++) {
              const dist = Math.hypot(dx, dy);
              if (dist > 4.1) continue;
              const c = hoverCol + dx;
              const r = hoverRow + dy;
              const mirrorC = centerCol * 2 - c;
              const density = inkHash(Math.abs(c - centerCol), r);
              if (dist > 2.2 && density < 0.42) continue;

              let fill = "#E6DCCE";
              if (dist < 1.35) {
                fill = "#C9B9A6";
              } else if (dist < 2.6 && density > 0.55) {
                fill = "#D9C9B5";
              }
              ctx.fillStyle = fill;
              ctx.fillRect(c * CELL_SIZE + 1, r * CELL_SIZE + 1, CELL_SIZE - 2, CELL_SIZE - 2);
              ctx.fillRect(mirrorC * CELL_SIZE + 1, r * CELL_SIZE + 1, CELL_SIZE - 2, CELL_SIZE - 2);
            }
          }
        }
      }

      // Draw crisp 22px micro-grid lines (solid colors only)
      ctx.strokeStyle = isDark ? "#181818" : "#F0EAE1";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i <= cols; i++) {
        const x = i * CELL_SIZE + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let j = 0; j <= rows; j++) {
        const y = j * CELL_SIZE + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      if (!prefersReduced && pointer.active) {
        if (isDark) {
          // Red Hood tactical crosshair + corner brackets + mono coordinates
          const px = Math.round(pointer.x);
          const py = Math.round(pointer.y);
          ctx.strokeStyle = "#960F14";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(px - 22, py + 0.5);
          ctx.lineTo(px - 7, py + 0.5);
          ctx.moveTo(px + 7, py + 0.5);
          ctx.lineTo(px + 22, py + 0.5);
          ctx.moveTo(px + 0.5, py - 22);
          ctx.lineTo(px + 0.5, py - 7);
          ctx.moveTo(px + 0.5, py + 7);
          ctx.lineTo(px + 0.5, py + 22);
          ctx.stroke();

          ctx.strokeStyle = "#C42329";
          ctx.lineWidth = 1.5;
          const b = 12;
          const l = 5;
          ctx.beginPath();
          ctx.moveTo(px - b, py - b + l);
          ctx.lineTo(px - b, py - b);
          ctx.lineTo(px - b + l, py - b);
          ctx.moveTo(px + b - l, py - b);
          ctx.lineTo(px + b, py - b);
          ctx.lineTo(px + b, py - b + l);
          ctx.moveTo(px - b, py + b - l);
          ctx.lineTo(px - b, py + b);
          ctx.lineTo(px - b + l, py + b);
          ctx.moveTo(px + b - l, py + b);
          ctx.lineTo(px + b, py + b);
          ctx.lineTo(px + b, py + b - l);
          ctx.stroke();

          ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.fillStyle = "#C42329";
          const coordText = `X:${String(px).padStart(4, "0")} Y:${String(py).padStart(4, "0")}`;
          ctx.fillText(coordText, px + 18, py - 14);
        } else {
          // Rorschach subtle center-axis symmetry mark near cursor row
          const midX = Math.floor(width / 2) + 0.5;
          const py = Math.round(pointer.y);
          ctx.strokeStyle = "#63320D";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(midX, py - 30);
          ctx.lineTo(midX, py + 30);
          ctx.stroke();
        }
      }
    };

    const scheduleDraw = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        draw();
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      scheduleDraw();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      scheduleDraw();
    };

    resize();
    window.addEventListener("resize", resize);
    if (!prefersReduced) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  // Re-render when theme toggles
  useEffect(() => {
    const evt = new Event("resize");
    window.dispatchEvent(evt);
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
