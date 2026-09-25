import AuditForm from "@/components/audit/AuditForm";
import "./audit.css";

export const metadata = {
  title: "Free Website Audit | Growqwiq",
  description:
    "Get a free website audit from Growqwiq and discover opportunities to improve your website.",
};

export default function AuditPage() {
  return (
    <main className="audit-page">
      <section className="audit-section">
        <div className="audit-container">

          <div className="audit-header">
            <span className="audit-eyebrow">
              FREE WEBSITE AUDIT
            </span>

            <h1>
              Let&apos;s take a closer look at your website.
            </h1>

            <p>
              Enter your details and website URL. We&apos;ll review your
              website and identify opportunities across design, performance,
              SEO and user experience.
            </p>
          </div>

          <div className="audit-form-card">

            <div className="audit-form-card-header">
              <span>YOUR DETAILS</span>
              <span>01 / 01</span>
            </div>

            <AuditForm />

          </div>

        </div>
      </section>
    </main>
  );
}