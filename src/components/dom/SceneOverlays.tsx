"use client";

import { useState } from "react";
import { Download, RefreshCw, ShieldCheck, Clock, Cpu, PhoneCall } from "lucide-react";
import { useStore } from "@/store/useStore";

const STAGES = [
  {
    title: "Intercept on device",
    summary:
      "When a restricted app opens, FocusDefend intercepts the launch natively on Android with under 2% daily battery impact.",
  },
  {
    title: "Complete a study sprint",
    summary:
      "Instead of a dead-end block screen, students answer short objective or essay challenges matched to their grade.",
  },
  {
    title: "Unlock a timed pass",
    summary:
      "Verified responses award Focus Credits toward a timed app pass, shifting screen time from entitlement to earned break.",
  },
];

const GUARANTEES = [
  {
    icon: Cpu,
    title: "Native Android foreground service",
    detail: "Runs locally on Android 10–15 without draining battery or relaying private screen pixels.",
  },
  {
    icon: PhoneCall,
    title: "Emergency access stays open",
    detail: "Core phone calls, SMS, and emergency dialers are never restricted by app-gating rules.",
  },
  {
    icon: ShieldCheck,
    title: "SHA-256 verified OTA releases",
    detail: "Every over-the-air update checks package integrity before installation while keeping student progress.",
  },
  {
    icon: Clock,
    title: "Parent-defined curfews & targets",
    detail: "Configure restricted apps, bedtime schedules, and daily study goals directly from the Parent Portal.",
  },
];

const INITIAL_RULES = [
  { name: "YouTube", cost: "15 credits / 15m", restricted: true },
  { name: "Instagram", cost: "20 credits / 15m", restricted: true },
  { name: "Phone & Emergency", cost: "Always allowed", restricted: false },
];

export default function SceneOverlays() {
  const { setOtaModalOpen } = useStore();
  const [rules, setRules] = useState(INITIAL_RULES);

  const toggleRule = (index: number) => {
    if (index === 2) return; // Emergency services are never restricted
    setRules((prev) =>
      prev.map((item, i) => (i === index ? { ...item, restricted: !item.restricted } : item))
    );
  };

  return (
    <div className="w-full">
      {/* Three-Stage Mechanism Strip */}
      <section
        id="how-it-works"
        className="w-full border-t border-[var(--hairline)] bg-[var(--surface-recessed)]/40"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] mb-3 text-balance">
              How the study gate works
            </h2>
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
              Three deterministic steps replace daily screen-time arguments with clear rules and
              verifiable effort.
            </p>
          </div>

          <div className="grid md:grid-cols-3 border-t border-[var(--hairline)]">
            {STAGES.map((stage, idx) => (
              <div
                key={stage.title}
                className={`py-8 md:pr-8 ${
                  idx > 0 ? "md:pl-8 md:border-l border-t md:border-t-0 border-[var(--hairline)]" : ""
                }`}
              >
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)] mb-2.5">
                  {stage.title}
                </h3>
                <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                  {stage.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Guarantees + Parent Console Preview */}
      <section className="w-full border-t border-[var(--hairline)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 md:py-24 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] mb-3 text-balance">
                Engineered for real family routines
              </h2>
              <p className="text-base text-[var(--ink-secondary)] max-w-xl leading-relaxed">
                Parents set boundaries once; students see exactly how much focus unlocks their next
                break.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-7 pt-2">
              {GUARANTEES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="space-y-2">
                    <div className="flex items-center gap-2.5 text-[var(--ink-primary)] font-medium text-base">
                      <Icon
                        size={17}
                        strokeWidth={1.75}
                        className="text-[var(--accent-cobalt)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Parent Boundary Preview */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-elevated)] overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[var(--hairline)] bg-[var(--surface-recessed)] flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--ink-primary)]">
                  Parent Dashboard · App rules
                </span>
                <span className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
                  Curfew 22:00
                </span>
              </div>

              <div className="divide-y divide-[var(--hairline)]">
                {rules.map((rule, idx) => {
                  const locked = idx === 2;
                  return (
                    <div
                      key={rule.name}
                      className="px-5 py-4 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-[var(--ink-primary)]">{rule.name}</p>
                        <p className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
                          {rule.cost}
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={locked}
                        onClick={() => toggleRule(idx)}
                        aria-pressed={rule.restricted}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                          locked
                            ? "border-[var(--hairline)] text-[var(--ink-muted)] cursor-not-allowed"
                            : rule.restricted
                            ? "border-[var(--accent-cobalt)]/40 bg-[var(--accent-cobalt)]/10 text-[var(--accent-cobalt)] cursor-pointer"
                            : "border-[var(--hairline)] bg-[var(--surface-canvas)] text-[var(--ink-secondary)] cursor-pointer"
                        }`}
                      >
                        {locked ? "Exempt" : rule.restricted ? "Gated" : "Open"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Action Band */}
      <section className="w-full border-t border-[var(--hairline)] bg-[var(--surface-elevated)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 md:py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] mb-3 text-balance">
              Insights that empower families
            </h2>
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
              Review study retention, challenge accuracy, and screen limits with live telemetry
              directly from your device.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/FocusDefend.apk"
              download="FocusDefend.apk"
              className="px-6 py-3 rounded-xl font-medium text-sm sm:text-base text-white bg-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt-hover)] inline-flex items-center gap-2.5 transition-colors"
            >
              <Download size={18} strokeWidth={1.75} aria-hidden="true" />
              Download FocusDefend APK
            </a>
            <button
              type="button"
              onClick={() => setOtaModalOpen(true)}
              className="px-5 py-3 rounded-xl font-medium text-sm sm:text-base border border-[var(--hairline)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] hover:border-[var(--ink-muted)] inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <RefreshCw
                size={15}
                strokeWidth={1.75}
                className="text-[var(--accent-emerald)]"
                aria-hidden="true"
              />
              OTA update center
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
