import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ClientsSection from "@/components/sections/ClientsSection";
import AboutSection from "@/components/sections/AboutSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import StatisticsSection from "@/components/sections/StatisticsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ProcessSection from "@/components/sections/ProcessSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import AwardsSection from "@/components/sections/AwardsSection";
import TechnologySection from "@/components/sections/TechnologySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import TeamSection from "@/components/sections/TeamSection";
import FAQSection from "@/components/sections/FAQSection";
import BlogSection from "@/components/sections/BlogSection";
import CTABannerSection from "@/components/sections/CTABannerSection";
import ContactSection from "@/components/sections/ContactSection";

/**
 * CityAxis homepage — server component that composes all page sections.
 * Client-side interactivity is isolated to leaf components marked "use client".
 */
export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="main-content">
        {/* 1. Hero — full viewport with CTA and stats */}
        <HeroSection />

        {/* 2. Client / Partner logo strip */}
        <ClientsSection />

        {/* 3. About — company story, mission, vision, timeline */}
        <AboutSection />

        {/* 4. Why Choose Us — professional differentiators */}
        <WhyChooseUsSection />

        {/* 5. Services — full service grid */}
        <ServicesSection />

        {/* 6. Statistics — animated counters on navy background */}
        <StatisticsSection />

        {/* 7. Projects — filterable portfolio with pagination */}
        <ProjectsSection />

        {/* 8. Process — six-step methodology timeline */}
        <ProcessSection />

        {/* 9. Industries We Serve */}
        <IndustriesSection />

        {/* 10. Awards & Certifications */}
        <AwardsSection />

        {/* 11. Technology Stack */}
        <TechnologySection />

        {/* 12. Testimonials — carousel */}
        <TestimonialsSection />

        {/* 13. Leadership Team */}
        <TeamSection />

        {/* 14. FAQ — accordion with category filter */}
        <FAQSection />

        {/* 15. Blog — latest three articles */}
        <BlogSection />

        {/* 16. CTA Banner — full-width conversion prompt */}
        <CTABannerSection />

        {/* 17. Contact — form + office info */}
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
