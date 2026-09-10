"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Props = { src: string; alt: string; video?: string; autoplay?: boolean; ratio?: string; sizes?: string; priority?: boolean; className?: string; quality?: number };

export default function Shot({ src, alt, video, autoplay = false, ratio = "16/10", sizes = "50vw", priority = false, className = "", quality = 85 }: Props) {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const play = () => v.current?.play().catch(() => {});
  const stop = () => { if (autoplay || !v.current) return; v.current.pause(); v.current.currentTime = 0; setPlaying(false); };
  return (
    <span className={`shot ${playing ? "playing" : ""} ${className}`} style={{ aspectRatio: ratio }} onMouseEnter={play} onMouseLeave={stop} data-cursor>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={quality} />
      {video && <video ref={v} src={video} muted loop playsInline preload={autoplay ? "auto" : "none"} autoPlay={autoplay} onPlaying={() => setPlaying(true)} aria-hidden />}
    </span>
  );
}
