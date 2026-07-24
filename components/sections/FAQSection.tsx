"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqs } from "@/data/index";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Approvals", "Services", "Technology", "Commercial", "Environment"];

/**
 * FAQ accordion section with category filter tabs.
 */
export default function FAQSection() {
  const [open, setOpen] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = faqs.filter(
    (f) => activeCategory === "All" || f.category === activeCategory
  );

  const toggle = (id: string) => setOpen((prev) => (prev === id ? null : id));

  return (
    <section
      className="section-padding bg-slate-50"
      aria-labelledby="faq-heading"
    >
      <div className="container-xl">
        <div className="grid lg:grid-cols-3 gap-16">
          {/* Left: Header */}
          <div className="lg:col-span-1">
            <p className="eyebrow mb-4">FAQ</p>
            <h2 id="faq-heading" className="section-heading mb-6">
              Frequently Asked Questions
            </h2>
            <div className="divider-emerald mb-6" />
            <p className="text-slate-500 leading-relaxed mb-8">
              Answers to the questions we hear most often from developers,
              investors, and government clients before engaging our services.
            </p>

            {/* Category filter */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter FAQ by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-3 py-1.5 text-xs font-medium rounded-sm border transition-all",
                    activeCategory === cat
                      ? "bg-navy-900 text-white border-navy-900"
                      : "bg-white text-slate-500 border-slate-200 hover:border-navy-900 hover:text-navy-900"
                  )}
                  aria-pressed={activeCategory === cat}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Contact prompt */}
            <div className="mt-10 p-6 bg-navy-900 rounded-sm">
              <p className="font-manrope font-bold text-white text-sm mb-2">
                Still have questions?
              </p>
              <p className="text-white/55 text-xs leading-relaxed mb-4">
                Our team is happy to answer any specific questions about your project during a
                free initial consultation.
              </p>
              <a
                href="/contact"
                className="text-emerald-400 text-xs font-semibold hover:text-emerald-300 transition-colors"
              >
                Book a free consultation →
              </a>
            </div>
          </div>

          {/* Right: Accordion */}
          <div className="lg:col-span-2" aria-label="FAQ accordion">
            <dl className="space-y-3">
              <AnimatePresence>
                {filtered.map((faq) => (
                  <div
                    key={faq.id}
                    className={cn(
                      "bg-white border rounded-sm overflow-hidden transition-colors duration-200",
                      open === faq.id ? "border-navy-900" : "border-slate-100"
                    )}
                  >
                    <dt>
                      <button
                        onClick={() => toggle(faq.id)}
                        className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                        aria-expanded={open === faq.id}
                        aria-controls={`faq-answer-${faq.id}`}
                        id={`faq-question-${faq.id}`}
                      >
                        <span className="font-manrope font-semibold text-navy-900 text-sm leading-snug">
                          {faq.question}
                        </span>
                        <span
                          className={cn(
                            "w-7 h-7 rounded-sm flex items-center justify-center shrink-0 transition-colors",
                            open === faq.id
                              ? "bg-navy-900 text-white"
                              : "bg-slate-100 text-slate-500"
                          )}
                          aria-hidden="true"
                        >
                          {open === faq.id ? <Minus size={14} /> : <Plus size={14} />}
                        </span>
                      </button>
                    </dt>

                    <AnimatePresence initial={false}>
                      {open === faq.id && (
                        <motion.dd
                          id={`faq-answer-${faq.id}`}
                          role="region"
                          aria-labelledby={`faq-question-${faq.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 text-sm text-slate-500 leading-relaxed border-t border-slate-100 pt-4">
                            {faq.answer}
                          </div>
                        </motion.dd>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </AnimatePresence>

              {filtered.length === 0 && (
                <p className="text-slate-400 text-sm text-center py-10">
                  No questions in this category.
                </p>
              )}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
