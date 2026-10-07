/**
 * EmberField — reusable absolute background layer matching the hero ember palette.
 */
export default function EmberField({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {/* incandescent core — radial glows at 12–16% opacity */}
      <div className="absolute inset-0 bg-[radial-gradient(58rem_34rem_at_50%_40%,rgba(255,138,42,0.16)_0%,rgba(255,68,0,0.14)_28%,rgba(143,18,0,0.12)_52%,transparent_72%)]" />
      {/* skewed translucent ribbons */}
      <div className="absolute top-[30%] -left-[10%] h-64 w-[120%] -rotate-6 bg-gradient-to-r from-transparent via-[#ffb347]/15 to-transparent blur-3xl" />
      <div className="absolute top-[44%] -left-[10%] h-40 w-[120%] rotate-3 bg-gradient-to-r from-transparent via-[#ff2d00]/15 to-transparent blur-2xl" />
      <div className="absolute top-[58%] -left-[10%] h-56 w-[120%] -rotate-2 bg-gradient-to-r from-transparent via-[#ffd9a0]/12 to-transparent blur-3xl" />
      {/* 1px hair streaks */}
      <div className="absolute top-[38%] right-[-10%] left-[-10%] h-px bg-white/30 blur-[2px]" />
      <div className="absolute top-[38.8%] right-[8%] left-[8%] h-[2px] bg-[#ffcf99]/40 blur-[6px]" />
      <div className="absolute top-[62%] right-[-10%] left-[-10%] h-px bg-black/50 blur-[3px]" />
      {/* floor fade + vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/85" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_50%,transparent_45%,rgba(0,0,0,0.75)_100%)]" />
    </div>
  );
}
