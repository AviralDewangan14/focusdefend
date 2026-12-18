"use client";

import { useTheme } from "next-themes";
import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Moon, Sun, Download } from "lucide-react";
import { useStore } from "@/store/useStore";

const emptySubscribe = () => () => {};

export default function Navbar() {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const { setOtaModalOpen, hasOtaNotification, otaVersion } = useStore();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`frosted-nav sticky top-0 z-50 w-full border-b transition-colors duration-200 backdrop-blur-xl ${
        scrolled
          ? "border-[var(--hairline)] bg-[var(--surface-canvas)]/82"
          : "border-transparent bg-[var(--surface-canvas)]/65"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="tactile-press flex items-center gap-2.5 font-display font-semibold text-lg tracking-[-0.02em] text-[var(--ink-primary)] shrink-0"
        >
          <div className="w-8 h-8 rounded-lg overflow-hidden border border-[var(--hairline)] bg-[var(--surface-elevated)]">
            <img
              src="/logo.jpg"
              alt="FocusDefend"
              width={32}
              height={32}
              className="w-full h-full object-cover"
            />
          </div>
          <span>FocusDefend</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--ink-secondary)]"
        >
          <a href="/#how-it-works" className="hover:text-[var(--ink-primary)] transition-colors">
            System
          </a>
          <Link href="/screens" className="hover:text-[var(--ink-primary)] transition-colors">
            Screens
          </Link>
          <a href="/#pricing" className="hover:text-[var(--ink-primary)] transition-colors">
            Pricing
          </a>
          <a href="/#faq" className="hover:text-[var(--ink-primary)] transition-colors">
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setOtaModalOpen(true)}
            aria-label="Open FocusDefend OTA System Update Center"
            className={`tactile-press min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-2 cursor-pointer ${
              hasOtaNotification
                ? "border-[var(--accent-emerald)]/40 bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)]"
                : "border-[var(--hairline)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)]" />
            <span className="hidden sm:inline font-mono tabular-nums">v{otaVersion}</span>
            <span className="text-[11px] font-medium">
              {hasOtaNotification ? "Update ready" : "OTA"}
            </span>
          </button>

          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="tactile-press w-9 h-9 rounded-lg border border-[var(--hairline)] bg-[var(--surface-elevated)] flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
              {theme === "dark" ? (
                <Sun size={16} aria-hidden="true" />
              ) : (
                <Moon size={16} aria-hidden="true" />
              )}
            </button>
          )}

          <a
            href="/FocusDefend.apk"
            download="FocusDefend.apk"
            className="tactile-press min-h-[36px] px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium text-white bg-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt-hover)] inline-flex items-center gap-2 shrink-0"
          >
            <Download size={14} className="shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Download APK</span>
            <span className="sm:hidden">APK</span>
          </a>
        </div>
      </div>
    </header>
  );
}
