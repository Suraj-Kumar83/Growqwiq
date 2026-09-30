import type { Metadata } from "next";

import AboutBeliefs from "@/components/about/AboutBeliefs";
import AboutHero from "@/components/about/AboutHero";
import AboutWhoWeAre from "@/components/about/AboutWhoWeAre";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "About Growqwiq",
  description:
    "Learn about Growqwiq, a web development and digital growth agency building websites, e-commerce experiences and digital solutions for growing businesses.",
  alternates: {
    canonical: "https://growqwiq.com/about",
  },
  openGraph: {
    title: "About Growqwiq | Web Development & Digital Growth",
    description:
      "Learn about Growqwiq, a web development and digital growth agency building websites, e-commerce experiences and digital solutions for growing businesses.",
    url: "https://growqwiq.com/about",
    siteName: "Growqwiq",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Growqwiq | Web Development & Digital Growth",
    description:
      "Learn about Growqwiq, a web development and digital growth agency building websites, e-commerce experiences and digital solutions for growing businesses.",
  },
};

export default function AboutPage() {
  return (
    <main>
      {/* Breadcrumbs */}
      <section className="container">
        <Breadcrumbs
          items={[
            {
              label: "About",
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
              name: "About",
              url: "https://growqwiq.com/about",
            },
          ]}
        />
      </section>

      <AboutHero />
      <AboutWhoWeAre />
      <AboutBeliefs />
    </main>
  );
}