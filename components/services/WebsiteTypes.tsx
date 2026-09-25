import Image from "next/image";
import Link from "next/link";
import "./WebsiteTypes.css";

function ArrowUpRight() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

const websiteTypes = [
  {
    number: "01",
    label: "Custom Web Design & Development",
    title: "Custom websites built around your requirements.",
    description:
      "For businesses that need more flexibility, we design and develop custom websites using modern technologies and solutions tailored to specific business requirements.",

    projects: [
      {
        image: "/works/tpic.png",
        title: "Custom Website",
      },
      {
        image: "/works/purse.png",
        title: "Custom Web Experience",
      },
    ],
  },

  {
    number: "02",
    label: "WORDPRESS",
    title: "Flexible websites that are easy to manage.",
    description:
      "We design and customize WordPress websites for businesses that need a flexible content management system with a professional and responsive user experience.",

    projects: [
      {
        image: "/works/hwcs.png",
        title: "WordPress Website",
      },
      {
        image: "/works/ehsaas.png",
        title: "WordPress Business Website",
      },
    ],
  },

  {
    number: "03",
    label: "E-COMMERCE",
    title: "Online stores designed for your customers.",
    description:
      "We create e-commerce experiences that organize products clearly, simplify navigation and provide a smooth shopping experience across devices.",

    projects: [
      {
        image: "/works/mit.png",
        title: "E-commerce Website",
      },
      {
        image: "/works/dream.png",
        title: "Online Store",
      },
    ],
  },

  {
    number: "04",
    label: "SHOPIFY",
    title: "Shopify stores designed around your brand.",
    description:
      "From store setup and theme customization to front-end improvements, we build Shopify experiences that align your products, brand and customer journey.",

    projects: [
      {
        image: "/works/verda.png",
        title: "Shopify Store",
      },
      {
        image: "/works/echonoak.png",
        title: "Shopify Experience",
      },
    ],
  },



];

export default function WebsiteTypes() {
  return (
    <section className="website-types">

      <div className="container">

        {/* =================================================
            SECTION HEADER
        ================================================= */}

        <div className="website-types-header">

          <div className="website-types-label">
            <span />
            WHAT WE BUILD
          </div>

          <div className="website-types-heading-row">

            <h2>
              Websites built for
              <br />
              different business needs.
            </h2>

            <p>
              From custom-coded experiences to WordPress,
              Shopify and e-commerce websites, we choose
              the right approach around your requirements.
            </p>

          </div>

        </div>


        {/* =================================================
            WEBSITE TYPES
        ================================================= */}

        <div className="website-types-list">

          {websiteTypes.map((type) => (

            <article
              className="website-type"
              key={type.number}
            >

              {/* -----------------------------------------
                  TYPE HEADER
              ----------------------------------------- */}

              <div className="website-type-header">

                <div className="website-type-number">
                  {type.number}
                </div>

                <div className="website-type-heading">

                  <span>
                    {type.label}
                  </span>

                  <h3>
                    {type.title}
                  </h3>

                </div>

                <p>
                  {type.description}
                </p>

              </div>


              {/* -----------------------------------------
                  TWO PROJECT IMAGES
              ----------------------------------------- */}

              <div className="website-type-projects">

                {type.projects.map((project, index) => (

                  <div
                    className="website-type-project"
                    key={project.image}
                  >
                    <div className="website-type-image">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="website-type-project-image"
                      />

                      <div className="website-type-image-overlay" />

                      <div className="website-type-project-meta">
                        <span>
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <ArrowUpRight />
                      </div>
                    </div>

                    <div className="website-type-project-footer">
                      <span>
                        {project.title}
                      </span>

                    </div>
                  </div>

                ))}

              </div>

            </article>

          ))}

        </div>


        {/* =================================================
            BOTTOM STATEMENT
        ================================================= */}

        <div className="website-types-footer">

          <div>
            <span>20+ PROJECTS</span>
            <span>DESIGN · DEVELOPMENT · DELIVERY</span>
          </div>

          <Link href="/case-studies">
            Explore All Work
            <ArrowUpRight />
          </Link>

        </div>

      </div>

    </section>
  );
}