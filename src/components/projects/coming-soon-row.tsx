import { COMING_SOON } from "./product-data";

/**
 * Quiet typography-driven row for incubating products.
 * No images, no CTAs — signals "we have pipeline" without competing
 * with the live heroes. Inspired by Founders Fund's company index.
 */
export function ComingSoonRow() {
  return (
    <section
      aria-labelledby="coming-soon-heading"
      className="relative px-6 lg:px-12 py-24 lg:py-32 border-b border-foreground/10"
    >
      <div className="max-w-[1400px] mx-auto">
        <h2
          id="coming-soon-heading"
          className="font-mono text-xs lg:text-sm text-muted-foreground uppercase tracking-[0.25em] mb-12"
        >
          正在孕育
        </h2>

        <ul className="grid md:grid-cols-2 gap-x-12 lg:gap-x-20">
          {COMING_SOON.map((item, i) => (
            <li
              key={item.name}
              className={`grid grid-cols-[auto_1fr] gap-4 lg:gap-8 items-baseline py-5 lg:py-6 ${
                i < COMING_SOON.length - 1 || COMING_SOON.length % 2 === 0
                  ? "border-b border-foreground/10"
                  : ""
              }`}
            >
              <span className="font-display text-2xl lg:text-3xl text-foreground tracking-tight">
                {item.name}
              </span>
              <span className="text-sm lg:text-base text-muted-foreground leading-snug">
                {item.description}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
