import type { Metadata } from "next";

import Technology from "@/components/sections/Technology";
import WebsiteDevelopmentHero from "@/components/services/WebsiteDevelopmentHero";
import WebsiteTrustBar from "@/components/services/WebsiteTrustBar";
import WebsiteTypes from "@/components/services/WebsiteTypes";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Web Development Services | Growqwiq",

  description:
    "Growqwiq builds fast, modern and scalable websites designed around your business goals, user experience, performance and long-term growth.",

  alternates: {
    canonical: "https://growqwiq.com/services/website-design-development",
  },

  openGraph: {
    title: "Web Development Services | Growqwiq",
    description:
      "Growqwiq builds fast, modern and scalable websites designed around your business goals, user experience, performance and long-term growth.",
    url: "https://growqwiq.com/services/website-design-development",
    siteName: "Growqwiq",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Web Development Services | Growqwiq",
    description:
      "Growqwiq builds fast, modern and scalable websites designed around your business goals, user experience, performance and long-term growth.",
  },
};

export default function WebsiteDesignDevelopmentPage() {
  return (
    <main>
      {/* Breadcrumb */}
      <section className="container service-page-breadcrumbs">
        <Breadcrumbs
          items={[
            {
              label: "Web Development Services",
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
              name: "Web Development Services",
              url: "https://growqwiq.com/services/website-design-development",
            },
          ]}
        />
      </section>

      {/* 01 — Website Development Hero */}
      <WebsiteDevelopmentHero />

      {/* 02 — Trust & Experience */}
      <WebsiteTrustBar />

      {/* 03 — Website Types */}
      <WebsiteTypes />

      {/* 04 — Technology & Platforms */}
      <Technology />
    </main>
  );
}