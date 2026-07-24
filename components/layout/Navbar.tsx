"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

// const NAV_ITEMS: NavItem[] = [
//   { label: "About", href: "/about" },
//   {
//     label: "Services",
//     href: "/services",
//     children: [
//       { label: "Urban Planning", href: "/services/urban-planning" },
//       { label: "Regional Planning", href: "/services/regional-planning" },
//       { label: "Housing Schemes", href: "/services/housing-scheme" },
//       { label: "Master Layout Design", href: "/services/master-layout" },
//       { label: "LOP Approvals", href: "/services/lop-approvals" },
//       { label: "GIS Mapping", href: "/services/gis-mapping" },
//       { label: "Infrastructure Engineering", href: "/services/infrastructure-engineering" },
//       { label: "Feasibility Studies", href: "/services/feasibility-studies" },
//     ],
//   },
//   { label: "Projects", href: "/projects" },
//   { label: "Team", href: "/team" },
//   { label: "Blog", href: "/blog" },
//   { label: "Contact", href: "/contact" },
// ];


const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Team", href: "#team" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];


/**
 * Sticky navigation bar.
 * – Transparent over hero, transitions to solid white on scroll.
 * – Desktop: horizontal links with dropdown mega-menu.
 * – Mobile: full-screen drawer.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 60);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isLight = scrolled || mobileOpen;

  return (
    <>
      <header
        role="banner"
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          isLight
            ? "bg-white/98 backdrop-blur-sm border-b border-slate-100 shadow-sm"
            : "bg-transparent"
        )}
      >
        <nav
          className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between h-18"
          aria-label="Main navigation"
        >
          {/* ── Logo ─────────────────────────────────────────────────── */}
          <Link href="/" className="flex items-center gap-3 group" aria-label="CityAxis – Home">
            <div className="flex items-center justify-center w-9 h-9 bg-navy-900 rounded-sm">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <rect x="2" y="8" width="4" height="10" fill="#22c589" />
                <rect x="8" y="4" width="4" height="14" fill="white" />
                <rect x="14" y="1" width="4" height="17" fill="white" opacity="0.6" />
              </svg>
            </div>
            <div>
              <span
                className={cn(
                  "font-manrope font-bold text-lg leading-none tracking-tight transition-colors duration-300",
                  isLight ? "text-navy-900" : "text-white"
                )}
              >
                City Planners <span className="text-emerald-500">&</span> Developers
              </span>
              <p
                className={cn(
                  "text-[10px] tracking-[0.14em] uppercase leading-none mt-0.5 transition-colors duration-300",
                  isLight ? "text-slate-400" : "text-white/60"
                )}
              >
                Urban Planning
              </p>
            </div>
          </Link>

          {/* ── Desktop Navigation ────────────────────────────────────── */}
          <ul className="hidden lg:flex items-center gap-1" role="list">
            {NAV_ITEMS.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-sm transition-colors duration-200",
                    isLight
                      ? "text-slate-600 hover:text-navy-900 hover:bg-slate-50"
                      : "text-white/85 hover:text-white hover:bg-white/10"
                  )}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown
                      size={14}
                      className={cn(
                        "transition-transform duration-200",
                        activeDropdown === item.label && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  )}
                </Link>

                {/* Dropdown menu */}
                {item.children && (
                  <AnimatePresence>
                    {activeDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-0 mt-1 w-64 bg-white border border-slate-100 rounded-sm shadow-xl py-2"
                        role="menu"
                        aria-label={`${item.label} submenu`}
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            role="menuitem"
                            className="flex items-center justify-between px-5 py-2.5 text-sm text-slate-600 hover:text-navy-900 hover:bg-slate-50 transition-colors group"
                          >
                            {child.label}
                            <ArrowRight
                              size={12}
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                              aria-hidden="true"
                            />
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </li>
            ))}
          </ul>

          {/* ── CTA + Mobile Toggle ───────────────────────────────────── */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className={cn(
                "hidden lg:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-sm transition-all duration-200",
                isLight
                  ? "bg-navy-900 text-white hover:bg-navy-800"
                  : "bg-white text-navy-900 hover:bg-white/90"
              )}
            >
              Request Consultation
              <ArrowRight size={14} aria-hidden="true" />
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                "lg:hidden p-2 rounded-sm transition-colors",
                isLight ? "text-navy-900 hover:bg-slate-100" : "text-white hover:bg-white/10"
              )}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile Drawer ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 z-40 bg-white flex flex-col pt-18 overflow-y-auto"
            aria-modal="true"
            role="dialog"
            aria-label="Mobile navigation"
          >
            <nav className="flex-1 px-5 py-8">
              <ul className="space-y-1" role="list">
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-4 text-xl font-manrope font-semibold text-navy-900 border-b border-slate-100 hover:text-emerald-600 transition-colors"
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <ul className="pl-4 mt-1 space-y-1">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={() => setMobileOpen(false)}
                              className="block py-2 text-sm text-slate-500 hover:text-navy-900 transition-colors"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </ul>

              <div className="mt-10">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full justify-center"
                >
                  Request Consultation
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-100 space-y-1 text-sm text-slate-400">
                <p>+92-42-3576-1234</p>
                <p>info@cityaxis.pk</p>
                <p>4th Floor, Packages Mall Business Tower, Lahore</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
