import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import DeviceFrame from "@/components/DeviceFrame";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "談你的產品", description: "留下一句話，兩個工作天內回信。先聊範圍，再談時間與錢。" };

export default function ContactPage() {
  return (
    <div className="container-x pt-32 md:pt-44">
      <div className="grid gap-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="eyebrow">Contact</div>
          <h1 className="display-lg mt-2 text-4xl md:text-5xl">談你的產品</h1>
          <p className="mt-6 max-w-sm text-sm leading-7 text-ink-2">留下一句話就好。兩個工作天內回信，先聊範圍，再談時間與錢。第一次聊不收費。</p>
          <dl className="mt-10 space-y-5 text-sm leading-7">
            <div><dt className="eyebrow">Email</dt><dd className="mt-1"><a className="link-line font-mono text-base" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt className="eyebrow">GitHub</dt><dd className="mt-1"><a className="link-line" href={site.github} target="_blank" rel="noreferrer">github.com/zychenpeng</a></dd></div>
            <div><dt className="eyebrow">Studio</dt><dd className="mt-1">{site.address}</dd></div>
          </dl>
          <div className="mt-10 hidden w-[70%] md:block"><DeviceFrame kind="mobile" src="/cases/goodnight-girls/mobile.jpg" alt="Goodnight Girls" sizes="24vw" /></div>
        </div>
        <div className="md:col-span-7 md:col-start-6"><ContactForm /></div>
      </div>
    </div>
  );
}
