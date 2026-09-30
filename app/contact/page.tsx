import type { Metadata } from "next";

import ContactHero from "@/components/contact/ContactHero";
import ProjectInquiryForm from "@/components/contact/ProjectInquiryForm";
import ContactServices from "@/components/contact/ContactServices";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import "@/components/contact/ProjectInquiry.css";

export const metadata: Metadata = {
  title: "Contact Growqwiq",
  description:
    "Get in touch with Growqwiq to discuss website development, e-commerce, SEO, social media management and other digital growth requirements.",
  alternates: {
    canonical: "https://growqwiq.com/contact",
  },
  openGraph: {
    title: "Contact Growqwiq | Start Your Digital Project",
    description:
      "Get in touch with Growqwiq to discuss website development, e-commerce, SEO, social media management and other digital growth requirements.",
    url: "https://growqwiq.com/contact",
    siteName: "Growqwiq",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Growqwiq | Start Your Digital Project",
    description:
      "Get in touch with Growqwiq to discuss website development, e-commerce, SEO, social media management and other digital growth requirements.",
  },
};

export default function ContactPage() {
  return (
    <main>
      {/* Breadcrumb */}
      <section className="container">
        <Breadcrumbs
          items={[
            {
              label: "Contact",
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
              name: "Contact",
              url: "https://growqwiq.com/contact",
            },
          ]}
        />
      </section>

      <ContactHero />

      <section
        className="contact-project-form-section"
        aria-labelledby="contact-project-title"
      >
        <div className="contact-project-form-container">
          <h2 id="contact-project-title" className="sr-only">
            Start a project with Growqwiq
          </h2>

          <ProjectInquiryForm />
        </div>
      </section>

      <ContactServices />
    </main>
  );
}