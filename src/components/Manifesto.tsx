"use client";

import { useEffect, useRef, useState } from "react";

const lines = ["Design is\nengineering.", "Ship first.", "Then we talk."];

export default function Manifesto() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % lines.length), 3800);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    let raf = 0, w = 0, h = 0, t = 0;
    const N = 160;
    const rays = Array.from({ length: N }, (_, k) => ({ a: (k / N) * Math.PI * 2 + Math.random() * 0.03, s: 0.4 + Math.random() * 0.9, o: Math.random(), hue: Math.random() < 0.5 ? 210 : 190, len: 0.15 + Math.random() * 0.35 }));
    const resize = () => { const r = c.getBoundingClientRect(); w = c.width = Math.floor(r.width * devicePixelRatio); h = c.height = Math.floor(r.height * devicePixelRatio); };
    resize();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = () => {
      t += reduce ? 0 : 0.0045;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2, R = Math.hypot(w, h) / 2;
      ctx.lineWidth = 1.2 * devicePixelRatio;
      for (const r of rays) {
        const p = (r.o + t * r.s) % 1;
        const a = r.a;
        const r0 = R * (0.08 + p * 0.9), r1 = r0 + R * r.len * (0.3 + p);
        const x0 = cx + Math.cos(a) * r0, y0 = cy + Math.sin(a) * r0, x1 = cx + Math.cos(a) * r1, y1 = cy + Math.sin(a) * r1;
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, `hsla(${r.hue},90%,70%,0)`); g.addColorStop(0.6, `hsla(${r.hue},90%,70%,${0.7 * (1 - p)})`); g.addColorStop(1, `hsla(${r.hue},90%,70%,0)`);
        ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    draw();
    const ro = new ResizeObserver(resize); ro.observe(c);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-dark text-white" style={{ minHeight: "88svh" }}>
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />
      <div className="relative flex min-h-[88svh] items-center justify-center px-6 text-center">
        <h2 key={i} className="h-display push whitespace-pre-line text-[14vw] md:text-[8vw]">{lines[i]}</h2>
      </div>
      <div className="mono absolute bottom-6 left-0 right-0 flex justify-between px-[var(--gutter)] text-white/50"><span>Manifesto</span><span>{String(i + 1).padStart(2, "0")} / {String(lines.length).padStart(2, "0")}</span></div>
    </section>
  );
}
