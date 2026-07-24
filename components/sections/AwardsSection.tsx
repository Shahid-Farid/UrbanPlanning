"use client";

import { motion } from "framer-motion";
import { Award, Shield, Star } from "lucide-react";
import { awards } from "@/data/index";
import { useInView } from "@/hooks/useInView";

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  "Professional Excellence": Star,
  "Project Award": Award,
  "Technology": Shield,
  "Sustainability": Award,
  "Government Recognition": Shield,
  "Certification": Shield,
};

/**
 * Awards & Certifications section — two-column layout with accent cards.
 */
export default function AwardsSection() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section
      id="awards"
      className="section-padding bg-white"
      aria-labelledby="awards-heading"
    >
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <p className="eyebrow mb-4">Recognition</p>
            <h2 id="awards-heading" className="section-heading mb-6">
              Awards, Certifications & Industry Recognition
            </h2>
            <div className="divider-emerald mb-6" />
            <p className="text-slate-500 leading-relaxed mb-6">
              Our commitment to technical excellence and professional integrity has been
              recognised by Pakistan&apos;s leading planning bodies, government authorities, and
              international development organisations.
            </p>
            <p className="text-slate-500 leading-relaxed">
              From ISO 9001:2015 quality certification to UNDP sustainability recognition,
              these credentials reinforce what our clients already know — CityAxis sets the
              standard for consultancy practice in Pakistan.
            </p>

            {/* Certification badges */}
            <div className="mt-10 flex flex-wrap gap-4">
              {["PEC Registered", "PCATP Fellow Member", "ISO 9001:2015", "ESRI Certified"].map(
                (badge) => (
                  <div
                    key={badge}
                    className="flex items-center gap-2 px-4 py-2.5 border-2 border-navy-100 rounded-sm text-xs font-semibold text-navy-700"
                  >
                    <Shield size={13} className="text-emerald-500" aria-hidden="true" />
                    {badge}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Right: award cards */}
          <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {awards.map((award, i) => {
              const Icon = CATEGORY_ICONS[award.category] ?? Award;
              return (
                <motion.div
                  key={award.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: i * 0.1, duration: 0.45 }}
                  className="bg-slate-50 border border-slate-100 rounded-sm p-5 hover:border-emerald-200 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-navy-900 rounded-sm flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-emerald-400" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-manrope font-bold text-navy-900 text-sm leading-snug">
                        {award.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">{award.body}</p>
                      <p className="text-xs font-semibold text-emerald-600 mt-1">{award.year}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
