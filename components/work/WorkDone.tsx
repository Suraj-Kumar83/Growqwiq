"use client";

import Image from "next/image";

import "./WorkDone.css";

const caseStudies = [
  {
    number: "01",
    category: "SHOPIFY E-COMMERCE",
    title: "Premium Jewellery Store",
    description:
      "A premium Shopify jewellery store designed for luxury presentation, easy product discovery and a seamless shopping experience.",
    services: ["Shopify", "E-commerce", "Custom Development"],
    tags: ["ONGOING", "SHOPIFY", "JEWELLERY"],
    image: "/works/verda.png",
    featured: false,
  },
  {
    number: "02",
    category: "INSTITUTIONAL WEB DEVELOPMENT",
    title: "HNBGU Digital Platforms",
    description:
      "Three dynamic Next.js websites built for HNBGU initiatives, with structured content, clear navigation and responsive digital experiences.",
    services: ["Next.js", "UI/UX", "Development"],
    tags: ["3 PLATFORMS", "NEXT.JS", "INSTITUTIONAL"],
    image: "/works/tpic-purse.png",
    featured: true,
  },
  {
    number: "03",
    category: "WEBSITE REDESIGN",
    title: "Roshanak System",
    description:
      "A complete website transformation focused on premium visual design, stronger content structure and a more modern user experience.",
    services: ["UI/UX", "Redesign", "Development"],
    tags: ["BEFORE → AFTER", "PREMIUM REDESIGN"],
    image: "/works/roshnak.png",
    featured: false,
  },
  {
    number: "04",
    category: "MEDICAL · B2B WEBSITE",
    title: "Medical Digital Experience",
    description:
      "A professional responsive website created to present a medical business, its products, information and digital presence clearly.",
    services: ["Next.js", "UI/UX", "Development"],
    tags: ["MEDICAL", "B2B", "NEXT.JS"],
    image: "/works/ibn.png",
    featured: false,
  },
  {
    number: "05",
    category: "PREMIUM E-COMMERCE",
    title: "Handmade World Craft Supplies",
    description:
      "A premium WordPress e-commerce experience created for gifting, wedding stationery and handcrafted products.",
    services: ["WordPress", "E-commerce", "UI/UX"],
    tags: ["WORDPRESS", "E-COMMERCE", "GIFTING"],
    image: "/works/hwcs.png",
    featured: true,
  },
];

export default function WorkDone() {
  return (
    <section className="case-studies-work" id="case-studies">
      <div className="container case-studies-work-container">

        {/* SECTION HEADER */}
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
              A selection of websites, e-commerce experiences and digital
              growth projects built around different business goals.
            </p>
          </div>
        </div>

        {/* PROJECTS */}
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
              {/* IMAGE */}
              <div className="case-study-project-image">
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
              </div>

              {/* CONTENT */}
              <div className="case-study-project-content">

                <div className="case-study-project-meta">
                  <span>{project.number}</span>
                  <span>{project.category}</span>
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                {/* SERVICES */}
                <div className="case-study-project-services">
                  {project.services.map((service) => (
                    <span key={service}>
                      {service}
                    </span>
                  ))}
                </div>

                {/* TAGS */}
                {project.tags && project.tags.length > 0 && (
                  <div className="case-study-project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                )}

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}