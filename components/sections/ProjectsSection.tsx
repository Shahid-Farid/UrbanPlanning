"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Search, MapPin, Calendar, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { ProjectCategory } from "@/types";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All", "Housing", "Commercial", "Industrial", "Government", "Mixed Use",
];

const PAGE_SIZE = 6;

const STATUS_COLORS: Record<string, string> = {
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Ongoing: "bg-blue-50 text-blue-700 border-blue-200",
  Upcoming: "bg-amber-50 text-amber-700 border-amber-200",
};

/**
 * Projects section with category filters, search input, and pagination.
 */
export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.province.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleFilterChange = (cat: "All" | ProjectCategory) => {
    setActiveCategory(cat);
    setPage(1);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <section
      id="projects"
      className="section-padding bg-slate-50"
      aria-labelledby="projects-heading"
    >
      <div className="container-xl">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="eyebrow mb-4">Our Portfolio</p>
          <h2 id="projects-heading" className="section-heading mb-4">
            Projects That Define Cities
          </h2>
          <p className="section-subheading mx-auto text-center">
            Explore our portfolio of master plans, housing schemes, industrial estates, and
            government-commissioned planning studies across Pakistan.
          </p>
        </div>

        {/* Filters + Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-10 items-center justify-between">
          {/* Category filters */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => handleFilterChange(cat)}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-sm border transition-all duration-200",
                  activeCategory === cat
                    ? "bg-navy-900 text-white border-navy-900"
                    : "bg-white text-slate-600 border-slate-200 hover:border-navy-900 hover:text-navy-900"
                )}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search projects or cities…"
              value={search}
              onChange={handleSearch}
              className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-sm bg-white
                         focus:outline-none focus:border-navy-900 transition-colors"
              aria-label="Search projects"
            />
          </div>
        </div>

        {/* Results count */}
        <p className="text-xs text-slate-400 mb-6" aria-live="polite">
          Showing {paginated.length} of {filtered.length} project{filtered.length !== 1 ? "s" : ""}
        </p>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[400px]">
          <AnimatePresence mode="wait">
            {paginated.length > 0 ? (
              paginated.map((project, i) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ delay: i * 0.05, duration: 0.35 }}
                  className="bg-white rounded-sm border border-slate-100 overflow-hidden group
                             hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col"
                  aria-labelledby={`proj-${project.id}`}
                >
                  {/* Thumbnail */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={project.thumbnail}
                      alt={`${project.name} – ${project.location}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Status badge */}
                    <span
                      className={cn(
                        "absolute top-3 right-3 text-[11px] font-semibold px-2.5 py-1 rounded-sm border",
                        STATUS_COLORS[project.status]
                      )}
                    >
                      {project.status}
                    </span>
                    {/* Category badge */}
                    <span className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-sm bg-navy-900/80 text-white backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <h3
                      id={`proj-${project.id}`}
                      className="font-manrope font-bold text-navy-900 mb-2 text-[15px] leading-snug group-hover:text-emerald-600 transition-colors"
                    >
                      {project.name}
                    </h3>

                    <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                      <span className="flex items-center gap-1">
                        <MapPin size={11} aria-hidden="true" />
                        {project.city}, {project.province}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={11} aria-hidden="true" />
                        {project.completionDate}
                      </span>
                    </div>

                    <p className="text-sm text-slate-500 leading-relaxed mb-4 flex-1 line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                      <span className="text-xs text-slate-400 font-medium">{project.area}</span>
                      <Link
                        href={`/projects/${project.id}`}
                        className="btn-ghost text-xs"
                        aria-label={`View details for ${project.name}`}
                      >
                        View Project
                        <ArrowRight size={12} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-20 text-slate-400"
              >
                <p className="text-lg font-medium mb-2">No projects found</p>
                <p className="text-sm">Try adjusting your filter or search term.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10" role="navigation" aria-label="Project pagination">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="w-9 h-9 flex items-center justify-center rounded-sm border border-slate-200 text-slate-600
                         hover:border-navy-900 hover:text-navy-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous page"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={cn(
                  "w-9 h-9 flex items-center justify-center rounded-sm border text-sm font-medium transition-colors",
                  p === page
                    ? "bg-navy-900 text-white border-navy-900"
                    : "border-slate-200 text-slate-600 hover:border-navy-900 hover:text-navy-900"
                )}
                aria-label={`Page ${p}`}
                aria-current={p === page ? "page" : undefined}
              >
                {p}
              </button>
            ))}

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="w-9 h-9 flex items-center justify-center rounded-sm border border-slate-200 text-slate-600
                         hover:border-navy-900 hover:text-navy-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Next page"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        )}

        {/* View all CTA */}
        <div className="text-center mt-8">
          <Link href="/projects" className="btn-primary">
            View Full Portfolio
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
