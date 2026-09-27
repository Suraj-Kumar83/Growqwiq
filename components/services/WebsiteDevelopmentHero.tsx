import Image from "next/image";
import Link from "next/link";
import "./WebsiteDevelopmentHero.css";
import StartProjectButton from "@/components/contact/StartProjectButton";
function ArrowUpRight() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

const projects = [
  {
    image: "/works/verda.png",
    number: "01",
  },
  {
    image: "/works/hwcs.png",
    number: "02",
  },
  {
    image: "/works/tpic.png",
    number: "03",
  },
  {
    image: "/works/coastal.png",
    number: "04",
  },
  {
    image: "/works/dream.png",
    number: "05",
  },
];

export default function WebsiteDevelopmentHero() {
  return (
    <section className="website-development-hero">

      {/* Background decoration */}
      <div
        className="website-development-hero-grid"
        aria-hidden="true"
      />

      <div className="container">

        <div className="website-development-hero-layout">

          {/* =================================================
              LEFT — WORK COLLAGE
          ================================================= */}

          <div className="website-development-work">

            {/* Main Project */}
            <div className="website-development-work-main">

              <Image
                src={projects[0].image}
                alt="Website design and development project"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 55vw"
                className="website-development-work-image"
              />

              <div className="website-development-work-overlay" />

              <div className="website-development-work-label">
                <span>01</span>
                FEATURED PROJECT
              </div>

            </div>


            {/* Project 02 */}
            <div className="website-development-work-card website-development-work-card-one">

              <Image
                src={projects[1].image}
                alt="Website project"
                fill
                sizes="250px"
                className="website-development-work-image"
              />

              <div className="website-development-work-card-overlay" />

              <span className="website-development-work-number">
                02
              </span>

            </div>


            {/* Project 03 */}
            <div className="website-development-work-card website-development-work-card-two">

              <Image
                src={projects[2].image}
                alt="Website project"
                fill
                sizes="250px"
                className="website-development-work-image"
              />

              <div className="website-development-work-card-overlay" />

              <span className="website-development-work-number">
                03
              </span>

            </div>


            {/* Project 04 */}
            <div className="website-development-work-card website-development-work-card-three">

              <Image
                src={projects[3].image}
                alt="Website project"
                fill
                sizes="220px"
                className="website-development-work-image"
              />

              <div className="website-development-work-card-overlay" />

              <span className="website-development-work-number">
                04
              </span>

            </div>


            {/* Project 05 */}
            <div className="website-development-work-card website-development-work-card-four">

              <Image
                src={projects[4].image}
                alt="Website project"
                fill
                sizes="220px"
                className="website-development-work-image"
              />

              <div className="website-development-work-card-overlay" />

              <span className="website-development-work-number">
                05
              </span>

            </div>


            {/* Experience badge */}
            <div className="website-development-work-badge">

              <strong>20+</strong>

              <span>
                PROJECTS
                <br />
                DELIVERED
              </span>

            </div>

          </div>


          {/* =================================================
              RIGHT — CONTENT
          ================================================= */}
          <div className="website-development-hero-content">

            {/* =================================================
      EYEBROW
  ================================================= */}

            <div className="website-development-hero-eyebrow">
              <span />
              WEBSITE DESIGN & DEVELOPMENT
            </div>


            {/* =================================================
      HEADING
  ================================================= */}

            <h1>
              Websites built
              <br />
              <span>to perform & grow.</span>
            </h1>


            {/* =================================================
      DESCRIPTION
  ================================================= */}

            <p>
              We design and develop fully responsive, SEO-optimized websites
              built around your business, audience and goals — combining
              thoughtful design, modern technology and a strong digital
              foundation.
            </p>


            {/* =================================================
      ACTIONS
  ================================================= */}

            <div className="website-development-hero-actions">

              <StartProjectButton className="btn btn-primary">
                <span>Start a Project</span>
              </StartProjectButton>

              <Link
                href="/case-studies"
                className="website-development-hero-work-link"
              >
                View Our Work
                <ArrowUpRight />
              </Link>

            </div>


            {/* =================================================
      FREE WEBSITE AUDIT
  ================================================= */}

            <Link
              href="/audit"
              className="website-development-audit-card"
            >

              <div className="website-development-audit-icon">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                  <path d="M8 11h6" />
                  <path d="M11 8v6" />
                </svg>
              </div>


              <div className="website-development-audit-content">

                <span>
                  ALREADY HAVE A WEBSITE?
                </span>

                <strong>
                  Get a Free Website Audit
                </strong>

                <p>
                  Send us your website. We'll review its design, SEO,
                  performance and user experience and share practical
                  recommendations.
                </p>

              </div>


              <div className="website-development-audit-arrow">
                <ArrowUpRight />
              </div>

            </Link>


            {/* =================================================
      SERVICE CAPABILITIES
  ================================================= */}

            <div className="website-development-hero-capabilities">

              <div>
                <strong>01</strong>
                <span>DESIGN</span>
              </div>

              <div>
                <strong>02</strong>
                <span>DEVELOP</span>
              </div>

              <div>
                <strong>03</strong>
                <span>OPTIMIZE</span>
              </div>

              <div>
                <strong>04</strong>
                <span>MAINTAIN</span>
              </div>

            </div>


            {/* =================================================
      SMALL STATEMENT
  ================================================= */}

            <div className="website-development-hero-note">

              <span className="website-development-hero-note-line" />

              <p>
                We don't just build what you're asking for.
                We review, recommend and help you build what your
                website actually needs.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}