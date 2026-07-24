import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "CityAxis | Urban Planning & Engineering Consultancy",
    template: "%s | CityAxis",
  },
  description:
    "Pakistan's premier urban planning and engineering consultancy. Expert master planning, housing scheme approvals, GIS mapping, infrastructure engineering, and feasibility studies across Punjab, KPK, and Sindh.",
  keywords: [
    "urban planning Pakistan",
    "housing scheme approval LDA",
    "master plan design",
    "LOP approval",
    "GIS mapping Pakistan",
    "feasibility study Lahore",
    "infrastructure engineering",
    "town planning consultancy",
  ],
  authors: [{ name: "CityAxis Urban Planning Consultants" }],
  creator: "CityAxis",
  publisher: "CityAxis Urban Planning Consultants (Pvt.) Ltd.",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "https://cityaxis.pk",
    siteName: "CityAxis",
    title: "CityAxis | Urban Planning & Engineering Consultancy",
    description:
      "Pakistan's premier urban planning and engineering consultancy with 20+ years of experience.",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "CityAxis" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CityAxis | Urban Planning & Engineering Consultancy",
    description: "Pakistan's premier urban planning consultancy.",
    images: ["/images/og-image.jpg"],
    creator: "@cityaxispk",
  },
  alternates: { canonical: "https://cityaxis.pk" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102A43",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts — loaded at runtime in production */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "CityAxis Urban Planning Consultants",
              description: "Pakistan's premier urban planning, engineering, and GIS consultancy.",
              url: "https://cityaxis.pk",
              telephone: "+92-42-35761234",
              address: {
                "@type": "PostalAddress",
                streetAddress: "4th Floor, Packages Mall Business Tower",
                addressLocality: "Lahore",
                addressRegion: "Punjab",
                postalCode: "54792",
                addressCountry: "PK",
              },
              sameAs: ["https://www.linkedin.com/company/cityaxispk"],
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
