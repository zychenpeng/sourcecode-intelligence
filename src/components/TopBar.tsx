"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/works", label: "Work" },
  { href: "/studio", label: "Studio" },
  { href: "/contact", label: "Contact" },
];

export default function TopBar() {
  const p = usePathname();
  return (
    <header className="bar bar-top">
      <Link href="/" className="mono-ink font-medium">Sourcecode.tw</Link>
      <nav className="flex items-center gap-5 md:gap-8">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={`mono-ink ${p.startsWith(l.href) ? "text-blue" : "hover:text-blue"}`} style={p.startsWith(l.href) ? { color: "var(--blue)" } : undefined}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
