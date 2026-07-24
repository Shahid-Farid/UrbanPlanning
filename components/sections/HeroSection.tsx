"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";

const HERO_STATS = [
  { value: "20+", label: "Years of Excellence" },
  { value: "75+", label: "Projects Delivered" },
  { value: "18+", label: "Cities Planned" },
];

/**
 * Full-viewport hero section with dark overlay, animated headline,
 * dual CTA buttons, and floating stat cards.
 */
export default function HeroSection() {
  const handleScrollDown = () => {
    const section = document.getElementById("about");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      aria-label="Hero – CityAxis Urban Planning Consultancy"
    >
      {/* ── Background image ──────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80"
          alt="Aerial view of a modern planned city"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Multi-layer dark overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-900/80 to-navy-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
      </div>

      {/* ── Decorative grid lines ─────────────────────────────────────── */}
      <div
        className="absolute inset-0 z-0 opacity-5"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── Content ───────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-20">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-emerald-400" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-400">
              Established 2004 · Lahore, Pakistan
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-manrope font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.1] tracking-tight mb-6"
          >
            Building{" "}
            <span className="text-emerald-400">Smarter Cities</span>
            <br />
            Through Sustainable
            <br />
            Planning
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-white/65 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl"
          >
            Pakistan&apos;s most trusted urban planning consultancy — delivering master plans,
            regulatory approvals, GIS intelligence, and infrastructure engineering to government
            and private sector clients.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white
                         font-semibold text-sm px-7 py-4 rounded-sm tracking-wide transition-all duration-200
                         focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
            >
              Request Consultation
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white
                         font-semibold text-sm px-7 py-4 rounded-sm tracking-wide border border-white/25
                         transition-all duration-200"
            >
              View Our Projects
            </Link>
          </motion.div>

          {/* Certifications strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap items-center gap-5 mt-12 pt-10 border-t border-white/10"
          >
            {["PEC Registered", "PCATP Member", "ISO 9001:2015", "LDA Approved Consultant"].map(
              (cert) => (
                <span
                  key={cert}
                  className="text-xs text-white/45 font-medium tracking-wide flex items-center gap-1.5"
                >
                  <span className="w-1 h-1 rounded-full bg-emerald-400" aria-hidden="true" />
                  {cert}
                </span>
              )
            )}
          </motion.div>
        </div>

        {/* ── Floating stats cards ────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute right-5 sm:right-8 lg:right-12 bottom-28 hidden lg:flex flex-col gap-3"
          aria-label="Key statistics"
        >
          {HERO_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-sm px-6 py-4 text-right min-w-[160px]"
            >
              <p className="font-manrope font-bold text-3xl text-white">{stat.value}</p>
              <p className="text-xs text-white/55 mt-0.5">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────────────────── */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2
                   text-white/40 hover:text-white/70 transition-colors group"
        aria-label="Scroll to next section"
      >
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={20} aria-hidden="true" />
        </motion.div>
      </motion.button>
    </section>
  );
}
