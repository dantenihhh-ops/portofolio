"use client";

import { useRef, useState, type PointerEvent } from "react";
import { PHOTO_CONFIG } from "@/lib/data";
import { useTheme } from "./ThemeProvider";

interface InteractivePhotoProps {
  photoUrl: string | null;
  lightAlterPhotoUrl?: string | null;
  darkAlterPhotoUrl?: string | null;
  name: string;
}

const SPOTLIGHT_RADIUS = 92;

export function InteractivePhoto({
  photoUrl,
  lightAlterPhotoUrl,
  darkAlterPhotoUrl,
  name,
}: InteractivePhotoProps) {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lastTapRef = useRef<number>(0);

  const [hovering, setHovering] = useState(false);
  const [transformed, setTransformed] = useState(false);
  const [coords, setCoords] = useState({ x: 180, y: 220 });

  const baseSrc = photoUrl || PHOTO_CONFIG.defaultPhoto;
  const alterSrc =
    theme === "light"
      ? lightAlterPhotoUrl || PHOTO_CONFIG.lightAlterEgo
      : darkAlterPhotoUrl || PHOTO_CONFIG.darkAlterEgo;
  const alterLabel = theme === "light" ? "Rorschach" : "Red Hood";

  const updateCoords = (e: PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    updateCoords(e);
    setHovering(true);
  };

  const handlePointerLeave = () => {
    setHovering(false);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch") return;
    updateCoords(e);
    const now = Date.now();
    if (now - lastTapRef.current < 340) {
      setTransformed((prev) => !prev);
      lastTapRef.current = 0;
    } else {
      lastTapRef.current = now;
    }
  };

  const handleDoubleClick = () => {
    setTransformed((prev) => !prev);
  };

  const clipPath = transformed
    ? `circle(150% at ${coords.x}px ${coords.y}px)`
    : hovering
      ? `circle(${SPOTLIGHT_RADIUS}px at ${coords.x}px ${coords.y}px)`
      : `circle(0px at ${coords.x}px ${coords.y}px)`;

  return (
    <div className="relative mx-auto w-full max-w-[360px] select-none lg:mx-0">
      {/* Solid Offset Backplate */}
      <div
        aria-hidden="true"
        className="shape-editorial absolute -bottom-3 -right-3 h-full w-full"
        style={{ backgroundColor: "var(--accent)" }}
      />

      {/* Interactive 4:5 Portrait Frame */}
      <div
        ref={containerRef}
        role="button"
        tabIndex={0}
        aria-pressed={transformed}
        aria-label={`Foto ${name}. Klik dua kali untuk berubah menjadi ${alterLabel}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onDoubleClick={handleDoubleClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setTransformed((prev) => !prev);
          }
        }}
        className="shape-editorial editorial-shadow-photo relative aspect-[4/5] w-full cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--accent)]"
        style={{
          backgroundColor: "var(--surface)",
          transform: hovering
            ? `perspective(900px) rotateY(${((coords.x - 180) / 180) * 5}deg) rotateX(${-((coords.y - 220) / 220) * 5}deg)`
            : "perspective(900px) rotateY(0deg) rotateX(0deg)",
          transition: hovering
            ? "transform 100ms ease-out"
            : "transform 360ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Base Photo */}
        <img
          src={baseSrc}
          alt={`Foto profil ${name}`}
          draggable={false}
          className="h-full w-full object-cover"
        />

        {/* Alter-Ego Layer revealed via solid clip-path */}
        <img
          src={alterSrc}
          alt={`Mode alter-ego ${alterLabel}`}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{
            clipPath,
            transition: transformed
              ? "clip-path 420ms cubic-bezier(0.16, 1, 0.3, 1)"
              : hovering
                ? "clip-path 40ms linear"
                : "clip-path 260ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />

        {/* Solid Corner Tag */}
        <div
          className="font-mono-tech pointer-events-none absolute right-4 top-4 px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
          style={{
            backgroundColor: transformed ? "var(--accent)" : "var(--ink)",
            color: transformed ? "var(--accent-fg)" : "var(--ink-fg)",
            borderRadius: "12px 4px 12px 4px",
          }}
        >
          {transformed ? alterLabel : theme === "light" ? "RORSCHACH" : "RED HOOD"}
        </div>
      </div>

      {/* Handwritten Caveat Hint */}
      <p
        className="font-hand mt-4 pl-2 text-xl font-bold"
        style={{ color: "var(--muted)" }}
      >
        {transformed ? "klik 2× untuk kembali" : "klik 2× untuk berubah"}
      </p>
    </div>
  );
}
