import {
  FilePlus2,
  Package,
  Sparkles,
  LayoutTemplate,
  SearchCheck,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

import "./WebsiteMaintenanceWhatWeHandle.css";

const services = [
  {
    number: "01",
    icon: FilePlus2,
    title: "Page Creation",
    description:
      "Create new service pages, landing pages, campaign pages and website sections as your business grows.",
    tags: ["New Pages", "Landing Pages", "Sections"],
  },
  {
    number: "02",
    icon: Package,
    title: "Product Updates",
    description:
      "Add or update products, pricing, images, descriptions, categories and other product information.",
    tags: ["Products", "Pricing", "Categories"],
  },
  {
    number: "03",
    icon: Sparkles,
    title: "New Features",
    description:
      "Add new functionality, custom components, forms, filters, integrations and other features your website needs.",
    tags: ["Functionality", "Integrations", "Components"],
  },
  {
    number: "04",
    icon: LayoutTemplate,
    title: "Page Redesign",
    description:
      "Improve individual pages with better layouts, responsive design, user experience and conversion-focused changes.",
    tags: ["UI", "UX", "Responsive"],
  },
  {
    number: "05",
    icon: SearchCheck,
    title: "SEO Updates",
    description:
      "Improve the SEO foundations of your website through metadata, schema, headings, internal linking and technical recommendations.",
    tags: ["Meta", "Schema", "On-Page SEO"],
  },
  {
    number: "06",
    icon: Wrench,
    title: "Technical Support",
    description:
      "Handle bugs, responsive issues, performance improvements, API changes, integrations and other technical requirements.",
    tags: ["Fixes", "Performance", "APIs"],
  },
];

export default function WebsiteMaintenanceWhatWeHandle() {
  return (
    <section className="website-maintenance-handle">

      <div className="container">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="website-maintenance-handle-header">

          <div>

            <div className="section-eyebrow">
              <span />
              WHAT WE HANDLE
            </div>

            <h2>
              More Than Website
              <br />
              Maintenance.
            </h2>

          </div>

          <div className="website-maintenance-handle-intro">

            <p>
              Websites rarely stay the same after launch. Products
              change, new pages are needed, campaigns come and go,
              designs evolve and technical requirements change.
            </p>

            <p>
              We help you make those changes without having to
              manage the technical side yourself.
            </p>

          </div>

        </div>


        {/* =================================================
            SERVICE GRID
        ================================================= */}

        <div className="website-maintenance-handle-grid">

          {services.map((service) => {

            const Icon = service.icon;

            return (
              <article
                className="website-maintenance-handle-card"
                key={service.number}
              >

                {/* Top */}

                <div className="website-maintenance-handle-card-top">

                  <span className="website-maintenance-handle-number">
                    {service.number}
                  </span>

                  <div className="website-maintenance-handle-icon">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                </div>


                {/* Content */}

                <div className="website-maintenance-handle-card-content">

                  <h3>
                    {service.title}
                  </h3>

                  <p>
                    {service.description}
                  </p>

                </div>


                {/* Tags */}

                <div className="website-maintenance-handle-tags">

                  {service.tags.map((tag) => (
                    <span key={tag}>
                      {tag}
                    </span>
                  ))}

                </div>


                {/* Arrow */}

                <div className="website-maintenance-handle-arrow">
                  <ArrowUpRight size={18} />
                </div>

              </article>
            );

          })}

        </div>


        {/* =================================================
            BOTTOM STATEMENT
        ================================================= */}

        <div className="website-maintenance-handle-bottom">

          <span className="website-maintenance-handle-bottom-line" />

          <p>
            <strong>You don't need a new website every time something changes.</strong>{" "}
            Sometimes, you simply need the existing one to do more.
          </p>

        </div>

      </div>

    </section>
  );
}