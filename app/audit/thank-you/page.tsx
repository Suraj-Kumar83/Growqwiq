import Link from "next/link";
import "./thank-you.css";

export const metadata = {
  title: "Audit Request Received | Growqwiq",
  description:
    "Your free website audit request has been successfully received by Growqwiq.",
};

export default function AuditThankYouPage() {
  return (
    <main className="audit-thank-you-page">
      <section className="audit-thank-you-section">
        <div className="audit-thank-you-container">

          {/* Top Label */}
          <div className="audit-thank-you-top">
            <span className="audit-thank-you-eyebrow">
              FREE WEBSITE AUDIT
            </span>

            <span className="audit-thank-you-number">
              01 / 01
            </span>
          </div>

          {/* Success Mark */}
          <div className="audit-success-mark">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 12.5L9.5 17L19 7"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Main Content */}
          <div className="audit-thank-you-content">
            <span className="audit-thank-you-kicker">
              REQUEST RECEIVED
            </span>

            <h1>
              Your website is now
              <br />
              on our radar.
            </h1>

            <p className="audit-thank-you-intro">
              Thanks for requesting your free website audit.
              We&apos;ve received your details and website URL.
              Our team will review your digital presence and
              identify opportunities across design, performance,
              SEO and user experience.
            </p>
          </div>

          {/* Next Steps */}
          <div className="audit-next-steps">

            <div className="audit-next-step">
              <span className="audit-next-step-number">
                01
              </span>

              <div>
                <h2>We Review</h2>
                <p>
                  We take a closer look at your website,
                  structure and overall digital experience.
                </p>
              </div>
            </div>

            <div className="audit-next-step">
              <span className="audit-next-step-number">
                02
              </span>

              <div>
                <h2>We Identify</h2>
                <p>
                  We identify practical opportunities for
                  improvement across key areas of your website.
                </p>
              </div>
            </div>

            <div className="audit-next-step">
              <span className="audit-next-step-number">
                03
              </span>

              <div>
                <h2>We Share</h2>
                <p>
                  We&apos;ll share the audit findings with you
                  so you can understand what to improve next.
                </p>
              </div>
            </div>

          </div>

          {/* Actions */}
          <div className="audit-thank-you-actions">
            <Link
              href="/"
              className="audit-thank-you-primary"
            >
              Back to Home
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href="/services/website-maintenance"
              className="audit-thank-you-secondary"
            >
              Explore Our Services
            </Link>
          </div>

          {/* Bottom Brand */}
          <div className="audit-thank-you-brand">
            <span>GROWQWIQ</span>
            <span className="audit-brand-divider"></span>
            <span>BUILD. REACH. GROW.</span>
          </div>

        </div>
      </section>
    </main>
  );
}