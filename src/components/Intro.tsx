"use client";

import { useEffect, useState } from "react";
import { Wordmark } from "./Logo";

const KEY = "sci-intro-seen";

export default function Intro() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    if (seen) { document.documentElement.classList.add("no-intro"); return; }
    setShow(true);
    try { sessionStorage.setItem(KEY, "1"); } catch {}
    const t = setTimeout(() => setShow(false), 1900);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <div className="curtain" aria-hidden>
      <div className="text-ink"><Wordmark size="lg" /></div>
    </div>
  );
}
