import { PAGE_META, LIVE_PRODUCTS, COMING_SOON } from "./product-data";

/**
 * Above-the-fold hero for /projects. Server component, no JS.
 * Calm + content-first (no animation here, per spec §4.2).
 */
export function ProjectsHero() {
  return (
    <header className="relative px-6 lg:px-12 pt-32 pb-16 lg:pt-44 lg:pb-24 border-b border-foreground/10">
      <div className="max-w-[1400px] mx-auto">
        <span className="inline-flex items-center gap-3 text-xs lg:text-sm font-mono text-muted-foreground mb-6 uppercase tracking-[0.2em]">
          <span className="w-8 h-px bg-foreground/30" aria-hidden="true" />
          {PAGE_META.title}
        </span>

        <h1
          className="font-display text-foreground tracking-tight leading-[0.95]"
          style={{ fontSize: "clamp(48px, 8vw, 96px)" }}
        >
          {PAGE_META.h1}
        </h1>

        <p className="mt-8 text-lg lg:text-xl text-muted-foreground max-w-2xl leading-relaxed">
          {PAGE_META.subhead}
        </p>

        <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-4 font-mono text-xs lg:text-sm uppercase tracking-[0.15em]">
          <div className="flex items-baseline gap-3">
            <dt className="text-muted-foreground">Live</dt>
            <dd className="text-foreground text-2xl lg:text-3xl tabular-nums">
              {LIVE_PRODUCTS.length}
            </dd>
          </div>
          <div className="flex items-baseline gap-3">
            <dt className="text-muted-foreground">Incubating</dt>
            <dd className="text-foreground text-2xl lg:text-3xl tabular-nums">
              {COMING_SOON.length}
            </dd>
          </div>
        </dl>
      </div>
    </header>
  );
}
