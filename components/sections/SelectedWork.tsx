import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

import "./SelectedWork.css";
const projects = [
  {
    number: "01",
    category: "PREMIUM JEWELLERY · E-COMMERCE",
    title: "Premium Jewellery Store",
    description:
      "A premium jewellery e-commerce experience currently in development, focused on luxury presentation, product discovery and a seamless shopping journey.",
    services: ["Shopify", "E-commerce", "Custom Development"],
    image: "/works/verda.png",
    size: "large",
    status: "ONGOING",
  },

  {
    number: "02",
    category: "EDUCATION · INSTITUTIONAL",
    title: "HNBGU Digital Platforms",
    description:
      "A collection of dynamic educational and institutional websites developed for HNBGU, built around structured content, clear navigation and modern digital experiences.",
    services: ["Next.js", "UI/UX", "Development"],
    image: "/works/tpic-purse.png",
    size: "small",
  },

  {
    number: "03",
    category: "WORDPRESS · E-COMMERCE",
    title: "Handmade World Craft Supplies",
    description:
      "A premium gifting and wedding stationery e-commerce website that marked the beginning of our WordPress journey, combining attractive design with a complete shopping experience.",
    services: ["WordPress", "E-commerce", "UI/UX"],
    image: "/works/hwcs.png",
    size: "small",
    status: "FIRST WORDPRESS PROJECT",
  },
];

export default function SelectedWork() {
  return (
    <section className="selected-work-section">
      <div className="container">

        {/* ==================================================
            SECTION HEADER
        ================================================== */}

        <div className="selected-work-header">

          <div className="selected-work-label">
            <span className="selected-work-label-line" />
            SELECTED WORK
          </div>

          <div className="selected-work-heading-wrap">

            <h2>
              Digital experiences
              <br />
              built with purpose.
            </h2>

            <p>
              A selection of websites and digital experiences designed and
              developed around real business needs.
            </p>

          </div>

          <Link
            href="/case-studies"
            className="selected-work-header-link"
          >
            View  Case Studies 
            <ArrowUpRight size={18} />
          </Link>

        </div>


        {/* ==================================================
            PROJECT SHOWCASE
        ================================================== */}

        <div className="selected-work-showcase">

          {/* =================================================
              PROJECT 01 — LARGE
          ================================================= */}

          <article className="selected-work-project selected-work-project-large">

            <div className="selected-work-image">

              <img
                src={projects[0].image}
                alt={projects[0].title}
              />

              <div className="selected-work-image-overlay" />

              <div className="selected-work-project-index">
                {projects[0].number}
              </div>

              <div className="selected-work-image-action">
                <ArrowUpRight size={24} />
              </div>

            </div>


            <div className="selected-work-project-info">

              <div className="selected-work-project-meta">

                <span>
                  {projects[0].category}
                </span>

                <span>
                  / {projects[0].number}
                </span>

              </div>


              <div className="selected-work-project-main">

                <div>

                  <h3>
                    {projects[0].title}
                  </h3>

                  <p>
                    {projects[0].description}
                  </p>

                </div>


                <div className="selected-work-project-services">

                  {projects[0].services.map((service) => (
                    <span key={service}>
                      {service}
                    </span>
                  ))}

                </div>

              </div>

            </div>

          </article>


          {/* =================================================
              RIGHT PROJECT COLUMN
          ================================================= */}

          <div className="selected-work-side">

            {/* =================================================
                PROJECT 02
            ================================================= */}

            <article className="selected-work-project selected-work-project-small">

              <div className="selected-work-image">

                <img
                  src={projects[1].image}
                  alt={projects[1].title}
                />

                <div className="selected-work-image-overlay" />

                <div className="selected-work-project-index">
                  {projects[1].number}
                </div>

                <div className="selected-work-image-action">
                  <ArrowUpRight size={20} />
                </div>

              </div>


              <div className="selected-work-project-info">

                <div className="selected-work-project-meta">

                  <span>
                    {projects[1].category}
                  </span>

                  <span>
                    / {projects[1].number}
                  </span>

                </div>


                <div className="selected-work-project-main">

                  <div>

                    <h3>
                      {projects[1].title}
                    </h3>

                    <p>
                      {projects[1].description}
                    </p>

                  </div>

                  <div className="selected-work-project-services">

                    {projects[1].services.map((service) => (
                      <span key={service}>
                        {service}
                      </span>
                    ))}

                  </div>

                </div>

              </div>

            </article>


            {/* =================================================
                PROJECT 03
            ================================================= */}

            <article className="selected-work-project selected-work-project-small selected-work-project-third">

              <div className="selected-work-image">

                <img
                  src={projects[2].image}
                  alt={projects[2].title}
                />

                <div className="selected-work-image-overlay" />

                <div className="selected-work-project-index">
                  {projects[2].number}
                </div>

                <div className="selected-work-image-action">
                  <ArrowUpRight size={20} />
                </div>

              </div>


              <div className="selected-work-project-info">

                <div className="selected-work-project-meta">

                  <span>
                    {projects[2].category}
                  </span>

                  <span>
                    / {projects[2].number}
                  </span>

                </div>


                <div className="selected-work-project-main">

                  <div>

                    <h3>
                      {projects[2].title}
                    </h3>

                    <p>
                      {projects[2].description}
                    </p>

                  </div>

                  <div className="selected-work-project-services">

                    {projects[2].services.map((service) => (
                      <span key={service}>
                        {service}
                      </span>
                    ))}

                  </div>

                </div>

              </div>

            </article>

          </div>

        </div>


        {/* ==================================================
            BOTTOM STATEMENT
        ================================================== */}

        <div className="selected-work-bottom">

          <div className="selected-work-bottom-left">

            <div className="selected-work-bottom-icon">
              <ExternalLink size={19} />
            </div>

            <div>

              <span>
                OUR WORK
              </span>

              <strong>
                Design. Develop. Deliver.
              </strong>

            </div>

          </div>


          

        </div>

      </div>
    </section>
  );
}