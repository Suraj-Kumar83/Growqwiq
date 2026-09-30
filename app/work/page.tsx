import type { Metadata } from "next";

import WorkDone from "@/components/work/WorkDone";
import WorkHero from "@/components/work/WorkHero";
import WorkSocialMedia from "@/components/work/WorkSocialMedia";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Our Work | Websites, E-commerce & Digital Projects | Growqwiq",

  description:
    "Explore selected websites, e-commerce experiences and digital projects designed and developed by Growqwiq for businesses, institutions and growing brands.",

  alternates: {
    canonical: "https://growqwiq.com/work",
  },

  openGraph: {
    title: "Our Work | Websites, E-commerce & Digital Projects | Growqwiq",
    description:
      "Explore selected websites, e-commerce experiences and digital projects designed and developed by Growqwiq for businesses, institutions and growing brands.",
    url: "https://growqwiq.com/work",
    siteName: "Growqwiq",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Our Work | Websites, E-commerce & Digital Projects | Growqwiq",
    description:
      "Explore selected websites, e-commerce experiences and digital projects designed and developed by Growqwiq for businesses, institutions and growing brands.",
  },
};

export default function WorkPage() {
  return (
    <main>
      {/* Breadcrumb */}
      <section className="container page-breadcrumbs">
        <Breadcrumbs
          items={[
            {
              label: "Our Work",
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
              name: "Our Work",
              url: "https://growqwiq.com/work",
            },
          ]}
        />
      </section>

      {/* 01 — Work Hero */}
      <WorkHero />

      {/* 02 — Selected Work */}
      <WorkDone />

      {/* 03 — Social Media Work */}
      <WorkSocialMedia />
    </main>
  );
}