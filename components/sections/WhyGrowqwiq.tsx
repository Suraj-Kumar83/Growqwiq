import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Layers3,
  Wrench,
} from "lucide-react";

import "./WhyGrowqwiq.css";

export default function WhyGrowqwiq() {
  return (
    <section
      className="why-growqwiq-section"
      aria-labelledby="why-growqwiq-title"
    >
      <div className="container">

        <div className="why-growqwiq-layout">

          {/* ==================================================
              LEFT IMAGE
          ================================================== */}

          <div className="why-growqwiq-main-image">
            <img
              src="/hero-image.jpg"
              alt="Growqwiq digital experience"
              loading="lazy"
              decoding="async"
            />

            <div
              className="why-growqwiq-image-overlay"
              aria-hidden="true"
            />

            <div className="why-growqwiq-image-label">
              <span>GQ / 002</span>
              <span>DIGITAL EXPERIENCE</span>
            </div>

            <div
              className="why-growqwiq-image-bottom"
              aria-label="Growqwiq framework"
            >
              <span>BUILD</span>
              <span>REACH</span>
              <span>GROW</span>
            </div>
          </div>

          {/* ==================================================
              RIGHT CONTENT
          ================================================== */}

          <div className="why-growqwiq-content">

            {/* Label */}
            <div className="why-growqwiq-label">
              <span aria-hidden="true" />
              WHY GROWQWIQ
            </div>

            {/* Heading */}
            <h2 id="why-growqwiq-title">
              One digital partner
              <br />
              from build to growth.
            </h2>

            {/* Intro */}
            <div className="why-growqwiq-intro">
              <p>
                Growqwiq brings website development and digital marketing
                together to help businesses create a stronger and more
                consistent digital presence.
              </p>

              <p>
                We focus on understanding your business first, then building
                practical digital solutions that are designed to work,
                communicate and evolve with your needs.
              </p>
            </div>

            {/* ==================================================
                FEATURE GRID
            ================================================== */}

            <div className="why-growqwiq-feature-grid">

              {/* Feature 01 */}
              <article className="why-growqwiq-feature why-feature-large">

                <div className="why-feature-top">
                  <span className="why-feature-number">
                    01
                  </span>

                  <div
                    className="why-feature-icon"
                    aria-hidden="true"
                  >
                    <Code2 size={20} />
                  </div>
                </div>

                <div className="why-feature-content">
                  <strong>
                    WEB-FIRST THINKING
                  </strong>

                  <p>
                    Websites designed around your business, audience,
                    content and real requirements.
                  </p>
                </div>

              </article>

              {/* Feature 02 */}
              <div
                className="why-growqwiq-feature why-feature-visual"
                aria-hidden="true"
              >
                <div className="why-visual-grid" />

                <div className="why-visual-circle">
                  <Layers3 size={30} />
                </div>

                <div className="why-visual-text">
                  <span>DIGITAL SYSTEM</span>

                  <strong>
                    DESIGN
                    <br />
                    DEVELOP
                    <br />
                    GROW
                  </strong>
                </div>

                <div className="why-visual-corner">
                  02 / GQ
                </div>
              </div>

              {/* Feature 03 */}
              <article className="why-growqwiq-feature why-feature-large">

                <div className="why-feature-top">
                  <span className="why-feature-number">
                    03
                  </span>

                  <div
                    className="why-feature-icon"
                    aria-hidden="true"
                  >
                    <Wrench size={20} />
                  </div>
                </div>

                <div className="why-feature-content">
                  <strong>
                    CONTINUOUS SUPPORT
                  </strong>

                  <p>
                    Your digital presence doesn&apos;t stop at launch.
                    We can help maintain, update and improve it over time.
                  </p>
                </div>

              </article>

            </div>

            {/* ==================================================
                BOTTOM CTA
            ================================================== */}

            <div className="why-growqwiq-footer">

              <div className="why-growqwiq-footer-text">
                <span>
                  OUR APPROACH
                </span>

                <strong>
                  Practical. Purposeful. Built to evolve.
                </strong>
              </div>

              <Link
                href="/about"
                className="why-growqwiq-link"
              >
                More About Growqwiq
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                />
              </Link>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}