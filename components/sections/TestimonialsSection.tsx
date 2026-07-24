"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/data/index";
import { cn } from "@/lib/utils";

/**
 * Testimonials section — carousel with manual controls.
 */
export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));

  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-xl">
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Client Testimonials</p>
          <h2 id="testimonials-heading" className="section-heading">
            What Our Clients Say
          </h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-slate-50 border border-slate-100 rounded-sm p-10 lg:p-14 relative"
              aria-live="polite"
              aria-label={`Testimonial ${active + 1} of ${testimonials.length}`}
            >
              {/* Quote icon */}
              <Quote
                className="absolute top-8 right-8 text-slate-200"
                size={48}
                aria-hidden="true"
              />

              {/* Stars */}
              <div className="flex gap-1 mb-6" aria-label={`Rating: ${testimonials[active].rating} out of 5 stars`}>
                {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                  <span key={i} className="text-emerald-500 text-lg" aria-hidden="true">★</span>
                ))}
              </div>

              {/* Quote text */}
              <blockquote className="font-manrope text-navy-900 text-lg lg:text-xl leading-relaxed mb-10 font-medium relative z-10">
                &ldquo;{testimonials[active].quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0">
                  <Image
                    src={testimonials[active].avatar}
                    alt={testimonials[active].name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-manrope font-bold text-navy-900 text-sm">
                    {testimonials[active].name}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{testimonials[active].designation}</p>
                  <p className="text-xs font-semibold text-emerald-600 mt-0.5">
                    {testimonials[active].company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    i === active ? "w-8 bg-navy-900" : "w-1.5 bg-slate-300 hover:bg-slate-400"
                  )}
                />
              ))}
            </div>

            {/* Arrow buttons */}
            <div className="flex gap-2">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-10 h-10 border border-slate-200 rounded-sm flex items-center justify-center
                           hover:border-navy-900 hover:text-navy-900 transition-colors"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="w-10 h-10 border border-slate-200 rounded-sm flex items-center justify-center
                           hover:border-navy-900 hover:text-navy-900 transition-colors"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Additional testimonial cards — desktop */}
        <div className="hidden lg:grid grid-cols-3 gap-6 mt-16">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActive(i)}
              className={cn(
                "text-left p-6 rounded-sm border transition-all duration-200",
                i === active
                  ? "border-navy-900 bg-navy-50"
                  : "border-slate-100 bg-white hover:border-slate-300"
              )}
              aria-label={`Read testimonial from ${t.name}`}
            >
              <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 mb-4">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="font-semibold text-navy-900 text-xs">{t.name}</p>
                <p className="text-xs text-slate-400">{t.company}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
