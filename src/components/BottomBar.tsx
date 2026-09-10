"use client";

import { useEffect, useState } from "react";
import { cases } from "@/data/cases";

export default function BottomBar() {
  const [time, setTime] = useState("--:--:--");
  const [xy, setXy] = useState("0000 × 0000");
  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Taipei", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()));
    tick();
    const t = setInterval(tick, 1000);
    const onMove = (e: MouseEvent) => setXy(`${String(e.clientX).padStart(4, "0")} × ${String(e.clientY).padStart(4, "0")}`);
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => { clearInterval(t); window.removeEventListener("mousemove", onMove); };
  }, []);
  return (
    <footer className="bar bar-bottom">
      <div className="mono">GMT+8 TPE {time}</div>
      <div className="mono hidden md:block">{xy}</div>
      <div className="flex items-center gap-6">
        <span className="mono hidden sm:inline">Shipped {String(cases.length).padStart(2, "0")}</span>
        <a href="#top" className="mono-ink" aria-label="回頂端">↑</a>
      </div>
    </footer>
  );
}
