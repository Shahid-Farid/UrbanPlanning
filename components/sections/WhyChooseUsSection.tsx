"use client";

import { motion } from "framer-motion";
import {
  BadgeCheck,
  Building2,
  Map,
  FileCheck,
  Users,
  Gauge,
  ShieldCheck,
  Lightbulb,
  Globe,
} from "lucide-react";
import { useInView } from "@/hooks/useInView";

const WHY_US = [
  {
    icon: BadgeCheck,
    title: "Licensed Professionals",
    desc: "All planners and engineers hold active PEC and PCATP registrations, providing full professional indemnity coverage.",
  },
  {
    icon: ShieldCheck,
    title: "Government Compliance",
    desc: "Deep knowledge of LDA, RDA, KPDA, SDA, and TMA regulatory frameworks built over 20 years of active practice.",
  },
  {
    icon: Globe,
    title: "Modern GIS Solutions",
    desc: "ArcGIS Pro, QGIS, and Google Earth Engine pipelines deliver the most accurate spatial data in the industry.",
  },
  {
    icon: FileCheck,
    title: "Transparent Process",
    desc: "Clients receive regular progress reports, clear timelines, and full visibility into regulatory submissions.",
  },
  {
    icon: Users,
    title: "Experienced Multidisciplinary Team",
    desc: "Over 45 professionals spanning urban planning, architecture, civil engineering, GIS, and environmental science.",
  },
  {
    icon: Gauge,
    title: "Engineering Precision",
    desc: "Every plan and survey is produced to tight tolerances and cross-checked against authority requirements before submission.",
  },
  {
    icon: Building2,
    title: "End-to-End Delivery",
    desc: "From initial feasibility through to as-built surveys, we manage every phase so you face a single point of accountability.",
  },
  {
    icon: Lightbulb,
    title: "Innovation-Driven",
    desc: "First in Pakistan to integrate drone survey, satellite change detection, and web GIS into standard planning workflows.",
  },
  {
    icon: Map,
    title: "National Coverage",
    desc: "Active presence in Lahore, Islamabad, and Faisalabad with project experience across all four provinces.",
  },
];

/**
 * Why Choose Us section — 3×3 icon card grid with stagger animation.
 */
export default function WhyChooseUsSection() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.08 });

  return (
    <section
      className="section-padding bg-slate-50"
      aria-labelledby="why-us-heading"
    >
      <div className="container-xl">
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Why CityAxis</p>
          <h2 id="why-us-heading" className="section-heading mb-4">
            The Standard of Professional Planning
          </h2>
          <p className="section-subheading mx-auto text-center">
            When a project demands regulatory certainty and technical rigour, these are the
            qualities that distinguish CityAxis from the market.
          </p>
        </div>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-white border border-slate-100 rounded-sm p-8 group hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
              aria-labelledby={`why-us-${i}`}
            >
              <div
                className="w-12 h-12 rounded-sm bg-navy-50 flex items-center justify-center mb-5
                              group-hover:bg-navy-900 transition-colors duration-300"
                aria-hidden="true"
              >
                <item.icon
                  size={22}
                  className="text-navy-900 group-hover:text-emerald-400 transition-colors duration-300"
                />
              </div>
              <h3
                id={`why-us-${i}`}
                className="font-manrope font-bold text-navy-900 mb-3"
              >
                {item.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
