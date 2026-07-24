"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const MILESTONES = [
  { year: "2021", title: "Founded", desc: "CityAxis established in Lahore by Ar. Khalid Hussain." },
  { year: "2022", title: "First Gov. Contract", desc: "Commissioned by Punjab P&D for Faisalabad urban study." },
  { year: "2023", title: "GIS Practice Launched", desc: "Dedicated geospatial department established." },
  { year: "2024", title: "ISO Certified", desc: "Achieved ISO 9001:2015 quality management certification." },
  { year: "2025", title: "Regional Expansion", desc: "Offices opened in Islamabad and Faisalabad." },
  { year: "2026", title: "20 Years Strong", desc: "75+ projects across 18 cities in Pakistan." },
];

const VALUES = [
  "Engineering Precision",
  "Regulatory Compliance",
  "Transparent Communication",
  "Sustainable Design",
  "Community-Centred Planning",
  "Continuous Innovation",
];

/**
 * About company section with image, story, mission/vision, core values, and timeline.
 */
export default function AboutSection() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.1 });
  const { ref: timelineRef, isInView: timelineInView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section
      id="about"
      className="section-padding bg-white"
      aria-labelledby="about-heading"
    >
      <div className="container-xl">
        {/* ── Split layout: image left, text right ─────────────────── */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center mb-24">
          {/* Image column */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=80"
                alt="CityAxis urban planners reviewing site plans in the office"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* Floating credential card */}
            <div className="absolute -bottom-6 -right-6 bg-navy-900 text-white px-8 py-6 rounded-sm shadow-xl max-w-[220px]">
              <p className="font-manrope font-bold text-4xl text-emerald-400">6+</p>
              <p className="text-sm text-white/70 mt-1 leading-snug">
                Years serving Pakistan&apos;s development sector
              </p>
            </div>
            {/* Decorative corner accent */}
            <div
              className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-emerald-500"
              aria-hidden="true"
            />
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="eyebrow mb-4">Who We Are</p>
            <h2
              id="about-heading"
              className="section-heading mb-6"
            >
              Pakistan&apos;s Most Trusted Urban Planning Consultancy
            </h2>
            <div className="divider-emerald mb-6" />
            <p className="text-slate-500 leading-relaxed mb-5">
              Founded in 2004 by Ar. Khalid Hussain, CityAxis has grown into Pakistan&apos;s leading
              urban planning and engineering consultancy. From our headquarters in Lahore, we serve
              government authorities, private developers, and international organisations across
              all four provinces.
            </p>
            <p className="text-slate-500 leading-relaxed mb-8">
              Our multidisciplinary team of licensed architects, town planners, civil engineers, and
              GIS specialists brings technical rigour and real-world regulatory experience to every
              engagement — from a single housing scheme to a district-wide spatial strategy.
            </p>

            {/* Mission & Vision */}
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="p-5 bg-slate-50 border-l-4 border-navy-900 rounded-sm">
                <h3 className="font-manrope font-bold text-navy-900 mb-2">Our Mission</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  To deliver technically excellent, regulation-compliant planning and engineering
                  solutions that create lasting value for clients and communities.
                </p>
              </div>
              <div className="p-5 bg-emerald-50 border-l-4 border-emerald-500 rounded-sm">
                <h3 className="font-manrope font-bold text-navy-900 mb-2">Our Vision</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  To be the benchmark urban planning consultancy for sustainable, smart, and
                  equitable city development across Pakistan and the broader region.
                </p>
              </div>
            </div>

            {/* Core values */}
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 mb-8" role="list">
              {VALUES.map((value) => (
                <li key={value} className="flex items-center gap-2 text-sm text-slate-600">
                  <CheckCircle size={15} className="text-emerald-500 shrink-0" aria-hidden="true" />
                  {value}
                </li>
              ))}
            </ul>

            <Link href="/about" className="btn-ghost">
              Learn more about CityAxis
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* ── Timeline ─────────────────────────────────────────────────── */}
        <div ref={timelineRef}>
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">Our Journey</p>
            <h3 className="section-heading">Two Decades of Planning Excellence</h3>
          </div>

          <div className="relative">
            {/* Horizontal line */}
            <div
              className="absolute top-[22px] left-0 right-0 h-px bg-slate-200 hidden md:block"
              aria-hidden="true"
            />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 20 }}
                  animate={timelineInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="relative text-center"
                >
                  {/* Dot */}
                  <div
                    className="w-11 h-11 rounded-full border-2 border-emerald-500 bg-white flex items-center justify-center mx-auto mb-4 relative z-10"
                    aria-hidden="true"
                  >
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <p className="font-manrope font-bold text-navy-900 text-sm">{m.year}</p>
                  <p className="font-semibold text-xs text-emerald-600 mt-0.5 mb-1">{m.title}</p>
                  <p className="text-xs text-slate-400 leading-snug">{m.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
