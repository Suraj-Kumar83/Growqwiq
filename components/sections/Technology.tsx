import Image from "next/image";
import {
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
    <section
      className="technology-section"
      aria-labelledby="technology-title"
    >
      <div className="container">

        {/* ==================================================
            SECTION HEADER
        ================================================== */}

        <div className="technology-header">

          <div className="technology-label">
            <span
              className="technology-label-line"
              aria-hidden="true"
            />
            TECHNOLOGY &amp; PLATFORMS
          </div>

          <div className="technology-heading-wrap">

            <h2 id="technology-title">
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

          <div
            className="technology-visual"
            aria-hidden="true"
          >

            <div className="technology-visual-grid" />

            <div className="technology-visual-top">
              <span>GQ / TECH STACK</span>
              <span>2026</span>
            </div>


            {/* =================================================
                CENTRAL SYSTEM
            ================================================= */}

            <div className="technology-system-core">

              {/* Outer orbit */}
              <div className="technology-core-orbit technology-core-orbit-one">
                <span className="technology-orbit-glow technology-orbit-glow-one" />
              </div>

              {/* Inner orbit */}
              <div className="technology-core-orbit technology-core-orbit-two">
                <span className="technology-orbit-glow technology-orbit-glow-two" />
              </div>

              {/* Center */}
              <div className="technology-core-circle">
                <Image
                  src="/circular-logo.png"
                  alt=""
                  width={90}
                  height={90}
                  className="technology-core-logo"
                />
              </div>

            </div>


            {/* =================================================
                FLOATING NODES
            ================================================= */}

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

            <article className="technology-group">

              <div className="technology-group-header">

                <div className="technology-group-title">

                  <span
                    className="technology-group-number"
                    aria-hidden="true"
                  >
                    01
                  </span>

                  <div
                    className="technology-group-icon"
                    aria-hidden="true"
                  >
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

              </div>


              <div
                className="technology-items"
                aria-label="Development technologies"
              >
                {developmentTechnologies.map((technology, index) => (
                  <div
                    className="technology-item"
                    key={technology}
                  >
                    <span
                      className="technology-item-number"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <strong>
                      {technology}
                    </strong>
                  </div>
                ))}
              </div>

            </article>


            {/* =================================================
                BACKEND & INFRASTRUCTURE
            ================================================= */}

            <article className="technology-group">

              <div className="technology-group-header">

                <div className="technology-group-title">

                  <span
                    className="technology-group-number"
                    aria-hidden="true"
                  >
                    02
                  </span>

                  <div
                    className="technology-group-icon"
                    aria-hidden="true"
                  >
                    <Server size={19} />
                  </div>

                  <div>
                    <span className="technology-group-label">
                      BACKEND &amp; INFRASTRUCTURE
                    </span>

                    <h3>
                      Data, backend &amp; cloud
                    </h3>
                  </div>

                </div>

              </div>


              <div
                className="technology-items"
                aria-label="Backend and infrastructure technologies"
              >
                {infrastructureTechnologies.map((technology, index) => (
                  <div
                    className="technology-item"
                    key={technology}
                  >
                    <span
                      className="technology-item-number"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <strong>
                      {technology}
                    </strong>
                  </div>
                ))}
              </div>

            </article>


            {/* =================================================
                PLATFORMS
            ================================================= */}

            <article className="technology-group">

              <div className="technology-group-header">

                <div className="technology-group-title">

                  <span
                    className="technology-group-number"
                    aria-hidden="true"
                  >
                    03
                  </span>

                  <div
                    className="technology-group-icon"
                    aria-hidden="true"
                  >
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

              </div>


              <div
                className="technology-items"
                aria-label="Development platforms"
              >
                {platforms.map((platform, index) => (
                  <div
                    className="technology-item"
                    key={platform}
                  >
                    <span
                      className="technology-item-number"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <strong>
                      {platform}
                    </strong>
                  </div>
                ))}
              </div>

            </article>


            {/* =================================================
                SEO SOLUTION
            ================================================= */}

            <article className="technology-solution">

              <div
                className="technology-solution-icon"
                aria-hidden="true"
              >
                <Globe2 size={20} />
              </div>

              <div className="technology-solution-content">

                <span>
                  WEBSITE SOLUTION
                </span>

                <strong>
                  {solutions[0]}
                </strong>

                <p>
                  Websites built with SEO-ready foundations, helping
                  structure your digital presence with search visibility
                  in mind.
                </p>

              </div>

            </article>

          </div>

        </div>

      </div>
    </section>
  );
}