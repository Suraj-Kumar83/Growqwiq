"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import "./CaseStudiesWork.css";

const caseStudies = [


{
  number: "01",
  category: "SHOPIFY E-COMMERCE",
  title: "Premium Jewellery Store",
  description:
    "A premium jewellery e-commerce store fully developed on Shopify, focused on luxury presentation, product discovery and seamless shopping.",
  services: ["Shopify", "E-commerce", "Custom Development"],
  tags: ["ONGOING", "SHOPIFY", "JEWELLERY"],
  image: "/works/verda.png",
  href: "/case-studies/verda-jewels",
  featured: false,
},
  {
  number: "02",
  category: "INSTITUTIONAL WEB DEVELOPMENT",
  title: "HNBGU Digital Platforms",
  description:
    "Three dynamic institutional websites developed with Next.js for HNBGU and its academic, entrepreneurship and research initiatives.",
  services: ["Next.js", "UI/UX", "Development", "Dynamic"],
  tags: ["3 PLATFORMS", "NEXT.JS", "INSTITUTIONAL"],
  image: "/works/tpic-purse.png",
  href: "/case-studies/hnbgu-digital-platforms",
  featured: true,
},
  {
    number: "03",
    category: "SOCIAL MEDIA MANAGEMENT",
    title: "Unique Series",
    description:
      "Building a stronger social presence through structured content, creative direction, platform management and consistent publishing.",
    services: ["Strategy", "Content", "Social Media"],
    image: "/works/unique-series.png",
    href: "/case-studies/unique-series",
    featured: true,
  },
{
  number: "04",
  category: "WEBSITE REDESIGN",
  title: "Roshanak System",
  description:
    "Transforming an existing digital presence into a premium, modern and structured web experience.",
  services: ["UI/UX", "Redesign", "Development"],
  tags: ["BEFORE → AFTER", "PREMIUM REDESIGN"],
  image: "/works/roshnak.png",
  href: "/case-studies/roshanak-system",
  featured: false,
},
  {
  number: "05",
  category: "MEDICAL · B2B WEBSITE",
  title: "Medical Digital Experience",
  description:
    "A professional, responsive website developed for a medical business to present its products, information and digital presence.",
  services: ["Next.js", "UI/UX", "Development"],
  tags: ["MEDICAL", "B2B", "NEXT.JS"],
  image: "/works/ibn.png",
  href: "/case-studies/medical-website",
  featured: false,
},

  {
  number: "06",
  category: "PREMIUM E-COMMERCE",
  title: "Handmade World Craft Supplies",
  description:
    "A premium WordPress e-commerce experience designed for gifting, wedding stationery and handcrafted products.",
  services: ["WordPress", "E-commerce", "UI/UX"],
  image: "/works/hwcs.png",
  href: "/case-studies/handmade-world",
  featured: true,
},
];

export default function CaseStudiesWork() {
  return (
    <section className="case-studies-work" id="case-studies">

      <div className="container case-studies-work-container">

        {/* =========================================
            SECTION HEADER
        ========================================= */}

        <div className="case-studies-work-header">

          <div className="case-studies-work-header-left">

            <div className="case-studies-work-label">
              <span />
              SELECTED WORK
            </div>

            <h2>
              Projects built around
              <br />
              <span>real business needs.</span>
            </h2>

          </div>

          <div className="case-studies-work-header-right">

            

            <p>
              Every project is different. Our approach starts by
              understanding the business, the problem and what the
              digital experience needs to achieve.
            </p>

          </div>

        </div>


        {/* =========================================
            PROJECTS
        ========================================= */}

        <div className="case-studies-work-list">

          {caseStudies.map((project, index) => (

            <article
              key={project.number}
              className={`case-study-project ${
                project.featured
                  ? "case-study-project-featured"
                  : "case-study-project-compact"
              } ${
                index % 2 !== 0
                  ? "case-study-project-reverse"
                  : ""
              }`}
            >

              {/* =====================================
                  IMAGE
              ===================================== */}

              <Link
                href={project.href}
                className="case-study-project-image"
                aria-label={`View ${project.title} case study`}
              >

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes={
                    project.featured
                      ? "(max-width: 768px) 100vw, 62vw"
                      : "(max-width: 768px) 100vw, 42vw"
                  }
                />

                <div className="case-study-project-image-overlay" />

                <div className="case-study-project-image-number">
                  {project.number}
                </div>

                <div className="case-study-project-image-arrow">
                  <ArrowUpRight size={19} />
                </div>

              </Link>


              {/* =====================================
                  CONTENT
              ===================================== */}

              <div className="case-study-project-content">

                <div className="case-study-project-meta">

                  <span>
                    {project.number}
                  </span>

                  <span>
                    {project.category}
                  </span>

                </div>


                <h3>
                  {project.title}
                </h3>


                <p>
                  {project.description}
                </p>


                {/* Services */}

                <div className="case-study-project-services">

                  {project.services.map((service) => (
                    <span key={service}>
                      {service}
                    </span>
                  ))}

                </div>


                {/* Link */}

                <Link
                  href={project.href}
                  className="case-study-project-link"
                >
                  View Full Case Study
                  <ArrowUpRight size={16} />
                </Link>

              </div>

            </article>

          ))}

        </div>


        {/* =========================================
            BOTTOM STATEMENT
        ========================================= */}

        <div className="case-studies-work-footer">

          <div className="case-studies-work-footer-line" />

          <p>
            From websites and SEO to social media and ongoing support,
            <strong>
              {" "}
              our work is built around what the business actually needs.
            </strong>
          </p>

        </div>

      </div>

    </section>
  );
}