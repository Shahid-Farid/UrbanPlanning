"use client";

import { motion } from "framer-motion";
import { Home, Factory, Building2, Landmark, Layers, Trees } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const INDUSTRIES = [
  {
    icon: Home,
    title: "Residential Development",
    desc: "Housing schemes, gated communities, and affordable housing projects from 10 kanals to 10,000 acres.",
  },
  {
    icon: Factory,
    title: "Industrial Estates",
    desc: "Special Economic Zones, CPEC industrial parks, and light industrial schemes across all provinces.",
  },
  {
    icon: Building2,
    title: "Commercial & Retail",
    desc: "Commercial plazas, business parks, and mixed-use retail corridors requiring LDA and TMA approvals.",
  },
  {
    icon: Landmark,
    title: "Government & Civic",
    desc: "Civic centres, government campuses, educational zones, and public infrastructure commissioned by federal and provincial bodies.",
  },
  {
    icon: Layers,
    title: "Mixed-Use Development",
    desc: "Integrated live-work-play developments combining residential, retail, hospitality, and office components.",
  },
  {
    icon: Trees,
    title: "Environmental & Green Projects",
    desc: "Riparian buffer zones, green corridor design, and ecologically sensitive site planning in compliance with EPA.",
  },
];

/**
 * Industries We Serve section — compact icon grid with subtle border cards.
 */
export default function IndustriesSection() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section
      className="section-padding bg-navy-900"
      aria-labelledby="industries-heading"
    >
      <div className="container-xl">
        <div className="text-center mb-14">
          <p className="eyebrow text-emerald-400 mb-4">Sectors We Serve</p>
          <h2 id="industries-heading" className="font-manrope font-bold text-3xl sm:text-4xl text-white mb-4">
            Expertise Across Every Development Sector
          </h2>
          <p className="text-white/45 max-w-xl mx-auto leading-relaxed">
            Our multidisciplinary team has delivered planning and engineering solutions across
            every major category of urban development in Pakistan.
          </p>
        </div>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {INDUSTRIES.map((ind, i) => (
            <motion.div
              key={ind.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="flex gap-5 p-7 bg-navy-800 border border-white/8 rounded-sm
                         hover:border-emerald-500/40 transition-colors duration-300 group"
            >
              <div
                className="w-11 h-11 bg-navy-700 group-hover:bg-emerald-600 rounded-sm flex items-center justify-center shrink-0 transition-colors duration-300"
                aria-hidden="true"
              >
                <ind.icon size={20} className="text-emerald-400 group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <h3 className="font-manrope font-bold text-white text-sm mb-2">{ind.title}</h3>
                <p className="text-xs text-white/45 leading-relaxed">{ind.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
