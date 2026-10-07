"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { featured } from "@/data/projects";

const AUTOPLAY_MS = 5000;

const slideVariants: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: 72 * direction }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: -72 * direction }),
};

export default function ProjectsCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const count = featured.length;

  const goTo = useCallback(
    (next: number) => {
      const normalized = ((next % count) + count) % count;
      setDirection(next >= index ? 1 : -1);
      setIndex(normalized);
    },
    [count, index],
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (paused || reduceMotion || count < 2) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, count]);

  if (count === 0) return null;
  const project = featured[index];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Viewport with edge fade masks */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[var(--bg)] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[var(--bg)] to-transparent sm:w-20"
        />

        <div className="flex justify-center px-6 py-8 sm:px-10">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.article
              key={project.slug}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.45, ease: "easeOut" }
              }
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}: ${project.name}`}
              className="frosted-card frosted-interactive relative grid min-h-[24rem] w-[92%] shrink-0 gap-6 overflow-hidden p-6 sm:w-[84%] sm:p-8 md:grid-cols-[1.1fr_0.9fr] lg:w-[68%]"
            >
              {/* ember top glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
              />

              {/* Left: copy */}
              <div className="flex min-w-0 flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="mono rounded-full border border-accent/20 bg-accent/10 px-3 py-0.5 text-xs font-semibold text-accent">
                      {project.tag}
                    </span>
                    <span className="mono text-xs text-muted">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="h-display mt-3 text-2xl font-bold sm:text-3xl lg:text-4xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted sm:text-base">
                    {project.summary}
                  </p>
                </div>

                <div>
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-line/60 pt-4">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span key={tech} className="chip bg-surface/40">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-5">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                      aria-label={`View code for ${project.name} on GitHub`}
                    >
                      <span>View code</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono inline-flex items-center gap-1.5 text-sm font-medium text-fg/80 hover:text-accent hover:underline"
                        aria-label={`Live deployment of ${project.name}`}
                      >
                        <span>Live</span>
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    ) : null}
                    <span className="mono ml-auto text-xs font-medium text-muted/60 tabular-nums">
                      {String(index + 1).padStart(2, "0")} /{" "}
                      {String(count).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: visual with graceful fallback */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#ff8a2a33] via-[#1a0503] to-black">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 left-1/2 h-32 w-3/4 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/projects/${project.slug}.jpg`}
                  alt={`${project.name} visual`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      {/* Controls: prev/next + dots */}
      <div className="mt-2 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous project"
          className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface/60 text-fg backdrop-blur-md transition-colors hover:border-accent/60 hover:text-accent"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
        </button>

        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Choose project"
        >
          {featured.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to ${p.name}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index
                  ? "w-6 bg-accent"
                  : "w-2 bg-muted/40 hover:bg-muted"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next project"
          className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface/60 text-fg backdrop-blur-md transition-colors hover:border-accent/60 hover:text-accent"
        >
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
