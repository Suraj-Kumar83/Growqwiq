import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import "./SelectedWork.css";

const projects = [
  {
    number: "01",
    category: "PREMIUM JEWELLERY · E-COMMERCE",
    title: "Premium Jewellery Store",
    description:
      "A refined Shopify experience focused on luxury presentation, product discovery and a seamless shopping journey.",
    services: ["Shopify", "E-commerce", "Custom Development"],
    image: "/works/verda.png",
    status: "ONGOING",
  },
  {
    number: "02",
    category: "EDUCATION · INSTITUTIONAL",
    title: "HNBGU Digital Platforms",
    description:
      "Three dynamic institutional platforms built with Next.js, structured content and responsive digital experiences.",
    services: ["Next.js", "UI/UX", "Development"],
    image: "/works/tpic-purse.png",
    status: "3 PLATFORMS",
  },
  {
    number: "03",
    category: "WORDPRESS · E-COMMERCE",
    title: "Handmade World Craft Supplies",
    description:
      "A premium e-commerce experience for gifting and wedding stationery, built around visual storytelling and product discovery.",
    services: ["WordPress", "E-commerce", "UI/UX"],
    image: "/works/hwcs.png",
    status: "FIRST WORDPRESS PROJECT",
  },
];

export default function SelectedWork() {
  return (
    <section
      className="selected-work-section"
      id="selected-work"
      aria-labelledby="selected-work-title"
    >
      <div className="container">

        {/* ==================================================
            TOP LABEL
        ================================================== */}

        <div className="selected-work-top">
          <div className="selected-work-label">
            <span
              className="selected-work-label-line"
              aria-hidden="true"
            />
            SELECTED WORK
          </div>

          <Link
            href="/work"
            className="selected-work-header-link"
          >
            <span>View More Work</span>

            <ArrowUpRight
              size={18}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </Link>
        </div>


        {/* ==================================================
            FULL WIDTH STATEMENT
        ================================================== */}

        <div className="selected-work-heading-wrap">
          <h2 id="selected-work-title">
            Digital experiences built with purpose.
          </h2>

          <p>
            A selection of digital experiences designed and developed
            around real business needs.
          </p>
        </div>


        {/* ==================================================
            PROJECT CARDS
        ================================================== */}

        <div className="selected-work-grid">

          {projects.map((project) => (
            <article
              className="selected-work-card"
              key={project.number}
            >

              {/* ==================================================
                  IMAGE
              ================================================== */}

              <div className="selected-work-card-image">

                <img
                  src={project.image}
                  alt={`${project.title} project`}
                  loading="lazy"
                  decoding="async"
                />

                <span className="selected-work-card-status">
                  {project.status}
                </span>

                <span
                  className="selected-work-card-number"
                  aria-hidden="true"
                >
                  {project.number}
                </span>

              </div>


              {/* ==================================================
                  CONTENT
              ================================================== */}

              <div className="selected-work-card-content">

                <div className="selected-work-card-category">
                  {project.category}
                </div>

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>


                {/* ==================================================
                    SERVICES
                ================================================== */}

                <div
                  className="selected-work-card-services"
                  aria-label={`${project.title} services`}
                >
                  {project.services.map((service) => (
                    <span key={service}>
                      {service}
                    </span>
                  ))}
                </div>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}