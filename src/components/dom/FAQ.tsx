"use client";

import { useState } from "react";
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
                className="w-full text-left py-5 flex items-center justify-between gap-6 cursor-pointer group"
              >
                <span className="font-medium text-[var(--ink-primary)] text-base sm:text-lg group-hover:text-[var(--accent-cobalt)] transition-colors">
                  {faq.question}
                </span>

                <ChevronDown
                  size={18}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className={`text-[var(--ink-muted)] shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[var(--accent-cobalt)]" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={`faq-answer-${index}`}
                  className="pb-5 pr-8 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed max-w-3xl"
                >
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
