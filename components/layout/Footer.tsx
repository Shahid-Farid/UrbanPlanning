"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Linkedin, Twitter, Facebook, Youtube, ArrowRight } from "lucide-react";

const QUICK_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/team" },
  { label: "Projects", href: "/projects" },
  { label: "Blog & Insights", href: "/blog" },
  { label: "Awards & Certifications", href: "/about#awards" },
  { label: "Contact", href: "/contact" },
];

const SERVICE_LINKS = [
  { label: "Urban Planning", href: "/services/urban-planning" },
  { label: "Housing Scheme Planning", href: "/services/housing-scheme" },
  { label: "LOP Approvals", href: "/services/lop-approvals" },
  { label: "GIS Mapping", href: "/services/gis-mapping" },
  { label: "Infrastructure Engineering", href: "/services/infrastructure-engineering" },
  { label: "Feasibility Studies", href: "/services/feasibility-studies" },
  { label: "Environmental Planning", href: "/services/environmental-planning" },
  { label: "Traffic Impact Analysis", href: "/services/traffic-impact" },
];

/**
 * Multi-column professional footer with quick links, services, contact info, and social.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white" role="contentinfo">
      {/* ── Newsletter banner ───────────────────────────────────────────── */}
      <div className="bg-navy-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-manrope font-bold text-xl text-white">
              Subscribe to Planning Insights
            </h3>
            <p className="text-white/55 text-sm mt-1">
              Expert analysis on urban development, regulations, and market trends in Pakistan.
            </p>
          </div>
          <form
            className="flex gap-2 w-full md:w-auto"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Newsletter subscription"
          >
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 md:w-72 px-4 py-3 bg-white/10 border border-white/20 rounded-sm text-sm text-white placeholder-white/40
                         focus:outline-none focus:border-emerald-500 transition-colors"
              aria-label="Email address for newsletter"
            />
            <button
              type="submit"
              className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-sm transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* ── Main columns ────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Column 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5" aria-label="CityAxis home">
              <div className="flex items-center justify-center w-9 h-9 bg-navy-800 border border-white/10 rounded-sm">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <rect x="2" y="8" width="4" height="10" fill="#22c589" />
                  <rect x="8" y="4" width="4" height="14" fill="white" />
                  <rect x="14" y="1" width="4" height="17" fill="white" opacity="0.5" />
                </svg>
              </div>
              <span className="font-manrope font-bold text-xl text-white">
                City<span className="text-emerald-400">Axis</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Pakistan&apos;s premier urban planning and engineering consultancy. Delivering precision,
              compliance, and vision to every development project since 2020.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Linkedin, label: "LinkedIn", href: "#" },
                { icon: Twitter, label: "Twitter / X", href: "#" },
                { icon: Facebook, label: "Facebook", href: "#" },
                { icon: Youtube, label: "YouTube", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center bg-white/8 border border-white/10 rounded-sm
                             hover:bg-emerald-600 hover:border-emerald-600 transition-colors"
                >
                  <Icon size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-manrope font-semibold text-sm tracking-widest uppercase text-white/40 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3" role="list">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-1.5 text-sm text-white/55 hover:text-emerald-400 transition-colors group"
                  >
                    <ArrowRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all"
                      aria-hidden="true"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="font-manrope font-semibold text-sm tracking-widest uppercase text-white/40 mb-6">
              Services
            </h4>
            <ul className="space-y-3" role="list">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-1.5 text-sm text-white/55 hover:text-emerald-400 transition-colors group"
                  >
                    <ArrowRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all"
                      aria-hidden="true"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-manrope font-semibold text-sm tracking-widest uppercase text-white/40 mb-6">
              Get in Touch
            </h4>
            <ul className="space-y-4" role="list">
              <li className="flex gap-3">
                <MapPin size={16} className="text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-sm text-white/55 leading-relaxed">
                  1st Floor, Gulberg Trade Center,<br />
                  GLC-01, Business Park, Gulberg Greens, Islamabad
                </span>
              </li>
              <li className="flex gap-3">
                <Phone size={16} className="text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                <div className="text-sm text-white/55">
                  <a href="tel:+924235761234" className="hover:text-emerald-400 transition-colors block">
                    +92 3424949098
                  </a>
                  <a href="tel:+923001234567" className="hover:text-emerald-400 transition-colors block">
                    +92 3074993188
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href="mailto:info@cityaxis.pk"
                  className="text-sm text-white/55 hover:text-emerald-400 transition-colors"
                >
                  info@cityaxis.pk
                </a>
              </li>
              <li className="flex gap-3">
                <Clock size={16} className="text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                <div className="text-sm text-white/55">
                  <p>Mon – Fri: 9:00 AM – 6:00 PM</p>
                  <p>Saturday: 10:00 AM – 2:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ──────────────────────────────────────────────────── */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <p>
            © {currentYear} CityAxis Urban Planning Consultants (Pvt.) Ltd. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-white/60 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white/60 transition-colors">
              Terms of Service
            </Link>
            <span>PEC Reg. No. EP/CIVIL/00234</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
