"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { processSteps } from "@/data/index";
import { CheckCircle } from "lucide-react";

/**
 * Visual process timeline section — 6 steps with connectors and deliverables list.
 */
export default function ProcessSection() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.08 });

  return (
    <section
      className="section-padding bg-navy-950"
      aria-labelledby="process-heading"
    >
      <div className="container-xl">
        <div className="text-center mb-16">
          <p className="eyebrow text-emerald-400 mb-4">How We Work</p>
          <h2 id="process-heading" className="font-manrope font-bold text-3xl sm:text-4xl text-white mb-4">
            A Rigorous, Transparent Process
          </h2>
          <p className="text-white/45 max-w-xl mx-auto text-center leading-relaxed">
            Every CityAxis engagement follows a structured six-stage methodology that ensures
            technical precision, regulatory compliance, and client visibility at every step.
          </p>
        </div>

        <div ref={ref} className="space-y-6">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`flex gap-8 items-start ${
                i % 2 === 0 ? "flex-row" : "flex-row-reverse"
              } max-w-4xl ${i % 2 === 0 ? "mr-auto" : "ml-auto"}`}
            >
              {/* Step number + connector */}
              <div className="flex flex-col items-center gap-0 shrink-0">
                <div className="w-14 h-14 rounded-full bg-navy-800 border-2 border-emerald-500 flex items-center justify-center shrink-0">
                  <span className="font-manrope font-bold text-emerald-400 text-lg">
                    {String(step.step).padStart(2, "0")}
                  </span>
                </div>
                {i < processSteps.length - 1 && (
                  <div className="w-px h-8 bg-navy-700 mt-2" aria-hidden="true" />
                )}
              </div>

              {/* Content card */}
              <div className="flex-1 bg-navy-900 border border-white/8 rounded-sm p-7 mb-2">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                  <h3 className="font-manrope font-bold text-white text-lg">{step.title}</h3>
                  <span className="text-xs text-emerald-400 font-semibold bg-emerald-400/10 px-3 py-1 rounded-sm whitespace-nowrap">
                    {step.duration}
                  </span>
                </div>
                <p className="text-white/50 text-sm leading-relaxed mb-5">{step.description}</p>

                <div>
                  <p className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">
                    Key Deliverables
                  </p>
                  <ul className="flex flex-wrap gap-2" role="list">
                    {step.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-center gap-1.5 text-xs text-white/55 bg-white/5 px-3 py-1.5 rounded-sm"
                      >
                        <CheckCircle size={11} className="text-emerald-400" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
