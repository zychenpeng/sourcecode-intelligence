"use client";

import { useEffect } from "react";

export default function Appear() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    const observe = (root: ParentNode) => root.querySelectorAll<HTMLElement>(".appear:not(.in)").forEach((el) => io.observe(el));
    observe(document);
    const mo = new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n instanceof HTMLElement) { if (n.classList.contains("appear")) io.observe(n); observe(n); } })));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}
