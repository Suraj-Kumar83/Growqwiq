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
    <section className="why-growqwiq-section">
      <div className="container">

        <div className="why-growqwiq-layout">

          {/* ==================================================
              LEFT IMAGE
          ================================================== */}

          <div className="why-growqwiq-main-image">

            <img
              src="/hero-image.jpg"
              alt="Digital experience created by Growqwiq"
            />

            <div className="why-growqwiq-image-overlay" />

            <div className="why-growqwiq-image-label">
              <span>GQ / 002</span>
              <span>DIGITAL EXPERIENCE</span>
            </div>

            <div className="why-growqwiq-image-bottom">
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
              <span />
              WELCOME TO GROWQWIQ
            </div>


            {/* Heading */}

            <h2>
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

              <div className="why-growqwiq-feature why-feature-large">

                <div className="why-feature-top">

                  <span className="why-feature-number">
                    01
                  </span>

                  <div className="why-feature-icon">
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

              </div>


              {/* Feature 02 */}

              <div className="why-growqwiq-feature why-feature-visual">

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

              <div className="why-growqwiq-feature why-feature-large">

                <div className="why-feature-top">

                  <span className="why-feature-number">
                    03
                  </span>

                  <div className="why-feature-icon">
                    <Wrench size={20} />
                  </div>

                </div>

                <div className="why-feature-content">

                  <strong>
                    CONTINUOUS SUPPORT
                  </strong>

                  <p>
                    Your digital presence doesn't stop at launch. We can
                    help maintain, update and improve it over time.
                  </p>

                </div>

              </div>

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
                <ArrowUpRight size={16} />
              </Link>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}