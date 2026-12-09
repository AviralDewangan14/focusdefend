"use client";

import { motion } from "framer-motion";
import { Check, Shield, Zap } from "lucide-react";
import { useStore } from "@/store/useStore";

const pricingTiers = [
  {
    name: "Basic",
    price: "Free",
    period: "",
    description: "Essential controls for focused learning & family habits.",
    features: [
      "2 Restricted Distraction Apps",
      "Objective Curriculum Questions",
      "Standard Activity History",
      "Native Android Background Service",
      "Community & Discord Support"
    ],
    cta: "Download Basic APK",
    highlight: false,
    badge: null,
  },
  {
    name: "Focus Pro",
    price: "$20",
    period: "/year",
    description: "Advanced AI learning and unlimited control. Best value for students.",
    features: [
      "Unlimited Restricted Apps",
      "Subjective & Essay Questions",
      "Advanced Real-Time AI Evaluator",
      "Advanced Analytics & Parental Dashboard",
      "Priority OTA Channel Updates",
      "Direct 24/7 Priority Support"
    ],
    cta: "Get Focus Pro APK",
    highlight: true,
    badge: "Most Popular",
  }
];

export default function Pricing() {
  const { setOtaModalOpen } = useStore();

  return (
    <section id="pricing" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-white mb-4 text-balance">
          Simple, transparent pricing
        </h2>
        <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto">
          Choose the plan that fits your family&apos;s study goals.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {pricingTiers.map((tier, index) => (
          <motion.div
            key={tier.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={`relative p-7 sm:p-9 rounded-3xl skeuo-card flex flex-col h-full ${
              tier.highlight 
                ? "border-indigo-500/40" 
                : "border-white/10"
            }`}
          >
            {tier.highlight && (
              <div className="mb-3 inline-flex self-start items-center gap-1.5 text-xs font-medium text-indigo-300">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                <span>{tier.badge}</span>
              </div>
            )}
            
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-2xl font-semibold text-white flex items-center gap-2">
                {tier.name}
                {tier.highlight ? <Zap size={18} strokeWidth={1.75} className="text-indigo-400" /> : <Shield size={18} strokeWidth={1.75} className="text-slate-400" />}
              </h3>
              <span className="text-xs font-mono text-slate-400">
                {tier.highlight ? "Unlimited" : "Standard"}
              </span>
            </div>

            <p className="text-sm text-slate-400 mb-6 leading-relaxed min-h-[40px]">{tier.description}</p>
            
            <div className="mb-7 flex items-baseline">
              <span className="text-4xl sm:text-5xl font-semibold text-white tracking-tight tabular-nums">{tier.price}</span>
              {tier.period && <span className="text-slate-400 ml-2 font-medium text-sm">{tier.period}</span>}
            </div>

            {/* Debossed Feature List */}
            <div className="skeuo-well p-5 rounded-2xl mb-8 flex-1">
              <ul className="space-y-3.5">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-slate-300 text-sm">
                    <div className="w-5 h-5 rounded-md bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center mr-3 shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={2} className="text-indigo-300" />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Button */}
            <a
              href="/FocusDefend.apk"
              download="FocusDefend.apk"
              className={`w-full py-3.5 rounded-xl font-medium text-center text-sm md:text-base transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                tier.highlight
                  ? "skeuo-btn-primary text-white"
                  : "skeuo-btn-secondary text-white"
              }`}
            >
              {tier.cta}
            </a>

            {tier.highlight && (
              <div className="mt-3 text-center">
                <button
                  onClick={() => setOtaModalOpen(true)}
                  className="text-xs text-indigo-400 hover:text-indigo-300 underline font-mono cursor-pointer"
                >
                  Check OTA build updates (v3.9.4)
                </button>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

