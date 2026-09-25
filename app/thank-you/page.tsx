import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
} from "lucide-react";

import "./thank-you.css";

export const metadata = {
  title: "Thank You",
  description:
    "Your project enquiry has been received by Growqwiq.",
};

export default function ThankYouPage() {
  return (
    <main className="thank-you-page">
      <section className="thank-you-section">

        <div className="thank-you-container">

          {/* Eyebrow */}
          <div className="thank-you-label">
            <span className="thank-you-label-dot" />
            PROJECT ENQUIRY RECEIVED
          </div>

          {/* Success Icon */}
          <div className="thank-you-icon">
            <CheckCircle2
              size={42}
              strokeWidth={1.6}
            />
          </div>

          {/* Heading */}
          <h1>
            Thanks for
            <br />
            reaching out.
          </h1>

          <p className="thank-you-intro">
            Your project details have been successfully received.
            We&apos;ll review your requirements and get back to you
            shortly.
          </p>

          {/* Next Steps */}
          <div className="thank-you-card">

            <div className="thank-you-card-header">
              <span>WHAT HAPPENS NEXT?</span>
              <span>01 / 03</span>
            </div>

            <div className="thank-you-steps">

              {/* Step 01 */}
              <div className="thank-you-step">

                <div className="thank-you-step-number">
                  01
                </div>

                <div>
                  <h3>
                    We Review
                  </h3>

                  <p>
                    We&apos;ll go through your project requirements,
                    goals and the information you shared with us.
                  </p>
                </div>

              </div>

              {/* Step 02 */}
              <div className="thank-you-step">

                <div className="thank-you-step-number">
                  02
                </div>

                <div>
                  <h3>
                    We Connect
                  </h3>

                  <p>
                    Our team will get in touch to understand your
                    project in more detail and discuss the next steps.
                  </p>
                </div>

              </div>

              {/* Step 03 */}
              <div className="thank-you-step">

                <div className="thank-you-step-number">
                  03
                </div>

                <div>
                  <h3>
                    We Build Forward
                  </h3>

                  <p>
                    Once we understand what you need, we&apos;ll
                    recommend the right way to move your project
                    forward.
                  </p>
                </div>

              </div>

            </div>
          </div>

          {/* Contact Note */}
          <div className="thank-you-contact">

            <Mail size={18} />

            <p>
              Need to share something else?
              You can always reach out to us directly.
            </p>

          </div>

          {/* Buttons */}
          <div className="thank-you-actions">

            <Link
              href="/"
              className="thank-you-primary"
            >
              Back to Home

              <ArrowRight size={17} />
            </Link>

            <Link
              href="/services/website-design-development"
              className="thank-you-secondary"
            >
              Explore Our Services
            </Link>

          </div>

          {/* Brand */}
          <div className="thank-you-brand">

            <span>
              GROWQWIQ
            </span>

            <span>
              BUILD. REACH. GROW.
            </span>

          </div>

        </div>

        {/* Decorative */}
        <div
          className="thank-you-index"
          aria-hidden="true"
        >
          01
        </div>

        <div
          className="thank-you-cross"
          aria-hidden="true"
        >
          +
        </div>

      </section>
    </main>
  );
}