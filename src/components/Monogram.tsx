// CSS glass monogram placeholder until the Higgsfield render lands (public/gen/monogram.png).
export default function Monogram({ size = 220 }: { size?: number }) {
  return (
    <div className="bob relative" style={{ width: size, height: size }} aria-hidden>
      <div className="absolute inset-0 rounded-[28%] border border-white/70" style={{ background: "linear-gradient(145deg, rgba(219,231,255,0.9), rgba(207,227,255,0.55) 45%, rgba(255,255,255,0.35))", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.9), inset -8px -10px 24px rgba(47,107,255,0.18), 0 30px 50px -30px rgba(47,107,255,0.5)", backdropFilter: "blur(6px)" }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="h-display text-[38%] leading-none" style={{ fontSize: size * 0.42, background: "linear-gradient(180deg,#fff,#c9dbff)", WebkitBackgroundClip: "text", color: "transparent", filter: "drop-shadow(0 6px 8px rgba(31,87,230,0.25))" }}>SC</span>
      </div>
      <div className="absolute left-[14%] top-[10%] h-[18%] w-[40%] rounded-full bg-white/70 blur-md" />
    </div>
  );
}
