import Link from "next/link";
import "./thank-you.css";

export const metadata = {
  title: "Audit Request Received | Growqwiq",
  description:
    "Your free audit request has been successfully received by Growqwiq.",
};

export default function AuditThankYouPage() {
  return (
    <main className="audit-thank-you-page">
      <section className="audit-thank-you-section">
        <div className="audit-thank-you-bg-word" aria-hidden="true">
          GROW
        </div>

        <div className="audit-thank-you-container">

          {/* =====================================================
              SUCCESS ICON
          ====================================================== */}
          <div className="audit-success-wrap">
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
          </div>

          {/* =====================================================
              MAIN CONTENT
          ====================================================== */}
          <div className="audit-thank-you-content">
            <span className="audit-thank-you-kicker">
              REQUEST RECEIVED
            </span>

            <h1>
              Your audit is
              <br />
              <span>in motion.</span>
            </h1>

            <p className="audit-thank-you-intro">
              Thanks for reaching out to Growqwiq. We&apos;ve
              received your details and audit request. Our team
              will review the information you shared and look for
              practical opportunities to improve your digital
              presence.
            </p>
          </div>

          {/* =====================================================
              WHAT HAPPENS NEXT
          ====================================================== */}
          <div className="audit-next-section">
            <div className="audit-next-header">
              <span>WHAT HAPPENS NEXT</span>
              <p>
                A simple process designed to turn your audit into
                useful next steps.
              </p>
            </div>

            <div className="audit-next-steps">
              <div className="audit-next-step">
                <div className="audit-next-step-top">
                  <span className="audit-next-step-number">
                    01
                  </span>

                  <span className="audit-next-step-line" />
                </div>

                <div className="audit-next-step-content">
                  <h2>We Review</h2>

                  <p>
                    We take a closer look at the digital
                    experience you shared with us.
                  </p>
                </div>
              </div>

              <div className="audit-next-step">
                <div className="audit-next-step-top">
                  <span className="audit-next-step-number">
                    02
                  </span>

                  <span className="audit-next-step-line" />
                </div>

                <div className="audit-next-step-content">
                  <h2>We Identify</h2>

                  <p>
                    We identify practical opportunities across
                    the areas that matter most.
                  </p>
                </div>
              </div>

              <div className="audit-next-step">
                <div className="audit-next-step-top">
                  <span className="audit-next-step-number">
                    03
                  </span>

                  <span className="audit-next-step-line" />
                </div>

                <div className="audit-next-step-content">
                  <h2>We Share</h2>

                  <p>
                    We&apos;ll share our findings and help you
                    understand what could come next.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================
              ACTIONS
          ====================================================== */}
          <div className="audit-thank-you-actions">
            <Link
              href="/"
              className="audit-thank-you-primary"
            >
              Back to Home
              <span aria-hidden="true">↗</span>
            </Link>

            <Link
              href="/services/website-design-development"
              className="audit-thank-you-secondary"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}