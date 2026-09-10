"use client";

import { useEffect, useRef } from "react";

// Blue 3D-ish arrow that trails the pointer on fine-pointer devices.
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current!;
    let x = -100, y = -100, tx = x, ty = y, raf = 0;
    const onMove = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; el.style.opacity = "1"; };
    const onOver = (e: MouseEvent) => { const t = e.target as HTMLElement; el.dataset.hover = t.closest("a,button,[data-cursor]") ? "1" : "0"; };
    const loop = () => { x += (tx - x) * 0.18; y += (ty - y) * 0.18; el.style.transform = `translate(${x + 14}px, ${y + 14}px) rotate(${(tx - x) * 0.4}deg)`; raf = requestAnimationFrame(loop); };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseover", onOver); };
  }, []);
  return (
    <div ref={ref} className="pointer-events-none fixed left-0 top-0 z-[80] opacity-0 transition-opacity" aria-hidden>
      <svg width="34" height="34" viewBox="0 0 34 34" style={{ filter: "drop-shadow(0 6px 10px rgba(47,107,255,0.35))", transition: "transform 0.25s" }} className="[div[data-hover='1']_&]:scale-125">
        <defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7aa2ff" /><stop offset="1" stopColor="#1f57e6" /></linearGradient></defs>
        <path d="M5 3 L29 15 L18 18 L14 30 Z" fill="url(#cg)" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M8 6 L22 13 L16 15" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" />
      </svg>
    </div>
  );
}
