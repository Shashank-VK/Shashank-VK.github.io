"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ShaderBackground } from "@/components/ui/waves-shader";

/**
 * Cinematic ember hero — reference-image fidelity.
 *
 * - Full-bleed incandescent amber/crimson glow (layered radials + horizontal
 *   hair-blur streaks) standing in for the WebGL waves background.
 * - Silhouette-grade portrait: darkened, contrast-lifted, warm rim light,
 *   mask-blended into the glow — no card chrome, no "Portrait — 01" caption.
 * - Giant faded outline word ("KARAMUDI") behind the subject.
 * - Bold white display name: "SHASHANKAREDDY KARAMUDI".
 * - Left metric callouts, right description block, bottom-left white pill +
 *   icon button, bottom-right docked frosted ApertureID widget.
 * - Also renders a `fixed` site-wide ambient field so the whole page below
 *   never feels flat (radial glows + grain-friendly vignette).
 */
export default function Hero() {
  return (
    <>
      {/* ── Site-wide ambient light (fixed, behind everything) ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      >
        <div className="absolute inset-0 bg-[#080505]" />
        <div className="absolute inset-0 bg-[radial-gradient(70rem_36rem_at_50%_-6%,rgba(255,106,43,0.14),transparent_65%),radial-gradient(60rem_40rem_at_85%_45%,rgba(255,45,0,0.08),transparent_65%),radial-gradient(60rem_44rem_at_8%_72%,rgba(255,140,40,0.07),transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_110%,rgba(0,0,0,0.7),transparent_60%)]" />
      </div>

      <section
        id="top"
        aria-labelledby="hero-heading"
        className="relative z-10 flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#080404] text-white"
      >
        {/* ── Ember / WebGL-waves field (full-bleed) ── */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {/* base incandescent core */}
          <div className="absolute inset-0 bg-[radial-gradient(58rem_34rem_at_50%_40%,#ff8a2a_0%,#ff4400_28%,#8f1200_52%,#1a0503_72%,#080404_100%)]" />
          {/* live WebGL waves shader background */}
          <ShaderBackground className="pointer-events-none absolute inset-0 h-full w-full opacity-40 mix-blend-screen" />
          {/* wave bands — skewed translucent ribbons */}
          <div className="absolute top-[30%] -left-[10%] h-64 w-[120%] -rotate-6 bg-gradient-to-r from-transparent via-[#ffb347]/25 to-transparent blur-3xl" />
          <div className="absolute top-[44%] -left-[10%] h-40 w-[120%] rotate-3 bg-gradient-to-r from-transparent via-[#ff2d00]/30 to-transparent blur-2xl" />
          <div className="absolute top-[58%] -left-[10%] h-56 w-[120%] -rotate-2 bg-gradient-to-r from-transparent via-[#ffd9a0]/15 to-transparent blur-3xl" />
          {/* horizontal hair-blur streaks */}
          <div className="absolute top-[38%] right-[-10%] left-[-10%] h-px bg-white/30 blur-[2px]" />
          <div className="absolute top-[38.8%] right-[8%] left-[8%] h-[2px] bg-[#ffcf99]/40 blur-[6px]" />
          <div className="absolute top-[62%] right-[-10%] left-[-10%] h-px bg-black/50 blur-[3px]" />
          {/* floor fade + vignette so copy holds contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/85" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_50%,transparent_45%,rgba(0,0,0,0.75)_100%)]" />
        </div>

        {/* ── Giant faded outline word behind subject ── */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[30%] z-[1] overflow-hidden text-center select-none"
        >
          <p className="text-[clamp(3.5rem,16.5vw,15rem)] leading-none font-bold tracking-tight whitespace-nowrap text-transparent uppercase [-webkit-text-stroke:1.5px_rgba(255,255,255,0.14)]">
            Karamudi
          </p>
        </div>

        {/* ── Top eyebrow ── */}
        <div className="relative z-20 mx-auto flex w-[min(100%-2.5rem,78rem)] items-center justify-between pt-24 sm:pt-28">
          <p className="mono text-[0.65rem] tracking-[0.28em] text-white/70 uppercase sm:text-xs">
            Bengaluru · AI & Software Engineer
          </p>
          <p className="mono hidden text-[0.65rem] tracking-[0.28em] text-white/50 uppercase sm:block sm:text-xs">
            Folio — 2026
          </p>
        </div>

        {/* ── Center stage: silhouette + display name ── */}
        <div className="relative z-10 mx-auto grid w-[min(100%-2.5rem,78rem)] flex-1 items-center gap-10 pt-6 pb-4 lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          {/* Left metric callouts */}
          <div className="order-2 flex flex-row gap-8 lg:order-1 lg:flex-col lg:gap-10">
            <div>
              <p className="h-display text-3xl font-bold tabular-nums sm:text-4xl">
                8.9/10
              </p>
              <p className="mono mt-1 text-[0.65rem] tracking-[0.22em] text-white/65 uppercase">
                CGPA · CMR University
              </p>
            </div>
            <div>
              <p className="h-display text-3xl font-bold tabular-nums sm:text-4xl">
                May 2027
              </p>
              <p className="mono mt-1 text-[0.65rem] tracking-[0.22em] text-white/65 uppercase">
                B.Tech CSE graduation
              </p>
            </div>
          </div>

          {/* Portrait + headline */}
          <div className="relative order-1 mx-auto w-[min(78vw,400px)] lg:order-2 lg:w-[400px]">
            {/* warm rim light bleeding around silhouette */}
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-full bg-[radial-gradient(24rem_26rem_at_50%_45%,rgba(255,140,50,0.45),rgba(255,45,0,0.18)_55%,transparent_75%)] blur-2xl"
            />
            <figure className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero-portrait.jpg"
                alt="Cinematic silhouette portrait of Shashankareddy Karamudi blended into amber ember light"
                className="h-[52vh] min-h-[380px] w-full rounded-[2rem] object-cover object-[68%_20%] brightness-[0.66] contrast-[1.18] saturate-[1.12] [mask-image:radial-gradient(75%_70%_at_50%_42%,black_55%,transparent_78%)] sm:h-[58vh]"
                loading="eager"
                fetchPriority="high"
              />
              {/* cinematic shadow + warm wash (not full blackout) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080404]/90 via-[#080404]/10 to-transparent [mask-image:radial-gradient(75%_70%_at_50%_42%,black_55%,transparent_78%)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-[#ff2d00]/35 via-transparent to-[#ffb347]/25 opacity-80 mix-blend-overlay [mask-image:radial-gradient(75%_70%_at_50%_42%,black_55%,transparent_78%)]"
              />
            </figure>

            {/* Bold white display name overlaid on subject */}
            <h1
              id="hero-heading"
              className="h-display pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center text-center text-white uppercase"
              style={{ textShadow: "0 4px 40px rgba(0,0,0,0.55)" }}
            >
              <span className="block text-[clamp(2rem,7vw,4.6rem)] leading-[0.95] font-bold tracking-tight whitespace-nowrap">
                SHASHANK KARAMUDI
              </span>
            </h1>
          </div>

          {/* Right description block */}
          <div className="order-3 max-w-xs lg:justify-self-end">
            <p className="mono text-[0.7rem] leading-relaxed tracking-[0.18em] text-white/80 uppercase">
              BUILDING AI AGENTS, LLM EVALUATION AND BACKEND SYSTEMS — WITH
              NUMBERS CHECKED, NOT JUST CLAIMED.
            </p>
            <p className="mono mt-4 hidden text-[0.65rem] tracking-[0.22em] text-white/45 uppercase lg:block">
              AI / BACKEND / FORWARD-DEPLOYED
            </p>
          </div>
        </div>

        {/* ── Bottom row: pill CTA + docked frosted widget ── */}
        <div className="relative z-20 mx-auto flex w-[min(100%-2.5rem,78rem)] flex-col gap-5 pb-8 sm:pb-10 md:flex-row md:items-end md:justify-between">
          {/* Bottom left: white pill + companion icon button */}
          <div className="flex items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
            >
              View Projects
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#about"
              aria-label="Scroll to about"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <ArrowDown className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>

          {/* Bottom right: docked frosted card widget */}
          <a
            href="#projects"
            className="group flex w-full max-w-sm items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.08] p-3 pr-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.18),0_18px_44px_-14px_rgba(0,0,0,0.6)] backdrop-blur-xl transition hover:border-white/25 hover:bg-white/[0.12]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero-portrait.jpg"
              alt=""
              aria-hidden="true"
              className="h-14 w-14 shrink-0 rounded-xl border border-white/15 object-cover object-[68%_20%] brightness-90"
              loading="lazy"
            />
            <span className="min-w-0 flex-1">
              <span className="mono block text-[0.6rem] tracking-[0.24em] text-white/60 uppercase">
                Latest flagship
              </span>
              <span className="block truncate text-sm font-semibold text-white">
                Talent Market Scout — LangGraph agent
              </span>
              <span className="mono block text-[0.68rem] text-white/60">
                13/15 relevance · 20/20 golden set
              </span>
            </span>
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black transition group-hover:translate-x-0.5">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        </div>
      </section>
    </>
  );
}
