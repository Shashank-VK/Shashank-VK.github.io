"use client";

import { useCallback, useEffect, useState } from "react";

import { motion } from "framer-motion";
import {
  Home,
  User,
  FolderGit2,
  Cpu,
  Mail,
} from "lucide-react";

import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/sections/ThemeToggle";

function GithubIcon({ size = 19, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const navItems = [
  { label: "Home", href: "#top", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Projects", href: "#projects", icon: FolderGit2 },
  { label: "Skills", href: "#skills", icon: Cpu },
  { label: "GitHub", href: "#github", icon: GithubIcon },
  { label: "Contact", href: "#contact", icon: Mail },
] as const;

const ACTIVE_LABEL_WIDTH = 68;

type BottomNavBarProps = {
  className?: string;
  defaultIndex?: number;
};

/**
 * Floating frosted pill navbar — portfolio adaptation of `usable componets/navbar.md`.
 *
 * - Docked to the TOP: `fixed top-4 md:top-6 inset-x-0 mx-auto w-fit z-50`.
 * - No logo / no "SK" / no orange dot / no full-width border line. The pill
 *   itself is the only chrome, with a cohesive frosted-glass background.
 * - Active section is tracked on scroll (single scroll listener, no observers
 *   to keep it deterministic) and expands with a spring label reveal.
 * - Theme switcher sits inside the pill behind a hairline divider.
 */
export function BottomNavBar({ className, defaultIndex = 0 }: BottomNavBarProps) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);

  useEffect(() => {
    const ids = navItems.map((item) => item.href.slice(1));

    const handleScroll = () => {
      const probe = window.scrollY + window.innerHeight * 0.35;
      // Walk from bottom so the deepest visible section wins.
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= probe) {
          setActiveIndex(i);
          return;
        }
      }
      if (window.scrollY < 120) setActiveIndex(0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSelect = useCallback((idx: number, href: string) => {
    setActiveIndex(idx);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      // Keep the URL in sync without the jump that default anchor nav causes.
      history.replaceState(null, "", href);
    }
  }, []);

  return (
    <motion.nav
      initial={{ y: -24, scale: 0.96, opacity: 0 }}
      animate={{ y: 0, scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      role="navigation"
      aria-label="Primary"
      className={cn(
        // Floating top pill: the ONLY border on screen. Frosted glass everywhere.
        "fixed inset-x-0 top-4 z-50 mx-auto w-fit max-w-[95vw]",
        "flex items-center gap-0.5 rounded-full p-1.5",
        "border border-[var(--glass-border)] bg-[var(--glass)]",
        "shadow-[inset_0_1px_0_0_var(--glass-highlight),0_18px_44px_-14px_rgba(0,0,0,0.5)]",
        "backdrop-blur-xl [-webkit-backdrop-filter:blur(20px)]",
        "md:top-6",
        className,
      )}
    >
      {navItems.map((item, idx) => {
        const Icon = item.icon;
        const isActive = activeIndex === idx;

        return (
          <motion.a
            key={item.label}
            href={item.href}
            whileTap={{ scale: 0.96 }}
            onClick={(e) => {
              e.preventDefault();
              handleSelect(idx, item.href);
            }}
            aria-label={item.label}
            aria-current={isActive ? "true" : undefined}
            className={cn(
              "flex h-10 max-h-[44px] min-h-[40px] min-w-[44px] items-center rounded-full px-3 py-2",
              "transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              isActive
                ? "bg-accent/10 text-accent"
                : "bg-transparent text-muted hover:bg-[var(--glass-card-subtle)] hover:text-fg",
            )}
          >
            <Icon
              size={19}
              strokeWidth={2}
              aria-hidden
              className="shrink-0 transition-colors duration-200"
            />

            <motion.span
              initial={false}
              animate={{
                width: isActive ? `${ACTIVE_LABEL_WIDTH}px` : "0px",
                opacity: isActive ? 1 : 0,
                marginLeft: isActive ? "8px" : "0px",
              }}
              transition={{
                width: { type: "spring", stiffness: 380, damping: 34 },
                opacity: { duration: 0.18 },
                marginLeft: { duration: 0.18 },
              }}
              className="flex items-center overflow-hidden"
            >
              <span
                className={cn(
                  "mono max-w-[68px] overflow-hidden text-ellipsis whitespace-nowrap text-xs font-medium tracking-wide select-none",
                )}
              >
                {item.label}
              </span>
            </motion.span>
          </motion.a>
        );
      })}

      {/* Hairline divider + theme switcher docked inside the pill */}
      <span
        aria-hidden="true"
        className="mx-1.5 h-6 w-px shrink-0 bg-[var(--glass-border)]"
      />
      <span className="[&_button]:border-0 [&_button]:bg-transparent [&_button]:backdrop-blur-none">
        <ThemeToggle />
      </span>
    </motion.nav>
  );
}

export default BottomNavBar;
