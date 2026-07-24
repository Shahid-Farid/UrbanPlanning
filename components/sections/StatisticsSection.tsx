"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { useCounter } from "@/hooks/useCounter";
import { stats } from "@/data/index";

/** Individual animated counter card */
function StatCard({
  value,
  suffix,
  label,
  description,
  isActive,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  description: string;
  isActive: boolean;
  delay: number;
}) {
  const count = useCounter(value, 2000, isActive);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={isActive ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6 }}
      className="text-center lg:text-left"
    >
      <p className="font-manrope font-bold text-5xl lg:text-6xl text-white leading-none">
        {count}
        <span className="text-emerald-400">{suffix}</span>
      </p>
      <p className="font-semibold text-white mt-3 mb-1 text-sm tracking-wide">{label}</p>
      <p className="text-white/45 text-xs leading-relaxed max-w-[180px] mx-auto lg:mx-0">
        {description}
      </p>
    </motion.div>
  );
}

/**
 * Statistics section — navy background with animated counters.
 * Numbers start counting when the section enters the viewport.
 */
export default function StatisticsSection() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <section
      className="relative py-20 md:py-28 bg-navy-900 overflow-hidden"
      aria-labelledby="stats-heading"
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,0.5) 39px, rgba(255,255,255,0.5) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.5) 39px, rgba(255,255,255,0.5) 40px)",
        }}
      />

      {/* Emerald accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-500" aria-hidden="true" />

      <div className="container-xl relative z-10">
        <div className="text-center mb-16">
          <p className="eyebrow text-emerald-400 mb-4">By The Numbers</p>
          <h2 id="stats-heading" className="font-manrope font-bold text-3xl sm:text-4xl text-white">
            Two Decades of Measurable Impact
          </h2>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 lg:gap-6"
        >
          {stats.map((stat, i) => (
            <StatCard
              key={stat.id}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              description={stat.description}
              isActive={isInView}
              delay={i * 0.1}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-16 pt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <p className="text-white/55 text-sm max-w-md text-center sm:text-left">
            Every number represents a client who trusted us with their most important development
            project — and received compliant, credible, deliverable plans.
          </p>
          <a
            href="/projects"
            className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-semibold text-sm transition-colors"
          >
            See our full project portfolio →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
