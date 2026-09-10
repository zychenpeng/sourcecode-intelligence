import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "留一句話，兩個工作天內回信。先聊範圍，再談時間與錢。" };

export default function ContactPage() {
  return (
    <div className="gx pt-14 md:pt-20">
      <div className="sky rounded-3xl p-6 md:p-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="mono">Contact</div>
            <h1 className="h-display mt-3 text-6xl md:text-8xl">Talk<br />to us.</h1>
            <p className="mt-6 max-w-sm text-sm leading-7 text-ink-2">留一句話就好。兩個工作天內回信，先聊範圍，再談時間與錢。第一次聊不收費。</p>
            <dl className="mt-10 space-y-4 text-sm">
              <div><dt className="mono">Email</dt><dd><a className="ul font-mono" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              <div><dt className="mono">GitHub</dt><dd><a className="ul" href={site.github} target="_blank" rel="noreferrer">github.com/zychenpeng</a></dd></div>
              <div><dt className="mono">Studio</dt><dd>{site.address}</dd></div>
            </dl>
          </div>
          <div className="md:col-span-7"><ContactForm /></div>
        </div>
      </div>
      <div className="grid gap-2 border-t border-line py-6 text-[12px] md:grid-cols-3">
        <div className="mono">{site.legalName}</div>
        <div className="mono">Design &amp; Engineering studio · Taipei</div>
        <div className="mono md:text-right">© {new Date().getFullYear()}</div>
      </div>
    </div>
  );
}
