"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Linkedin, ArrowRight } from "lucide-react";
import { team } from "@/data/index";
import { useInView } from "@/hooks/useInView";

/**
 * Leadership team section — four professional cards with hover reveal.
 */
export default function TeamSection() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section
      className="section-padding bg-slate-50"
      aria-labelledby="team-heading"
    >
      <div className="container-xl">
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Leadership</p>
          <h2 id="team-heading" className="section-heading mb-4">
            The Team Behind the Plans
          </h2>
          <p className="section-subheading mx-auto text-center">
            Our leadership brings together decades of experience across urban planning,
            architecture, civil engineering, and geospatial science.
          </p>
        </div>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              className="bg-white rounded-sm border border-slate-100 overflow-hidden group hover:shadow-lg transition-all duration-300"
              aria-labelledby={`team-${member.id}`}
            >
              {/* Photo */}
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-navy-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <p className="text-white/80 text-xs leading-relaxed">{member.bio}</p>
                  <div className="flex gap-2 mt-4 flex-wrap">
                    {member.specializations.slice(0, 2).map((s) => (
                      <span
                        key={s}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-sm bg-emerald-500/20 text-emerald-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3
                      id={`team-${member.id}`}
                      className="font-manrope font-bold text-navy-900 text-sm leading-snug"
                    >
                      {member.name}
                    </h3>
                    <p className="text-xs text-emerald-600 font-medium mt-0.5">{member.designation}</p>
                  </div>
                  <a
                    href="#"
                    aria-label={`${member.name} on LinkedIn`}
                    className="text-slate-300 hover:text-emerald-500 transition-colors shrink-0 mt-0.5"
                  >
                    <Linkedin size={16} aria-hidden="true" />
                  </a>
                </div>
                <p className="text-[11px] text-slate-400 mt-2 leading-tight">
                  {member.qualifications}
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  {member.experience} Experience
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/team" className="btn-ghost">
            Meet the full team
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
