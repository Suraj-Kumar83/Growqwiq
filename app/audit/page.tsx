import type { Metadata } from "next";
import { Suspense } from "react";

import AuditForm from "@/components/audit/AuditForm";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import "./audit.css";

export const metadata: Metadata = {
  title: "Free Digital Audit",
  description:
    "Get a free digital audit from Growqwiq. Review your website or social media presence and discover practical opportunities to improve your digital experience.",
  alternates: {
    canonical: "https://growqwiq.com/audit",
  },
  openGraph: {
    title: "Free Digital Audit | Growqwiq",
    description:
      "Get a free digital audit from Growqwiq. Review your website or social media presence and discover practical opportunities to improve your digital experience.",
    url: "https://growqwiq.com/audit",
    siteName: "Growqwiq",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Digital Audit | Growqwiq",
    description:
      "Get a free digital audit from Growqwiq. Review your website or social media presence and discover practical opportunities to improve your digital experience.",
  },
};

export default function AuditPage() {
  return (
    <main className="audit-page">
      <section
        className="audit-section"
        aria-labelledby="audit-page-title"
      >
        <div className="audit-container">

          {/* Breadcrumb */}
          <Breadcrumbs
            items={[
              {
                label: "Free Digital Audit",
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
                name: "Free Digital Audit",
                url: "https://growqwiq.com/audit",
              },
            ]}
          />

          <div className="audit-header">
            <span className="audit-eyebrow">
              FREE DIGITAL AUDIT
            </span>

            <h1 id="audit-page-title">
              Let&apos;s take a closer look at your digital presence.
            </h1>

            <p>
              Choose what you&apos;d like us to review. We&apos;ll look
              at your website or social media presence and identify
              practical opportunities to improve your digital experience.
            </p>
          </div>

          <div className="audit-form-card">
            <div className="audit-form-card-header">
              <span>YOUR AUDIT</span>
              <span>01 / 01</span>
            </div>

            <Suspense fallback={<AuditFormLoading />}>
              <AuditForm />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}

function AuditFormLoading() {
  return (
    <div
      className="audit-form-loading"
      role="status"
      aria-live="polite"
    >
      <p>Loading audit form...</p>
    </div>
  );
}