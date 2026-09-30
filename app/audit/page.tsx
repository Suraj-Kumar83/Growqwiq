import { Suspense } from "react";
import AuditForm from "@/components/audit/AuditForm";
import "./audit.css";

export const metadata = {
  title: "Free Digital Audit | Growqwiq",
  description:
    "Get a free digital audit from Growqwiq. Discover opportunities to improve your website or social media presence.",
};

export default function AuditPage() {
  return (
    <main className="audit-page">
      <section className="audit-section">
        <div className="audit-container">
          {/* =====================================================
              PAGE HEADER
          ====================================================== */}

          <div className="audit-header">
            <span className="audit-eyebrow">
              FREE DIGITAL AUDIT
            </span>

            <h1>
              Let&apos;s take a closer look at your digital presence.
            </h1>

            <p>
              Choose what you&apos;d like us to review. We&apos;ll look
              at your website or social media presence and identify
              practical opportunities to improve your digital experience.
            </p>
          </div>

          {/* =====================================================
              AUDIT FORM
          ====================================================== */}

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
    <div className="audit-form-loading">
      <p>Loading audit form...</p>
    </div>
  );
}