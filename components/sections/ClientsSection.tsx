"use client";

import { motion } from "framer-motion";

const CLIENT_NAMES = [
  "Lahore Development Authority",
  "Government of Punjab",
  "FIEDMC",
  "Bahria Town",
  "DHA Lahore",
  "UN-Habitat Pakistan",
  "World Bank",
  "KPDA",
  "Rawalpindi Dev. Authority",
  "Sialkot Industrial Estates",
];

/**
 * Grayscale client logo strip with horizontal auto-scroll.
 * All logos are rendered as text placeholders — replace with <Image> tags in production.
 */
export default function ClientsSection() {
  return (
    <section
      className="py-12 bg-slate-50 border-y border-slate-100 overflow-hidden"
      aria-label="Our clients and partners"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-8 text-center">
        <p className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-400">
          Trusted by Government Authorities, Developers & International Organisations
        </p>
      </div>

      {/* Marquee container */}
      <div className="relative">
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none
                        bg-gradient-to-r from-slate-50 to-transparent"
          aria-hidden="true"
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none
                        bg-gradient-to-l from-slate-50 to-transparent"
          aria-hidden="true"
        />

        <motion.div
          className="flex gap-12 items-center"
          animate={{ x: [0, -1200] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          aria-hidden="true"
        >
          {/* Double the list for seamless loop */}
          {[...CLIENT_NAMES, ...CLIENT_NAMES].map((name, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-8 py-3 bg-white border border-slate-200 rounded-sm
                         flex items-center justify-center min-w-[180px] h-14"
            >
              <span className="text-xs font-semibold text-slate-400 tracking-wide text-center leading-tight">
                {name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Screen-reader accessible list */}
      <ul className="sr-only" role="list" aria-label="Client and partner organisations">
        {CLIENT_NAMES.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
}
