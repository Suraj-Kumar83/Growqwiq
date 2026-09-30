import type { Metadata } from "next";

import WebsiteMaintenanceHero from "@/components/services/WebsiteMaintenanceHero";
import WebsiteMaintenanceTrustBar from "@/components/services/WebsiteMaintenanceTrustBar";
import WebsiteMaintenanceWhatWeHandle from "@/components/services/WebsiteMaintenanceWhatWeHandle";
import WebsiteMaintenanceImprovements from "@/components/services/WebsiteMaintenanceImprovements";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Website Maintenance Services | Growqwiq",

  description:
    "Keep your website secure, updated and performing smoothly with ongoing website maintenance and improvement services from Growqwiq.",

  alternates: {
    canonical: "https://growqwiq.com/services/website-maintenance",
  },

  openGraph: {
    title: "Website Maintenance Services | Growqwiq",
    description:
      "Keep your website secure, updated and performing smoothly with ongoing website maintenance and improvement services from Growqwiq.",
    url: "https://growqwiq.com/services/website-maintenance",
    siteName: "Growqwiq",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Website Maintenance Services | Growqwiq",
    description:
      "Keep your website secure, updated and performing smoothly with ongoing website maintenance and improvement services from Growqwiq.",
  },
};

export default function WebsiteMaintenancePage() {
  return (
    <main>
      {/* Breadcrumb */}
      <section className="container service-page-breadcrumbs">
        <Breadcrumbs
          items={[
            {
              label: "Website Maintenance Services",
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
              name: "Website Maintenance Services",
              url: "https://growqwiq.com/services/website-maintenance",
            },
          ]}
        />
      </section>

      {/* 01 — Website Maintenance Hero */}
      <WebsiteMaintenanceHero />

      {/* 02 — Trust & Experience */}
      <WebsiteMaintenanceTrustBar />

      {/* 03 — What We Handle */}
      <WebsiteMaintenanceWhatWeHandle />

      {/* 04 — Continuous Improvements */}
      <WebsiteMaintenanceImprovements />
    </main>
  );
}