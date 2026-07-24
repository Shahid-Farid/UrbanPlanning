"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";

const TECH_CATEGORIES = [
  {
    category: "GIS & Remote Sensing",
    tools: ["ArcGIS Pro", "ArcGIS Online", "QGIS 3.x", "Google Earth Engine", "ERDAS Imagine"],
  },
  {
    category: "CAD & Design",
    tools: ["AutoCAD Civil 3D", "AutoCAD Map 3D", "MicroStation", "SketchUp Pro", "Lumion"],
  },
  {
    category: "Engineering Analysis",
    tools: ["VISSIM", "Synchro 11", "EPA SWMM", "HEC-RAS", "ETABS"],
  },
  {
    category: "Planning & Reporting",
    tools: ["ArcGIS Experience Builder", "Power BI", "Adobe InDesign", "MS Project", "Notion"],
  },
];

/**
 * Technology Stack section — category columns listing software tools.
 */
export default function TechnologySection() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.15 });

  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="tech-heading"
    >
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <p className="eyebrow mb-4">Our Technology</p>
            <h2 id="tech-heading" className="section-heading mb-6">
              Industry-Standard Tools, Applied Expertly
            </h2>
            <div className="divider-emerald mb-6" />
            <p className="text-slate-500 leading-relaxed mb-5">
              CityAxis invests continuously in the most current professional software suites
              used by leading consultancies worldwide. Our GIS, CAD, and engineering analysis
              pipelines ensure that every deliverable meets international standards of accuracy
              and credibility.
            </p>
            <p className="text-slate-500 leading-relaxed">
              All GIS professionals hold active ESRI certifications. Our civil engineers are
              trained on the latest versions of HEC-RAS and EPA SWMM for drainage and flood
              modelling. Traffic analysis is produced with VISSIM and Synchro — the same tools
              used by transport departments worldwide.
            </p>
          </div>

          {/* Right: tech grid */}
          <div ref={ref} className="grid grid-cols-2 gap-5">
            {TECH_CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-slate-50 border border-slate-100 rounded-sm p-5"
              >
                <p className="text-[10px] font-bold tracking-widest uppercase text-emerald-600 mb-3">
                  {cat.category}
                </p>
                <ul className="space-y-2" role="list">
                  {cat.tools.map((tool) => (
                    <li key={tool} className="flex items-center gap-2 text-sm text-slate-600">
                      <span className="w-1 h-1 rounded-full bg-navy-900" aria-hidden="true" />
                      {tool}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
