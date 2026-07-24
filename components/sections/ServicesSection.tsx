"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Building2, Map, Home, LayoutGrid, FileCheck, Layers,
  Compass, Globe, BarChart3, Leaf, Car, ArrowRight,
} from "lucide-react";
import { services } from "@/data/services";
import { useInView } from "@/hooks/useInView";

/** Icon map keyed to Lucide icon names stored in service data */
const ICON_MAP: Record<string, React.ElementType> = {
  Building2, Map, Home, LayoutGrid, FileCheck, Layers,
  Compass, Globe, BarChart3, Leaf, Car,
};

/**
 * Services section — scrollable grid of service cards with hover lift and icon colour animation.
 */
export default function ServicesSection() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.05 });

  return (
    <section
      id="services"
      className="section-padding bg-white"
      aria-labelledby="services-heading"
    >
      <div className="container-xl">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <p className="eyebrow mb-4">What We Do</p>
            <h2 id="services-heading" className="section-heading">
              Comprehensive Planning &<br className="hidden sm:block" /> Engineering Services
            </h2>
          </div>
          <p className="section-subheading lg:max-w-xs lg:text-right">
            End-to-end solutions for every stage of the urban development lifecycle.
          </p>
        </div>

        {/* Grid */}
        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map((service, i) => {
            const Icon = ICON_MAP[service.icon] ?? Building2;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                className="group bg-white border border-slate-100 rounded-sm p-7 flex flex-col
                           hover:border-navy-900 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                aria-labelledby={`svc-${service.id}`}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-sm bg-slate-50 flex items-center justify-center mb-5
                               group-hover:bg-navy-900 transition-colors duration-300"
                  aria-hidden="true"
                >
                  <Icon
                    size={22}
                    className="text-navy-700 group-hover:text-emerald-400 transition-colors duration-300"
                  />
                </div>

                {/* Title */}
                <h3
                  id={`svc-${service.id}`}
                  className="font-manrope font-bold text-navy-900 mb-3 text-[15px] leading-snug"
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-500 leading-relaxed mb-6 flex-1">
                  {service.shortDescription}
                </p>

                {/* Key features */}
                <ul className="space-y-1.5 mb-6" role="list">
                  {service.features.slice(0, 3).map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-slate-400">
                      <span
                        className="w-1 h-1 rounded-full bg-emerald-500 mt-1.5 shrink-0"
                        aria-hidden="true"
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={`/services/${service.id}`}
                  className="btn-ghost text-xs mt-auto"
                  aria-label={service.cta}
                >
                  Learn more
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </motion.article>
            );
          })}
        </div>

        {/* View all link */}
        <div className="text-center mt-12">
          <Link href="/services" className="btn-secondary">
            View All Services
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
