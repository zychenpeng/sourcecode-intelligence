"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { LiveProduct } from "./product-data";

interface Props {
  product: LiveProduct;
  reverse?: boolean; // alternating layout — image on right when true
  priority?: boolean; // preload first hero
}

/**
 * Alternating full-width hero section for a single live product.
 * Scroll-triggered cinematic reveal (filter saturate/brightness)
 * with reduced-motion fallback. Codex fix: image carries product-truth
 * artifact (not pure AI poster).
 */
export function ProductSection({ product, reverse = false, priority = false }: Props) {
  const reduced = useReducedMotion();

  const imageVariants = reduced
    ? { hidden: { opacity: 1, filter: "none" }, visible: { opacity: 1, filter: "none" } }
    : {
        hidden: { opacity: 0.6, filter: "saturate(0.35) brightness(0.55)" },
        visible: { opacity: 1, filter: "saturate(1) brightness(1)" },
      };

  const textVariants = reduced
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      };

  return (
    <section
      id={`product-${product.slug}`}
      aria-labelledby={`product-${product.slug}-name`}
      className="relative px-6 lg:px-12 py-16 lg:py-24 border-b border-foreground/10"
    >
      <div
        className={`max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        {/* Hero image */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          variants={imageVariants}
          className="relative aspect-[16/9] w-full rounded-md overflow-hidden bg-foreground/5"
        >
          <Image
            src={`/projects/heroes/${product.slug}.webp`}
            alt={product.imageAlt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            className="object-cover"
          />
        </motion.div>

        {/* Content */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          variants={textVariants}
          className="flex flex-col"
        >
          <span className="font-mono text-xs lg:text-sm text-muted-foreground tabular-nums mb-4">
            {product.index}
          </span>

          <h2
            id={`product-${product.slug}-name`}
            className="font-display text-foreground tracking-tight leading-[1.05] mb-6"
            style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
          >
            {product.name}
          </h2>

          <p className="text-xl lg:text-2xl text-foreground/80 leading-snug mb-6">
            {product.positioning}
          </p>

          <p className="text-base lg:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
            {product.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-10">
            <span className="inline-flex items-center px-3 py-1.5 text-xs font-mono uppercase tracking-wider border border-foreground/20 text-foreground/80 rounded-full">
              {product.proof}
            </span>
            {product.stat && (
              <span className="inline-flex items-center px-3 py-1.5 text-xs font-mono uppercase tracking-wider bg-foreground/5 text-muted-foreground rounded-full">
                {product.stat}
              </span>
            )}
          </div>

          <div>
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-base lg:text-lg font-medium text-foreground border-b border-foreground/40 hover:border-foreground pb-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-sm"
            >
              <span>造訪</span>
              <span className="sr-only">（外部連結，新視窗開啟）</span>
              <ArrowUpRight
                className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
