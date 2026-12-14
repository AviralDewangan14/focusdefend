"use client";

import { Check, Shield, Zap } from "lucide-react";
import { useStore } from "@/store/useStore";

const pricingTiers = [
  {
    name: "Basic",
    price: "Free",
    period: "",
    description: "Essential controls for focused learning and family habits.",
    features: [
      "2 Restricted Distraction Apps",
      "Objective Curriculum Questions",
      "Standard Activity History",
      "Native Android Background Service",
      "Community Support",
    ],
    cta: "Download Basic APK",
    highlight: false,
    note: "Standard",
  },
  {
    name: "Focus Pro",
    price: "$20",
    period: "/year",
    description: "Advanced AI learning and unlimited control for students.",
    features: [
      "Unlimited Restricted Apps",
      "Subjective & Essay Questions",
      "Advanced Real-Time AI Evaluator",
      "Advanced Analytics & Parental Dashboard",
      "Priority OTA Channel Updates",
      "Direct 24/7 Priority Support",
    ],
    cta: "Get Focus Pro APK",
    highlight: true,
    note: "Recommended",
  },
];

export default function Pricing() {
  const { setOtaModalOpen } = useStore();

  return (
    <section id="pricing" className="py-20 md:py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <div className="max-w-2xl mb-12">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] mb-3 text-balance">
          Simple, transparent pricing
        </h2>
        <p className="text-base text-[var(--ink-secondary)]">
          Choose the plan that fits your family&apos;s study goals.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {pricingTiers.map((tier) => (
          <div
            key={tier.name}
            className={`p-7 sm:p-8 rounded-xl border bg-[var(--surface-elevated)] flex flex-col justify-between ${
              tier.highlight ? "border-[var(--accent-cobalt)]" : "border-[var(--hairline)]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)] flex items-center gap-2">
                  {tier.name}
                  {tier.highlight ? (
                    <Zap
                      size={18}
                      strokeWidth={1.75}
                      className="text-[var(--accent-cobalt)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Shield
                      size={18}
                      strokeWidth={1.75}
                      className="text-[var(--ink-muted)]"
                      aria-hidden="true"
                    />
                  )}
                </h3>
                <span
                  className={`text-xs font-medium ${
                    tier.highlight ? "text-[var(--accent-cobalt)]" : "text-[var(--ink-muted)]"
                  }`}
                >
                  {tier.note}
                </span>
              </div>

              <p className="text-sm text-[var(--ink-secondary)] mb-6 leading-relaxed">
                {tier.description}
              </p>

              <div className="mb-6 pb-6 border-b border-[var(--hairline)] flex items-baseline">
                <span className="font-display text-4xl font-semibold text-[var(--ink-primary)] tracking-tight tabular-nums">
                  {tier.price}
                </span>
                {tier.period && (
                  <span className="text-[var(--ink-muted)] ml-1.5 font-medium text-sm">
                    {tier.period}
                  </span>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start text-[var(--ink-secondary)] text-sm gap-3"
                  >
                    <Check
                      size={16}
                      strokeWidth={2}
                      className="text-[var(--accent-cobalt)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <a
                href="/FocusDefend.apk"
                download="FocusDefend.apk"
                className={`w-full py-3 rounded-xl font-medium text-center text-sm sm:text-base transition-colors cursor-pointer flex items-center justify-center ${
                  tier.highlight
                    ? "bg-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt-hover)] text-white"
                    : "border border-[var(--hairline)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] hover:border-[var(--ink-muted)]"
                }`}
              >
                {tier.cta}
              </a>

              {tier.highlight && (
                <button
                  type="button"
                  onClick={() => setOtaModalOpen(true)}
                  className="w-full mt-3 text-center text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
                >
                  Includes Priority OTA Channel
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
