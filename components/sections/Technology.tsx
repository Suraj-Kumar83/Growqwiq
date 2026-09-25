import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Code2,
  Database,
  Globe2,
  Layers3,
  Server,
} from "lucide-react";

import "./Technology.css";

const developmentTechnologies = [
  "Next.js",
  "React.js",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
];

const infrastructureTechnologies = [
  "PostgreSQL",
  "MongoDB",
  "Supabase",
  "AWS",
];

const platforms = [
  "Shopify",
  "WordPress",
  "Custom Code",
];

const solutions = [
  "SEO-Optimized Websites",
];

export default function Technology() {
  return (
    <section className="technology-section">
      <div className="container">

        {/* ==================================================
            SECTION HEADER
        ================================================== */}

        <div className="technology-header">

          <div className="technology-label">
            <span className="technology-label-line" />
            TECHNOLOGY & PLATFORMS
          </div>

          <div className="technology-heading-wrap">

            <h2>
              Technology that
              <br />
              fits the job.
            </h2>

            <p>
              We use modern development technologies, cloud infrastructure
              and proven platforms to build websites and digital experiences
              around specific business requirements.
            </p>

          </div>

        </div>


        {/* ==================================================
            MAIN TECHNOLOGY SYSTEM
        ================================================== */}

        <div className="technology-system">

          {/* =================================================
              LEFT VISUAL
          ================================================= */}

          <div className="technology-visual">

            <div className="technology-visual-grid" />

            <div className="technology-visual-top">
              <span>GQ / TECH STACK</span>
              <span>2026</span>
            </div>


            {/* Central System */}

            <div className="technology-system-core">

              <div className="technology-core-orbit technology-core-orbit-one" />

              <div className="technology-core-orbit technology-core-orbit-two" />

              <div className="technology-core-circle">

                <Image
                  src="/circular-logo.png"
                  alt="Growqwiq"
                  width={90}
                  height={90}
                  className="technology-core-logo"
                />



              </div>

            </div>


            {/* Floating Nodes */}

            <div className="technology-node technology-node-one">
              <Code2 size={19} />
              <span>CODE</span>
            </div>

            <div className="technology-node technology-node-two">
              <Database size={19} />
              <span>DATA</span>
            </div>

            <div className="technology-node technology-node-three">
              <Cloud size={19} />
              <span>CLOUD</span>
            </div>

            <div className="technology-node technology-node-four">
              <Globe2 size={19} />
              <span>WEB</span>
            </div>


            <div className="technology-visual-bottom">
              <span>BUILD / CONNECT / SCALE</span>
            </div>

          </div>


          {/* =================================================
              RIGHT STACK LIST
          ================================================= */}

          <div className="technology-stack">

            {/* =================================================
                DEVELOPMENT
            ================================================= */}

            <div className="technology-group">

              <div className="technology-group-header">

                <div className="technology-group-title">

                  <span className="technology-group-number">
                    01
                  </span>

                  <div className="technology-group-icon">
                    <Code2 size={19} />
                  </div>

                  <div>
                    <span className="technology-group-label">
                      DEVELOPMENT
                    </span>

                    <h3>
                      Modern web technologies
                    </h3>
                  </div>

                </div>

                <ArrowUpRight
                  className="technology-group-arrow"
                  size={20}
                />

              </div>


              <div className="technology-items">

                {developmentTechnologies.map((technology, index) => (
                  <div
                    className="technology-item"
                    key={technology}
                  >

                    <span className="technology-item-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <strong>
                      {technology}
                    </strong>

                    <ArrowRight
                      className="technology-item-arrow"
                      size={17}
                    />

                  </div>
                ))}

              </div>

            </div>


            {/* =================================================
                BACKEND & INFRASTRUCTURE
            ================================================= */}

            <div className="technology-group">

              <div className="technology-group-header">

                <div className="technology-group-title">

                  <span className="technology-group-number">
                    02
                  </span>

                  <div className="technology-group-icon">
                    <Server size={19} />
                  </div>

                  <div>
                    <span className="technology-group-label">
                      BACKEND & INFRASTRUCTURE
                    </span>

                    <h3>
                      Data, backend & cloud
                    </h3>
                  </div>

                </div>

                <ArrowUpRight
                  className="technology-group-arrow"
                  size={20}
                />

              </div>


              <div className="technology-items">

                {infrastructureTechnologies.map((technology, index) => (
                  <div
                    className="technology-item"
                    key={technology}
                  >

                    <span className="technology-item-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <strong>
                      {technology}
                    </strong>

                    <ArrowRight
                      className="technology-item-arrow"
                      size={17}
                    />

                  </div>
                ))}

              </div>

            </div>


            {/* =================================================
                PLATFORMS
            ================================================= */}

            <div className="technology-group">

              <div className="technology-group-header">

                <div className="technology-group-title">

                  <span className="technology-group-number">
                    03
                  </span>

                  <div className="technology-group-icon">
                    <Layers3 size={19} />
                  </div>

                  <div>
                    <span className="technology-group-label">
                      PLATFORMS
                    </span>

                    <h3>
                      Flexible ways to build
                    </h3>
                  </div>

                </div>

                <ArrowUpRight
                  className="technology-group-arrow"
                  size={20}
                />

              </div>


              <div className="technology-items">

                {platforms.map((platform, index) => (
                  <div
                    className="technology-item"
                    key={platform}
                  >

                    <span className="technology-item-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <strong>
                      {platform}
                    </strong>

                    <ArrowRight
                      className="technology-item-arrow"
                      size={17}
                    />

                  </div>
                ))}

              </div>

            </div>


            {/* =================================================
                SEO SOLUTION
            ================================================= */}

            <div className="technology-solution">

              <div className="technology-solution-icon">
                <Globe2 size={20} />
              </div>

              <div className="technology-solution-content">

                <span>
                  WEBSITE SOLUTION
                </span>

                <strong>
                  SEO-Optimized Websites
                </strong>

                <p>
                  Websites built with SEO-ready foundations, helping
                  structure your digital presence with search visibility
                  in mind.
                </p>

              </div>

              <ArrowUpRight
                className="technology-solution-arrow"
                size={21}
              />

            </div>

          </div>

        </div>


        {/* ==================================================
            BOTTOM STATEMENT
        ================================================== */}

        <div className="technology-bottom">

          <div className="technology-bottom-left">

            <span>
              OUR APPROACH
            </span>

            <strong>
              Choose the right technology for the right problem.
            </strong>

          </div>


          <Link
            href="/case-studies"
            className="technology-bottom-link"
          >
            Explore Case Studies
            <span className="technology-bottom-link-arrow">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        

        </div>

      </div>
    </section>
  );
}