import type { Metadata } from "next";

import SocialMediaHero from "@/components/services/SocialMediaHero";
import SocialMediaOfferings from "@/components/services/SocialMediaOfferings";
import UniqueSeriesCaseStudyOverview from "@/components/services/UniqueSeriesCaseStudyOverview";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Social Media Management Services | Growqwiq",

  description:
    "Build a stronger social presence with social media management, content strategy and digital growth services tailored to your brand.",

  alternates: {
    canonical: "https://growqwiq.com/services/social-media-management",
  },

  openGraph: {
    title: "Social Media Management Services | Growqwiq",
    description:
      "Build a stronger social presence with social media management, content strategy and digital growth services tailored to your brand.",
    url: "https://growqwiq.com/services/social-media-management",
    siteName: "Growqwiq",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Social Media Management Services | Growqwiq",
    description:
      "Build a stronger social presence with social media management, content strategy and digital growth services tailored to your brand.",
  },
};

export default function SocialMediaManagementPage() {
  return (
    <main>
      {/* Breadcrumb */}
      <section className="container service-page-breadcrumbs">
        <Breadcrumbs
          items={[
            {
              label: "Social Media Management",
            },
          ]}
        />

        <BreadcrumbSchema
          items={[
            {
              name: "Home",
              url: "https://growqwiq.com/",
            },
            {
              name: "Social Media Management",
              url: "https://growqwiq.com/services/social-media-management",
            },
          ]}
        />
      </section>

      {/* 01 — Social Media Hero */}
      <SocialMediaHero />

      {/* 02 — Social Media Offerings */}
      <SocialMediaOfferings />

      {/* 03 — Client Case Study */}
      <UniqueSeriesCaseStudyOverview />
    </main>
  );
}