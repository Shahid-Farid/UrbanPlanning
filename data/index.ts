import type { Stat, Testimonial, TeamMember, FAQItem, BlogPost, Award, ProcessStep, Client } from "@/types";

// ─── Statistics ────────────────────────────────────────────────────────────────

export const stats: Stat[] = [
  {
    id: "projects",
    value: 75,
    suffix: "+",
    label: "Projects Delivered",
    description: "Across residential, commercial, industrial, and government sectors",
  },
  {
    id: "cities",
    value: 18,
    suffix: "+",
    label: "Cities Planned",
    description: "From Karachi to Peshawar across all four provinces",
  },
  {
    id: "reports",
    value: 250,
    suffix: "+",
    label: "Planning Reports",
    description: "Technical reports, EIAs, and feasibility studies",
  },
  {
    id: "sqft",
    value: 15,
    suffix: "M+",
    label: "Sq. Ft. Planned",
    description: "Total land area planned and approved since inception",
  },
  {
    id: "years",
    value: 20,
    suffix: "+",
    label: "Years Experience",
    description: "Serving Pakistan's real estate and development sector",
  },
  {
    id: "clients",
    value: 120,
    suffix: "+",
    label: "Satisfied Clients",
    description: "Government bodies, private developers, and international investors",
  },
];

// ─── Testimonials ──────────────────────────────────────────────────────────────

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "CityAxis delivered our master layout plan in record time with exceptional technical accuracy. Their knowledge of LDA regulations is unmatched — the approval process was seamless. I would not consider any other consultancy for our future projects.",
    name: "Engr. Tariq Mehmood",
    designation: "Chief Executive Officer",
    company: "Gulberg Developers (Pvt.) Ltd.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "We commissioned CityAxis for the Sahiwal Smart City Framework, and they exceeded every expectation. Their GIS team produced the most comprehensive spatial dataset our department has ever received. Truly a world-class consultancy.",
    name: "Syed Kamran Ali",
    designation: "Deputy Director, P&D",
    company: "Government of Punjab",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "The feasibility study they prepared for our Sialkot Airport City project was instrumental in securing institutional financing. The analysis was thorough, conservative, and held up under the scrutiny of our bank's due diligence team.",
    name: "Ch. Imtiaz Ahmad",
    designation: "Managing Director",
    company: "Sialkot Industrial Estates",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    rating: 5,
  },
  {
    id: "t4",
    quote:
      "From initial site survey to final NOC, the CityAxis team managed our housing scheme approval process professionally and transparently. Their 20-year track record with regulatory authorities saved us significant time and cost.",
    name: "Asma Javed",
    designation: "Director Projects",
    company: "Grand Canal Developers",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    rating: 5,
  },
];

// ─── Team ─────────────────────────────────────────────────────────────────────

export const team: TeamMember[] = [
  {
    id: "md",
    name: "Ar. Khalid Hussain",
    designation: "Managing Director & Principal Planner",
    qualifications: "M.Sc. Urban Planning, University of Birmingham | PEC Registered",
    experience: "25 Years",
    bio: "Khalid founded CityAxis in 2004 after a decade with the Punjab Urban Unit. He has overseen more than 40 master planning assignments and serves on the Pakistan Council of Architects and Town Planners advisory board.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80",
    specializations: ["Urban Master Planning", "Regulatory Compliance", "Policy Advisory"],
  },
  {
    id: "chief-planner",
    name: "Uzma Farooq",
    designation: "Chief Urban Planner",
    qualifications: "M.Phil. Urban & Regional Planning, UET Lahore | PCATP Fellow",
    experience: "18 Years",
    bio: "Uzma leads our urban planning practice, specialising in smart city integration and transit-oriented development. She has authored planning frameworks for six district governments across Punjab and KPK.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80",
    specializations: ["Smart City Planning", "TOD", "Housing Policy"],
  },
  {
    id: "senior-architect",
    name: "Ahsan Malik",
    designation: "Senior Architect & Site Planner",
    qualifications: "B.Arch, NCA Lahore | M.Sc. Urban Design, TU Delft",
    experience: "14 Years",
    bio: "Ahsan bridges architecture and urban planning, translating macro land use frameworks into buildable, liveable environments. His work has received recognition from the Aga Khan Award for Architecture jury.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80",
    specializations: ["Urban Design", "Mixed-Use Development", "Public Realm Planning"],
  },
  {
    id: "gis-specialist",
    name: "Dr. Sana Riaz",
    designation: "Head of GIS & Remote Sensing",
    qualifications: "Ph.D. Geospatial Sciences, NUST | ESRI Certified Professional",
    experience: "12 Years",
    bio: "Dr. Sana leads our geospatial practice, managing satellite imagery analysis, spatial database development, and web GIS deployments. She has delivered GIS projects for the UN-Habitat Pakistan programme.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80",
    specializations: ["GIS Analysis", "Remote Sensing", "Spatial Database Management"],
  },
];

// ─── FAQ ──────────────────────────────────────────────────────────────────────

export const faqs: FAQItem[] = [
  {
    id: "faq1",
    question: "How long does an LDA housing scheme approval typically take?",
    answer:
      "LDA approval timelines vary based on scheme size and completeness of documentation, but typically range from 6 to 18 months. CityAxis manages the entire process on your behalf, proactively resolving queries from the authority to minimise delays.",
    category: "Approvals",
  },
  {
    id: "faq2",
    question: "What documents are required to begin a housing scheme approval process?",
    answer:
      "Key documents include: ownership title documents (Fard/Registry), NOC from Revenue Department, topographic survey, layout plan, site plan, feasibility report, and environmental screening form. Our team provides a complete checklist tailored to your specific authority.",
    category: "Approvals",
  },
  {
    id: "faq3",
    question: "Do you work with government and public sector clients?",
    answer:
      "Yes. A significant portion of our portfolio consists of government-commissioned projects at the federal, provincial, and district level. We are fully compliant with PPRA procurement rules and have successfully executed projects for the Government of Punjab, KPK Development Authority, and multiple district administrations.",
    category: "Services",
  },
  {
    id: "faq4",
    question: "Can CityAxis assist with projects outside Punjab?",
    answer:
      "Absolutely. We have active project experience in KPK, Sindh, and Islamabad Capital Territory. Our team is familiar with regulatory frameworks across all major provinces, including KPDA, SDA, and CDA by-laws.",
    category: "Services",
  },
  {
    id: "faq5",
    question: "What GIS software does your team use?",
    answer:
      "Our GIS practice is built on ArcGIS Pro, ArcGIS Online, and QGIS, supplemented by Google Earth Engine for remote sensing analysis and Esri CityEngine for 3D urban modelling. We also develop custom web GIS dashboards using ArcGIS Experience Builder.",
    category: "Technology",
  },
  {
    id: "faq6",
    question: "How is your fee structure determined?",
    answer:
      "Our fees are determined based on project scope, area, complexity, and anticipated regulatory effort. We provide a detailed proposal and fee schedule after an initial consultation at no charge. All fee proposals are fixed and transparent — no hidden costs.",
    category: "Commercial",
  },
  {
    id: "faq7",
    question: "Do you provide construction supervision support?",
    answer:
      "Yes. In addition to planning and design services, we offer infrastructure engineering supervision, site inspection, and progress monitoring services to ensure development is executed in strict accordance with approved plans.",
    category: "Services",
  },
  {
    id: "faq8",
    question: "Is an Environmental Impact Assessment (EIA) mandatory for housing schemes?",
    answer:
      "For schemes above 200 kanals (25 acres), the Punjab Environmental Protection Act requires at minimum an Initial Environmental Examination (IEE). Larger industrial or mixed-use developments typically require a full EIA. We manage both in-house.",
    category: "Environment",
  },
];

// ─── Blog ─────────────────────────────────────────────────────────────────────

export const blogPosts: BlogPost[] = [
  {
    id: "blog1",
    title: "Smart Cities in Pakistan: Progress, Challenges, and the Road Ahead",
    excerpt:
      "Pakistan's smart city ambitions are growing — but translating vision into viable urban infrastructure requires more than technology. We examine the planning prerequisites that must come first.",
    category: "Urban Planning",
    date: "November 18, 2024",
    readTime: "8 min read",
    author: "Uzma Farooq",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80",
    slug: "smart-cities-pakistan-2024",
  },
  {
    id: "blog2",
    title: "Understanding LDA's New Housing Scheme Regulations: What Developers Need to Know",
    excerpt:
      "The Lahore Development Authority's revised housing scheme rules introduce stricter environmental and infrastructure requirements. Our regulatory experts break down the key changes.",
    category: "Regulatory",
    date: "October 5, 2024",
    readTime: "6 min read",
    author: "Ar. Khalid Hussain",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    slug: "lda-housing-scheme-regulations-2024",
  },
  {
    id: "blog3",
    title: "GIS as a Planning Tool: How Spatial Data is Transforming Development Decisions",
    excerpt:
      "Modern urban planning decisions can no longer rely on static surveys. We explore how GIS and satellite imagery are making Pakistan's planning practice more data-driven and accountable.",
    category: "Technology",
    date: "September 12, 2024",
    readTime: "5 min read",
    author: "Dr. Sana Riaz",
    image: "https://images.unsplash.com/photo-1614332287897-cdc485fa562d?w=800&q=80",
    slug: "gis-spatial-data-urban-planning",
  },
];

// ─── Awards ───────────────────────────────────────────────────────────────────

export const awards: Award[] = [
  {
    id: "a1",
    title: "Excellence in Urban Planning",
    body: "Pakistan Institute of Town Planners (PITP)",
    year: "2023",
    category: "Professional Excellence",
  },
  {
    id: "a2",
    title: "Best Housing Scheme Design – Punjab",
    body: "Lahore Development Authority",
    year: "2022",
    category: "Project Award",
  },
  {
    id: "a3",
    title: "Outstanding GIS Implementation Award",
    body: "ESRI Pakistan User Conference",
    year: "2022",
    category: "Technology",
  },
  {
    id: "a4",
    title: "Sustainable Development Recognition",
    body: "United Nations Development Programme – Pakistan",
    year: "2021",
    category: "Sustainability",
  },
  {
    id: "a5",
    title: "Regional Planning Award",
    body: "Pakistan Planning Commission",
    year: "2020",
    category: "Government Recognition",
  },
  {
    id: "a6",
    title: "ISO 9001:2015 Certified",
    body: "SGS Pakistan",
    year: "2019",
    category: "Certification",
  },
];

// ─── Process ──────────────────────────────────────────────────────────────────

export const processSteps: ProcessStep[] = [
  {
    id: "p1",
    step: 1,
    title: "Discovery & Briefing",
    description:
      "We begin every engagement with a structured briefing session to fully understand your vision, constraints, regulatory context, and commercial objectives.",
    duration: "1–2 Weeks",
    deliverables: ["Project brief", "Scope of work", "Fee proposal"],
  },
  {
    id: "p2",
    step: 2,
    title: "Survey & Data Collection",
    description:
      "Our survey teams conduct comprehensive topographic, cadastral, and land use surveys. Simultaneously, our GIS analysts compile existing spatial data and satellite imagery.",
    duration: "2–6 Weeks",
    deliverables: ["Topographic survey", "Boundary plan", "Existing land use map"],
  },
  {
    id: "p3",
    step: 3,
    title: "Analysis & Planning",
    description:
      "With full site intelligence in hand, our planners develop scheme options, conduct technical analyses, and prepare draft master plans for client review.",
    duration: "4–10 Weeks",
    deliverables: ["Draft master plan", "Technical analysis report", "Option comparison"],
  },
  {
    id: "p4",
    step: 4,
    title: "Regulatory Approval",
    description:
      "We submit complete application packages to the relevant authority — LDA, RDA, TMA, or KPDA — and manage all correspondence through to final approval.",
    duration: "8–24 Weeks",
    deliverables: ["Authority submissions", "NOCs", "Final approved layout"],
  },
  {
    id: "p5",
    step: 5,
    title: "Execution Support",
    description:
      "Post-approval, we provide infrastructure design, site demarcation, and engineering supervision to ensure the project is built precisely as planned.",
    duration: "Ongoing",
    deliverables: ["Infrastructure drawings", "Site supervision reports", "As-built surveys"],
  },
  {
    id: "p6",
    step: 6,
    title: "Handover & Closeout",
    description:
      "We compile comprehensive as-built documentation, GIS databases, and handover reports to support your ongoing operations team.",
    duration: "2–4 Weeks",
    deliverables: ["As-built plans", "GIS database", "Final project report"],
  },
];

// ─── Clients ──────────────────────────────────────────────────────────────────

export const clients: Client[] = [
  { id: "c1", name: "Lahore Development Authority", logo: "/images/clients/lda.svg", type: "Government" },
  { id: "c2", name: "Government of Punjab – P&D", logo: "/images/clients/punjab.svg", type: "Government" },
  { id: "c3", name: "FIEDMC", logo: "/images/clients/fiedmc.svg", type: "Government" },
  { id: "c4", name: "Bahria Town", logo: "/images/clients/bahria.svg", type: "Private" },
  { id: "c5", name: "DHA Lahore", logo: "/images/clients/dha.svg", type: "Private" },
  { id: "c6", name: "UN-Habitat Pakistan", logo: "/images/clients/unhabitat.svg", type: "International" },
  { id: "c7", name: "World Bank – Pakistan", logo: "/images/clients/worldbank.svg", type: "International" },
  { id: "c8", name: "KPDA", logo: "/images/clients/kpda.svg", type: "Government" },
];
