"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Props = {
  kind?: "desktop" | "mobile";
  src: string;
  alt: string;
  video?: string;
  autoplay?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
  quality?: number;
};

export default function DeviceFrame({ kind = "desktop", src, alt, video, autoplay = false, sizes = "50vw", priority = false, className = "", quality = 85 }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function play() {
    if (!video || !ref.current) return;
    ref.current.play().catch(() => {});
  }
  function stop() {
    if (!video || !ref.current || autoplay) return;
    ref.current.pause();
    ref.current.currentTime = 0;
    setPlaying(false);
  }

  const mobile = kind === "mobile";
  return (
    <div className={`dev ${mobile ? "dev-mobile" : ""} ${playing ? "playing" : ""} ${className}`} onMouseEnter={play} onMouseLeave={stop}>
      {!mobile && (
        <div className="dev-bar" aria-hidden>
          <i /><i /><i />
        </div>
      )}
      <div className="dev-screen" style={{ aspectRatio: mobile ? "9 / 19.5" : "16 / 10" }}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={quality} />
        {video && (
          <video ref={ref} src={video} muted loop playsInline preload={autoplay ? "auto" : "none"} autoPlay={autoplay} onPlaying={() => setPlaying(true)} aria-hidden />
        )}
      </div>
    </div>
  );
}
