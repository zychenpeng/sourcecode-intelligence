import { site } from "@/data/site";

export function Wordmark({ size = "md", latin = true }: { size?: "sm" | "md" | "lg"; latin?: boolean }) {
  const cn = size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-lg";
  return (
    <span className="inline-flex items-baseline gap-3 leading-none">
      <span className={`display ${cn} tracking-[0.08em]`}>{site.name}</span>
      {latin && <span className="latin opacity-70">{site.short}</span>}
    </span>
  );
}
