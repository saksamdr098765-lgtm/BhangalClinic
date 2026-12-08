import React from "react";
import PackagesHero from "./components/Hero";
import PackagesPage from "./components/Packages";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import TestGrid from "./components/TestGrid";
import { packagesSchema } from "@/schema/packagesSchema";
import SITE_CONFIG from "../SITE_CONFIG";

export const metadata = {
  title: "Health Packages | Full Body Checkup Plans",
  description:
    "Explore affordable health packages — full body checkups, diabetes care, thyroid & senior citizen screenings — at Bhangal Lab, Garhshankar.",
  keywords: [
    "Health Packages",
    "Full Body Checkup",
    "Preventive Health Checkup",
    "Blood Test Packages",
    "Executive Health Package",
    "Diabetes Package",
    "Thyroid Package",
    "Health Checkup Garhshankar",
    "Diagnostic Packages",
    "Pathology Lab Packages",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.url}/packages`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Health Packages | Bhangal Clinical Laboratories",
    description:
      "Browse comprehensive health checkup packages with home sample collection and accurate diagnostic reports.",
    url: `${SITE_CONFIG.url}/packages`,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "Health Packages",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Health Packages | Bhangal Clinical Laboratories",
    description:
      "Affordable preventive health checkup packages for every age group.",
    images: [SITE_CONFIG.ogImage],
  },
};

export default function Page() {
  return (
    <main>
      {packagesSchema.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}

      <PackagesHero />

      <PackagesPage />

      <TestGrid />

      <FAQ />

      <CTA />
    </main>
  );
}
