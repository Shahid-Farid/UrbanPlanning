"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { useInView } from "@/hooks/useInView";

/**
 * Full-width CTA banner with background image, dark overlay, headline and dual CTAs.
 */
export default function CTABannerSection() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=85"
          alt="Modern city skyline representing urban development"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-navy-950/88" />
        {/* Emerald accent strip */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-500" aria-hidden="true" />
      </div>

      <div className="relative z-10 container-xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow text-emerald-400 mb-5">Start Your Project</p>
          <h2
            id="cta-heading"
            className="font-manrope font-bold text-3xl sm:text-4xl lg:text-5xl text-white max-w-3xl mx-auto leading-tight mb-6"
          >
            Ready to Build Something That Lasts?
          </h2>
          <p className="text-white/55 text-lg max-w-xl mx-auto leading-relaxed mb-10">
            Whether you need a housing scheme approval, a district master plan, or a GIS
            mapping study — CityAxis delivers with precision and speed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-500
                         text-white font-semibold text-sm px-8 py-4 rounded-sm tracking-wide transition-all duration-200"
            >
              Request a Free Consultation
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href="tel:+924235761234"
              className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20
                         backdrop-blur-sm text-white font-semibold text-sm px-8 py-4 rounded-sm tracking-wide
                         border border-white/20 transition-all duration-200"
            >
              <Phone size={16} aria-hidden="true" />
              +92-42-3576-1234
            </a>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-white/30 text-xs font-medium tracking-wide">
            {[
              "Free initial consultation",
              "Fixed-fee proposals",
              "No hidden charges",
              "PEC & PCATP registered",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-emerald-400" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
