"use client";

import Link from "next/link";
import { useStore } from "@/store/useStore";
import { Download, RefreshCw } from "lucide-react";

export default function Footer() {
  const { setOtaModalOpen, otaVersion } = useStore();

  return (
    <footer className="w-full border-t border-[var(--hairline)] bg-[var(--surface-canvas)] pt-14 pb-10 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="md:w-5/12 space-y-4">
          <div className="flex items-center gap-2.5 font-display font-semibold text-lg tracking-[-0.02em] text-[var(--ink-primary)]">
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-[var(--hairline)] bg-[var(--surface-elevated)]">
              <img
                src="/logo.jpg"
                alt="FocusDefend Logo"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
            <span>FocusDefend</span>
          </div>

          <p className="text-[var(--ink-secondary)] text-sm leading-relaxed max-w-sm">
            Where learning unlocks freedom. Parental control and study-gating system engineered
            natively for Android.
          </p>

          <div className="p-3 rounded-xl border border-[var(--hairline)] bg-[var(--surface-elevated)] flex items-center justify-between max-w-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)]" />
              <span className="text-xs font-mono text-[var(--ink-secondary)] tabular-nums">
                OTA v{otaVersion} Online
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOtaModalOpen(true)}
              className="text-xs font-medium text-[var(--accent-cobalt)] hover:underline cursor-pointer"
            >
              Open OTA Hub
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-12 sm:gap-16">
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-medium text-[var(--ink-muted)] mb-1">Product</h4>
            <a
              href="#how-it-works"
              className="text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              How it works
            </a>
            <Link
              href="/screens"
              className="text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              App screens
            </Link>
            <a
              href="#pricing"
              className="text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              Pricing &amp; plans
            </a>
            <a
              href="#faq"
              className="text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              System FAQ
            </a>
            <button
              type="button"
              onClick={() => setOtaModalOpen(true)}
              className="text-left text-sm text-[var(--accent-cobalt)] hover:underline transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <RefreshCw size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>OTA update center</span>
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-medium text-[var(--ink-muted)] mb-1">Downloads</h4>
            <a
              href="/FocusDefend.apk"
              download="FocusDefend.apk"
              className="text-sm text-[var(--accent-emerald)] hover:underline transition-colors flex items-center gap-1.5"
            >
              <Download size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Download FocusDefend.apk</span>
            </a>
            <Link
              href="/privacy"
              className="text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              Privacy policy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              Terms of use
            </Link>
            <span className="text-xs font-mono text-[var(--ink-muted)]">
              Android 10–15 (ARM64)
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-medium text-[var(--ink-muted)] mb-1">Project</h4>
            <span className="text-xs text-[var(--ink-secondary)]">BIC 2.0 Presentation</span>
            <span className="text-xs text-[var(--ink-secondary)]">
              Team: Aviral, Ojas, Jisan
            </span>
            <span className="text-xs text-[var(--ink-secondary)]">Mentor: Naveen Verma</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-[var(--hairline)] flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[var(--ink-muted)]">
        <p>&copy; {new Date().getFullYear()} FocusDefend. All rights reserved.</p>
        <p className="flex items-center gap-2">
          <span>Engineered for Android users worldwide</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)]" />
        </p>
      </div>
    </footer>
  );
}
