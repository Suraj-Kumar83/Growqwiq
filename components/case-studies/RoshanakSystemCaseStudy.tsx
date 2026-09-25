"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Code2,
  Layout,
  Monitor,
  Palette,
  Sparkles,
  Smartphone,
} from "lucide-react";

import "./RoshanakSystemCaseStudy.css";

const transformationPoints = [
  "Premium visual direction",
  "Clear information hierarchy",
  "Modern interface",
  "Consistent design system",
  "Responsive experience",
  "Improved user experience",
];

const designSystem = [
  {
    number: "01",
    title: "Visual Direction",
    description:
      "A refined visual language created to give the brand a more premium and professional presence.",
    icon: <Palette size={20} />,
  },
  {
    number: "02",
    title: "Layout & Structure",
    description:
      "Clearer sections and stronger hierarchy make information easier to understand and navigate.",
    icon: <Layout size={20} />,
  },
  {
    number: "03",
    title: "Responsive Design",
    description:
      "The experience was structured to work consistently across desktop, tablet and mobile.",
    icon: <Smartphone size={20} />,
  },
  {
    number: "04",
    title: "Development",
    description:
      "The redesigned interface was translated into a modern and functional digital experience.",
    icon: <Code2 size={20} />,
  },
];

function CaseImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`rs-image-wrap ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="rs-image"
      />
    </div>
  );
}

export default function RoshanakSystemCaseStudy() {
  return (
    <div className="rs-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="rs-hero">
        <div className="rs-container">
          <div className="rs-hero-grid">

            <div className="rs-hero-content">

              <div className="rs-eyebrow">
                <span />
                CASE STUDY
              </div>

              <h1>
                From existing
                <br />
                <span>to exceptional.</span>
              </h1>

              <p>
                We transformed Roshanak System into a more premium, modern
                and structured digital experience designed to communicate
                the brand with greater clarity.
              </p>

              <div className="rs-hero-tags">
                <span>REDESIGN</span>
                <span>UI / UX</span>
                <span>DEVELOPMENT</span>
                <span>PREMIUM EXPERIENCE</span>
              </div>

              <div className="rs-hero-actions">
                <Link
                  href="/contact"
                  className="rs-btn rs-btn-primary"
                >
                  Start a Project
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/work"
                  className="rs-btn rs-btn-secondary"
                >
                  View Our Work
                  <ChevronRight size={17} />
                </Link>
              </div>

            </div>

            <div className="rs-hero-visual">

              <CaseImage
                src="/works/roshnak.png"
                alt="Roshanak System redesigned website"
              />

              <div className="rs-hero-label">
                <span>AFTER</span>
                <strong>PREMIUM DIGITAL EXPERIENCE</strong>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* =====================================================
          PROJECT INFO
      ===================================================== */}

      <section className="rs-project-info">
        <div className="rs-container">

          <div className="rs-info-grid">

            <div className="rs-info-item">
              <span>PROJECT</span>
              <strong>Roshanak System</strong>
            </div>

            <div className="rs-info-item">
              <span>TYPE</span>
              <strong>Website Redesign</strong>
            </div>

            <div className="rs-info-item">
              <span>FOCUS</span>
              <strong>UI / UX + Development</strong>
            </div>

            <div className="rs-info-item">
              <span>APPROACH</span>
              <strong>Premium Transformation</strong>
            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          CHALLENGE
      ===================================================== */}

      <section className="rs-section rs-challenge">
        <div className="rs-container">

          <div className="rs-section-heading">

            <div className="rs-section-number">
            THE CHALLENGE
            </div>

            <h2>
              The brand needed
              <br />
              <span>a stronger digital presence.</span>
            </h2>

            <p>
              Roshanak System already had an existing digital presence, but
              the experience did not communicate the level of professionalism
              and premium positioning that the brand needed.
            </p>

          </div>

          <div className="rs-before-after">

            <div className="rs-comparison-card">

              <div className="rs-comparison-header">
                <span className="rs-before-dot" />
                BEFORE
              </div>

              <CaseImage
                src="/case-study-banner/55-before.png"
                alt="Roshanak System before redesign"
              />

              <div className="rs-comparison-copy">
                <h3>Existing Experience</h3>

                <p>
                  The previous experience needed stronger visual hierarchy,
                  clearer structure and a more refined presentation.
                </p>
              </div>

            </div>


            <div className="rs-comparison-arrow">
              <ArrowRight size={22} />
            </div>


            <div className="rs-comparison-card rs-after-card">

              <div className="rs-comparison-header">
                <span className="rs-after-dot" />
                AFTER
              </div>

              <CaseImage
                src="/case-study-banner/55-after.png"
                alt="Roshanak System after redesign"
              />

              <div className="rs-comparison-copy">
                <h3>Premium Experience</h3>

                <p>
                  A cleaner, more structured and visually refined digital
                  experience built around the brand.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          TRANSFORMATION
      ===================================================== */}

      <section className="rs-section rs-transformation">

        <div className="rs-container">

          <div className="rs-transformation-header">

            <div>
              <div className="rs-section-number">
               THE TRANSFORMATION
              </div>

              <h2>
                Redesigning the experience
                <br />
                <span>from the ground up.</span>
              </h2>
            </div>

            <p>
              The objective was not simply to change the appearance. The
              complete digital experience was reconsidered around clarity,
              visual quality, hierarchy and usability.
            </p>

          </div>


          <div className="rs-transformation-grid">

            <div className="rs-transformation-visual">

              <CaseImage
                src="/works/roshnak.png"
                alt="Roshanak System premium redesign"
              />

              <div className="rs-visual-badge">
                <Sparkles size={17} />
                <span>PREMIUM REDESIGN</span>
              </div>

            </div>


            <div className="rs-transformation-list">

              {transformationPoints.map((point, index) => (
                <div
                  className="rs-transformation-item"
                  key={point}
                >
                  <span>
                    0{index + 1}
                  </span>

                  <strong>
                    {point}
                  </strong>

                  <Check size={17} />

                </div>
              ))}

            </div>

          </div>

        </div>

      </section>


      


      {/* =====================================================
          DESIGN SYSTEM
      ===================================================== */}

      <section className="rs-section rs-design-system">

        <div className="rs-container">

          <div className="rs-section-heading">

            <div className="rs-section-number">
            DESIGN SYSTEM
            </div>

            <h2>
              Designed with
              <br />
              <span>purpose and consistency.</span>
            </h2>

          </div>


          <div className="rs-design-grid">

            {designSystem.map((item) => (
              <article
                className="rs-design-card"
                key={item.number}
              >

                <div className="rs-design-top">

                  <span>
                    {item.number}
                  </span>

                  <div className="rs-design-icon">
                    {item.icon}
                  </div>

                </div>

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.description}
                </p>

              </article>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          DEVELOPMENT
      ===================================================== */}

      <section className="rs-section rs-development">

        <div className="rs-container">

          <div className="rs-development-grid">

            <div className="rs-development-content">

              <div className="rs-section-number">
               DEVELOPMENT
              </div>

              <h2>
                From design
                <br />
                <span>to reality.</span>
              </h2>

              <p>
                Once the new visual direction was established, the experience
                was translated into a functional and responsive website.
              </p>

              <div className="rs-development-points">

                <div>
                  <Check size={16} />
                  <span>Modern interface implementation</span>
                </div>

                <div>
                  <Check size={16} />
                  <span>Responsive layouts</span>
                </div>

                <div>
                  <Check size={16} />
                  <span>Structured components</span>
                </div>

                <div>
                  <Check size={16} />
                  <span>Consistent visual system</span>
                </div>

              </div>

            </div>


            <div className="rs-development-visual">

              <div className="rs-browser">

                <div className="rs-browser-bar">

                  <div className="rs-browser-dots">
                    <span />
                    <span />
                    <span />
                  </div>

                  <div className="rs-browser-url">
                    roshanaksystem.com
                  </div>

                </div>

                <div className="rs-browser-screen">

                  <CaseImage
                    src="/case-study-banner/responsive-roshanak.png"
                    alt="Roshanak System development"
                  />

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          RESULT
      ===================================================== */}

      <section className="rs-section rs-result">

        <div className="rs-container">

          <div className="rs-result-card">

            <div className="rs-result-icon">
              <Monitor size={23} />
            </div>

            <div className="rs-section-number">
              THE RESULT
            </div>

            <h2>
              A digital presence
              <br />
              <span>that feels more premium.</span>
            </h2>

            <p>
              The transformation gave Roshanak System a cleaner, more refined
              and structured digital experience that better represents the
              brand and creates a stronger first impression.
            </p>

            <div className="rs-result-tags">

              <span>CLARITY</span>
              <span>PREMIUM DESIGN</span>
              <span>STRUCTURE</span>
              <span>RESPONSIVE</span>
              <span>USER EXPERIENCE</span>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="rs-final">

        <div className="rs-container">

          <div className="rs-final-content">

            <div className="rs-final-mark">
              <Sparkles size={24} />
            </div>

            <div className="rs-section-number">
              GROWQWIQ / CASE STUDY
            </div>

            <h2>
              Your existing website
              <br />
              <span>can become better.</span>
            </h2>

            <p>
              Have an existing website that doesn't represent your brand the
              way it should? Let's transform it into a stronger digital
              experience.
            </p>

            <Link
              href="/contact"
              className="rs-btn rs-btn-light"
            >
              Start Your Project
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}