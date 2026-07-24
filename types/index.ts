// ─── Core Domain Types ────────────────────────────────────────────────────────

export interface Service {
  id: string;
  icon: string; // lucide icon name
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  cta: string;
}

export interface Project {
  id: string;
  name: string;
  location: string;
  city: string;
  province: string;
  area: string;
  status: "Completed" | "Ongoing" | "Upcoming";
  completionDate: string;
  category: ProjectCategory;
  description: string;
  highlights: string[];
  thumbnail: string;
  client: string;
}

export type ProjectCategory =
  | "Housing"
  | "Commercial"
  | "Industrial"
  | "Government"
  | "Mixed Use";

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  designation: string;
  company: string;
  avatar: string;
  rating: number;
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  qualifications: string;
  experience: string;
  bio: string;
  image: string;
  linkedin?: string;
  specializations: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  slug: string;
}

export interface Award {
  id: string;
  title: string;
  body: string;
  year: string;
  category: string;
}

export interface ProcessStep {
  id: string;
  step: number;
  title: string;
  description: string;
  duration: string;
  deliverables: string[];
}

export interface Client {
  id: string;
  name: string;
  logo: string;
  type: "Government" | "Private" | "International";
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}
