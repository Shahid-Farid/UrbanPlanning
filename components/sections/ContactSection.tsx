"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import type { ContactFormData } from "@/types";
import { cn } from "@/lib/utils";

const SUBJECTS = [
  "Urban / Master Planning",
  "Housing Scheme Approval",
  "LOP Approval",
  "GIS Mapping",
  "Infrastructure Engineering",
  "Feasibility Study",
  "Environmental Assessment",
  "General Enquiry",
];

const INITIAL_FORM: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  subject: "",
  message: "",
};

type FormStatus = "idle" | "submitting" | "success" | "error";

/**
 * Two-column contact section — form left, info + map right.
 */
export default function ContactSection() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.1 });
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  /* ── Validation ──────────────────────────────────────────────── */
  const validate = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};
    if (!form.name.trim()) newErrors.name = "Full name is required.";
    if (!form.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) newErrors.phone = "Phone number is required.";
    if (!form.subject) newErrors.subject = "Please select a subject.";
    if (!form.message.trim() || form.message.length < 20) {
      newErrors.message = "Message must be at least 20 characters.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");
    setForm(INITIAL_FORM);
  };

  /* ── Field helper ────────────────────────────────────────────── */
  const Field = ({
    label,
    name,
    type = "text",
    required = false,
    placeholder,
  }: {
    label: string;
    name: keyof ContactFormData;
    type?: string;
    required?: boolean;
    placeholder?: string;
  }) => (
    <div>
      <label htmlFor={name} className="block text-xs font-semibold text-navy-900 mb-1.5">
        {label} {required && <span className="text-red-500" aria-hidden="true">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={form[name]}
        onChange={handleChange}
        placeholder={placeholder}
        required={required}
        aria-required={required}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
        className={cn(
          "w-full px-4 py-3 text-sm border rounded-sm bg-white transition-colors focus:outline-none focus:ring-1",
          errors[name]
            ? "border-red-400 focus:border-red-400 focus:ring-red-400"
            : "border-slate-200 focus:border-navy-900 focus:ring-navy-900"
        )}
      />
      {errors[name] && (
        <p id={`${name}-error`} className="flex items-center gap-1 text-xs text-red-500 mt-1" role="alert">
          <AlertCircle size={11} aria-hidden="true" />
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <section
      id="contact"
      className="section-padding bg-white"
      aria-labelledby="contact-heading"
    >
      <div className="container-xl">
        <div className="text-center mb-14">
          <p className="eyebrow mb-4">Get In Touch</p>
          <h2 id="contact-heading" className="section-heading mb-4">
            Start a Conversation
          </h2>
          <p className="section-subheading mx-auto text-center">
            Tell us about your project. Our team will respond within one business day.
          </p>
        </div>

        <div ref={ref} className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* ── Form ──────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-5">
                  <CheckCircle className="text-emerald-500" size={32} aria-hidden="true" />
                </div>
                <h3 className="font-manrope font-bold text-navy-900 text-xl mb-3">
                  Message Received
                </h3>
                <p className="text-slate-500 text-sm max-w-md leading-relaxed mb-6">
                  Thank you for reaching out. A member of our team will contact you within one
                  business day to discuss your project requirements.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="btn-secondary"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
                className="space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Full Name" name="name" required placeholder="Engr. Ahmed Ali" />
                  <Field label="Email Address" name="email" type="email" required placeholder="ahmed@company.pk" />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Phone Number" name="phone" type="tel" required placeholder="+92-300-0000000" />
                  <Field label="Company / Organisation" name="company" placeholder="Your company name" />
                </div>

                {/* Subject select */}
                <div>
                  <label htmlFor="subject" className="block text-xs font-semibold text-navy-900 mb-1.5">
                    Subject <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    aria-invalid={!!errors.subject}
                    className={cn(
                      "w-full px-4 py-3 text-sm border rounded-sm bg-white transition-colors focus:outline-none focus:ring-1",
                      errors.subject
                        ? "border-red-400 focus:border-red-400 focus:ring-red-400"
                        : "border-slate-200 focus:border-navy-900 focus:ring-navy-900"
                    )}
                  >
                    <option value="">Select a service area…</option>
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.subject && (
                    <p className="flex items-center gap-1 text-xs text-red-500 mt-1" role="alert">
                      <AlertCircle size={11} aria-hidden="true" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-navy-900 mb-1.5">
                    Project Description <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    rows={5}
                    placeholder="Briefly describe your project — location, scope, area (in acres/kanals), and any regulatory history…"
                    className={cn(
                      "w-full px-4 py-3 text-sm border rounded-sm bg-white resize-none transition-colors focus:outline-none focus:ring-1",
                      errors.message
                        ? "border-red-400 focus:border-red-400 focus:ring-red-400"
                        : "border-slate-200 focus:border-navy-900 focus:ring-navy-900"
                    )}
                  />
                  {errors.message && (
                    <p className="flex items-center gap-1 text-xs text-red-500 mt-1" role="alert">
                      <AlertCircle size={11} aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-primary w-full sm:w-auto justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={15} aria-hidden="true" />
                    </>
                  )}
                </button>

                <p className="text-xs text-slate-400">
                  By submitting this form you agree to our{" "}
                  <a href="/privacy-policy" className="underline hover:text-navy-900">Privacy Policy</a>.
                  We never share your information with third parties.
                </p>
              </form>
            )}
          </motion.div>

          {/* ── Contact info + map ─────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Info cards */}
            <div className="space-y-4">
              {[
                {
                  icon: MapPin,
                  title: "Visit Our Office",
                  lines: [
                    "4th Floor, Packages Mall Business Tower",
                    "Main Boulevard, Lahore — 54792",
                  ],
                },
                {
                  icon: Phone,
                  title: "Call Us",
                  lines: ["+92-42-3576-1234 (Landline)", "+92-300-1234567 (WhatsApp)"],
                },
                {
                  icon: Mail,
                  title: "Email Us",
                  lines: ["info@cityaxis.pk", "projects@cityaxis.pk"],
                },
                {
                  icon: Clock,
                  title: "Office Hours",
                  lines: ["Mon – Fri: 9:00 AM – 6:00 PM", "Saturday: 10:00 AM – 2:00 PM"],
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 p-5 bg-slate-50 rounded-sm border border-slate-100">
                  <div className="w-10 h-10 bg-navy-900 rounded-sm flex items-center justify-center shrink-0">
                    <item.icon size={17} className="text-emerald-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-manrope font-bold text-navy-900 text-sm mb-1">{item.title}</p>
                    {item.lines.map((line) => (
                      <p key={line} className="text-sm text-slate-500">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div
              className="w-full h-52 bg-slate-100 rounded-sm border border-slate-200 flex items-center justify-center relative overflow-hidden"
              role="img"
              aria-label="Map showing CityAxis office location in Lahore"
            >
              <div className="text-center">
                <MapPin size={28} className="text-navy-300 mx-auto mb-2" aria-hidden="true" />
                <p className="text-sm text-slate-400 font-medium">Packages Mall Business Tower</p>
                <p className="text-xs text-slate-400">Main Boulevard, Lahore</p>
                <a
                  href="https://maps.google.com/?q=Packages+Mall+Lahore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-xs text-emerald-600 font-semibold hover:text-emerald-700 underline"
                >
                  Open in Google Maps →
                </a>
              </div>
              {/* Decorative grid */}
              <div
                className="absolute inset-0 opacity-20"
                aria-hidden="true"
                style={{
                  backgroundImage:
                    "linear-gradient(#9BA3AF 1px, transparent 1px), linear-gradient(90deg, #9BA3AF 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />
            </div>

            {/* Other offices */}
            <div className="p-5 border border-slate-100 rounded-sm">
              <p className="font-manrope font-bold text-navy-900 text-sm mb-3">Regional Offices</p>
              <div className="space-y-2 text-sm text-slate-500">
                <p className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  Islamabad — F-7 Markaz
                </p>
                <p className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  Faisalabad — Susan Road
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
