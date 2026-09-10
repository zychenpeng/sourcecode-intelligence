import Link from "next/link";
import { site } from "@/data/site";

export default function Floating() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-paper text-sm md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <a href={`mailto:${site.email}`} className="flex items-center justify-center py-3">Email</a>
      <Link href="/contact" className="flex items-center justify-center bg-ink py-3 text-paper">談你的產品</Link>
    </div>
  );
}
