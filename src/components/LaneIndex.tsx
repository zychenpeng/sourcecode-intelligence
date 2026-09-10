"use client";

import Link from "next/link";
import { useState } from "react";
import { lanes, laneMeta, getCase } from "@/data/cases";
import DeviceFrame from "./DeviceFrame";

export default function LaneIndex() {
  const [active, setActive] = useState(0);
  const lane = lanes[active];
  const rep = getCase(laneMeta[lane].rep)!;
  return (
    <section className="container-x pt-24 md:pt-32">
      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <div className="eyebrow reveal">你要做的是哪一種</div>
          <ul className="mt-6">
            {lanes.map((l, i) => (
              <li key={l} className="reveal" style={{ transitionDelay: `${i * 60}ms` }} onMouseEnter={() => setActive(i)}>
                <Link href={`/works?lane=${l}`} onFocus={() => setActive(i)} className={`group flex items-baseline gap-4 border-t border-line py-5 transition-opacity ${active === i ? "opacity-100" : "opacity-40 hover:opacity-100"}`}>
                  <span className="display text-3xl md:text-5xl">{l}</span>
                  <span className="latin opacity-60">{laneMeta[l].en}</span>
                  <span className="ml-auto text-xl transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-sm text-sm leading-7 text-ink-2">{laneMeta[lane].desc}</p>
          <p className="caption mt-3">代表案例 · {rep.name}</p>
        </div>
        <div className="md:col-span-7">
          <div key={rep.slug} className="page-fade">
            <DeviceFrame src={`/cases/${rep.slug}/hero.jpg`} video={rep.video ? `/cases/${rep.slug}/hero.mp4` : undefined} alt={rep.name} sizes="(min-width:768px) 58vw, 100vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
