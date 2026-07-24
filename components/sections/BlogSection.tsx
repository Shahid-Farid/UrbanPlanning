"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, User } from "lucide-react";
import { blogPosts } from "@/data/index";
import { useInView } from "@/hooks/useInView";

/**
 * Latest blog/insights preview — 3 cards with category labels and read-time.
 */
export default function BlogSection() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="blog-heading"
    >
      <div className="container-xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="eyebrow mb-4">Insights & Analysis</p>
            <h2 id="blog-heading" className="section-heading">
              Latest from Our Experts
            </h2>
          </div>
          <Link href="/blog" className="btn-ghost shrink-0">
            View all articles
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {/* Cards */}
        <div ref={ref} className="grid md:grid-cols-3 gap-7">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              className="group flex flex-col border border-slate-100 rounded-sm overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              aria-labelledby={`blog-${post.id}`}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-navy-900/30" />
                <span className="absolute top-4 left-4 text-[11px] font-semibold px-3 py-1 rounded-sm bg-emerald-600 text-white">
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
                  <span className="flex items-center gap-1">
                    <User size={11} aria-hidden="true" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={11} aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>

                <h3
                  id={`blog-${post.id}`}
                  className="font-manrope font-bold text-navy-900 text-[15px] leading-snug mb-3 group-hover:text-emerald-600 transition-colors"
                >
                  {post.title}
                </h3>

                <p className="text-sm text-slate-500 leading-relaxed flex-1 mb-5 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                  <span className="text-xs text-slate-400">{post.date}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="btn-ghost text-xs"
                    aria-label={`Read: ${post.title}`}
                  >
                    Read article
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
