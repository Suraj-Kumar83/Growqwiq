import type { Metadata } from "next";

import SEOHero from "@/components/services/SEOHero";
import SEOFoundation from "@/components/services/SEOFoundation";
import SEOCTA from "@/components/services/SEOCTA";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "SEO Services for Growing Businesses | Growqwiq",

  description:
    "Improve your search visibility with practical SEO services from Growqwiq, including technical SEO, on-page optimization, content strategy and performance improvements.",

  alternates: {
    canonical: "https://growqwiq.com/services/seo",
  },

  openGraph: {
    title: "SEO Services for Growing Businesses | Growqwiq",
    description:
      "Improve your search visibility with practical SEO services from Growqwiq, including technical SEO, on-page optimization, content strategy and performance improvements.",
    url: "https://growqwiq.com/services/seo",
    siteName: "Growqwiq",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SEO Services for Growing Businesses | Growqwiq",
    description:
      "Improve your search visibility with practical SEO services from Growqwiq, including technical SEO, on-page optimization, content strategy and performance improvements.",
  },
};

export default function SEOPage() {
  return (
    <main>
      {/* Breadcrumb */}
      <section className="container service-page-breadcrumbs">
        <Breadcrumbs
          items={[
            {
              label: "SEO Services",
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
              name: "SEO Services",
              url: "https://growqwiq.com/services/seo",
            },
          ]}
        />
      </section>

      {/* 01 — SEO Hero */}
      <SEOHero />

      {/* 02 — SEO Foundation */}
      <SEOFoundation />

      {/* SEO CTA */}
      <SEOCTA />
    </main>
  );
}