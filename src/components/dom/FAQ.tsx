"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How does the AI choose the educational challenges?",
    answer:
      "Our AI engine analyzes your child's age, grade level, and past performance to dynamically generate questions that are challenging yet achievable. It adapts in real-time, ensuring they are always learning at their optimal pace.",
  },
  {
    question: "Can I choose which apps are blocked?",
    answer:
      "Absolutely. The Parent Dashboard gives you granular control over exactly which apps are restricted, when they are restricted, and how many Focus Credits are required to unlock them.",
  },
  {
    question: "Does FocusDefend drain my child's battery?",
    answer:
      "No. FocusDefend is built natively for Android using optimized background services. Our native interception engine uses less than 2% of daily battery life.",
  },
  {
    question: "What if there is an emergency and my child needs their phone?",
    answer:
      "FocusDefend only blocks specific entertainment and social media apps that you select. Core phone functions like calling, messaging, and emergency services are never blocked.",
  },
  {
    question: "How do Over-The-Air (OTA) updates work?",
    answer:
      "FocusDefend connects directly to our edge distribution manifest. When an update or patch is published, the app verifies package SHA-256 integrity and applies the update with zero loss of saved student progress.",
  },
  {
    question: "Is FocusDefend free to use?",
    answer:
      "Yes. Core parental controls, study modes, and curriculum banks are free with no subscription required.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 md:py-24 px-5 sm:px-8 max-w-4xl mx-auto">
      <div className="mb-10">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] mb-3 text-balance">
          Frequently asked questions
        </h2>
        <p className="text-[var(--ink-secondary)] text-sm sm:text-base">
          Everything you need to know about the product, battery life, and OTA releases.
        </p>
      </div>

      <div className="border-t border-b border-[var(--hairline)] divide-y divide-[var(--hairline)]">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div key={faq.question}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                className="tactile-press w-full min-h-[56px] text-left py-4 flex items-center justify-between gap-6 cursor-pointer group"
              >
                <span className="font-medium text-[var(--ink-primary)] text-base sm:text-lg group-hover:text-[var(--accent-cobalt)] transition-colors">
                  {faq.question}
                </span>

                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                  className="shrink-0"
                >
                  <ChevronDown
                    size={18}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className={isOpen ? "text-[var(--accent-cobalt)]" : "text-[var(--ink-muted)]"}
                  />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-answer-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 pr-8 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed max-w-3xl">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
