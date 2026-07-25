import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { FAQItem } from "../types";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "How does the 48 hour SLA delivery work?",
      answer: "Once we outline the hook strategy and assets in our custom client dashboard, our editing engineers deliver the first high-fidelity drafts within 48 hours. Any subsequent revisions are prioritized immediately, usually completed within 12 to 24 hours.",
    },
    {
      question: "What is Strategic Hook Engineering?",
      answer: "We don't rely on luck. For every single video concept, we build and edit 3 distinct hook variations (e.g., contrasting different text, visual patterns, or verbal claims). This allows you to split test the content on Meta or organic reels and secure up to 3.8x higher day one retention rate.",
    },
    {
      question: "Can we supply our own footage or brand assets?",
      answer: "Absolutely. We routinely work with raw customer clips, brand assets, product closeups, or founder footage. In parallel, our premium AI enhanced visuals allow us to design highly engaging kinetic layouts, custom graphics, and upscaled visual plates without resorting to low-quality stock footage.",
    },
    {
      question: "How does the private Slack communication work?",
      answer: "As a 'Pro Partner', we spin up a private Slack channel dedicated exclusively to your brand. You will have direct access to your lead editor, strategist, and account manager for instantaneous briefing updates, real-time feedback loops, and daily status check-ins.",
    },
    {
      question: "Are there any contracts or onboarding fees?",
      answer: "No. All FEVIQO partnerships run on a transparent flat-rate month to month subscription. There are absolutely no hidden setup fees, and you can freely upgrade, downgrade, or pause your membership at any point with zero friction.",
    },
    {
      question: "Do we retain 100% intellectual property of the final edits?",
      answer: "Yes, 100%. Once delivery is marked complete, your brand retains full commercial ownership, copyright, and distribution rights to all final videos and engineered hooks.",
    },
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative px-4 py-20 bg-[#0E0E11] sm:px-6 lg:px-8 border-t border-white/[0.04]" id="faq-section">
      <div className="relative z-10 mx-auto max-w-3xl">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <span className="text-xs font-bold tracking-[0.2em] text-brand-accent uppercase">
            OBJECTION RESOLUTION
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black tracking-tight text-white">
            Frequently Asked Inquiries
          </h2>
          <p className="text-sm text-white/50 max-w-md mx-auto">
            Everything you need to understand about our custom, high velocity content production pipelines.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4" id="faq-list">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-white/5 bg-[#08080A] transition-colors duration-300 hover:border-white/10"
              >
                <button
                  type="button"
                  onClick={() => handleToggle(index)}
                  className="w-full flex items-center justify-between p-5 text-left transition-all text-white focus:outline-none cursor-pointer"
                  id={`faq-toggle-${index}`}
                >
                  <span className="text-sm sm:text-base font-semibold pr-4">
                    {item.question}
                  </span>
                  <div className="flex-shrink-0 bg-white/5 p-1 rounded-full text-white/60">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-white/60 border-t border-white/[0.03] leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
