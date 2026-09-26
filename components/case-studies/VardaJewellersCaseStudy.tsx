"use client";

import Image from "next/image";
import Link from "next/link";
import StartProjectButton from "../contact/StartProjectButton";
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  Code2,
  Gem,
  Heart,
  Layers3,
  Monitor,
  ShoppingBag,
  Sparkles,
  Store,
} from "lucide-react";

import "./VardaJewellersCaseStudy.css";

const projectHighlights = [
  "Premium UI",
  "Shopify",
  "E-commerce",
  "Custom Development",
];

const projectDetails = [
  {
    label: "Industry",
    value: "Luxury Jewellery",
  },
  {
    label: "Platform",
    value: "Shopify",
  },
  {
    label: "Project",
    value: "E-commerce",
  },
  {
    label: "Status",
    value: "Ongoing",
  },
];

const services = [
  {
    number: "01",
    icon: <Sparkles size={20} />,
    title: "Premium Design",
    text: "A refined digital experience created around the premium nature of the jewellery brand.",
  },
  {
    number: "02",
    icon: <Store size={20} />,
    title: "Shopify Development",
    text: "The complete e-commerce experience is developed on Shopify.",
  },
  {
    number: "03",
    icon: <ShoppingBag size={20} />,
    title: "E-commerce",
    text: "A structured shopping experience designed around product discovery and purchase.",
  },
  {
    number: "04",
    icon: <Code2 size={20} />,
    title: "Custom Development",
    text: "Custom front-end development and Shopify customisation built around project requirements.",
  },
];

const experiencePoints = [
  "Premium product presentation",
  "Structured product discovery",
  "Collection-based shopping",
  "Product detail experience",
  "Wishlist interaction",
  "Add-to-cart experience",
  "Bespoke jewellery journey",
  "Responsive experience",
];

const developmentPoints = [
  "Shopify theme development",
  "Custom Liquid development",
  "Custom CSS",
  "Responsive layouts",
  "Product and collection templates",
  "E-commerce functionality",
];

function ProjectImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`vj-image-wrap ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="vj-image"
      />
    </div>
  );
}

export default function VardhaJewelsCaseStudy() {
  return (
    <div className="vj-page">
      {/* HERO */}
      <section className="vj-hero">
        <div className="vj-container">
          <div className="vj-hero-grid">
            <div className="vj-hero-content">
              <div className="vj-eyebrow">
                <span />
                CASE STUDY
              </div>

              <h1>
                Premium jewellery.
                <br />
                <span>Digital experience.</span>
              </h1>

              <p className="vj-hero-description">
                A premium jewellery e-commerce experience fully developed on
                Shopify, combining luxury presentation, product discovery and
                a seamless online shopping journey.
              </p>

              <div className="vj-hero-tags">
                {projectHighlights.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="vj-hero-actions">

                <StartProjectButton className="vj-btn vj-btn-primary">
                  Start a Project
                </StartProjectButton>


                <Link href="/case-studies" className="vj-btn vj-btn-secondary">
                  View Our Work
                  <ArrowDownRight size={17} />
                </Link>
              </div>
            </div>

            <div className="vj-hero-visual">
              <ProjectImage
                src="/works/verda.png"
                alt="Vardha Jewels Shopify website"
              />

              <div className="vj-floating-card">
                <div className="vj-floating-icon">
                  <Gem size={18} />
                </div>

                <div>
                  <span>PROJECT STATUS</span>
                  <strong>ONGOING</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT INFO */}
      <section className="vj-project-info">
        <div className="vj-container">
          <div className="vj-info-grid">
            {projectDetails.map((item) => (
              <div className="vj-info-item" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="vj-section vj-intro">
        <div className="vj-container">
          <div className="vj-section-heading">
            <div className="vj-section-number">01 / OVERVIEW</div>

            <h2>
              Building a premium
              <br />
              <span>digital jewellery experience.</span>
            </h2>

            <p>
              Vardha Jewels is an ongoing Shopify e-commerce project focused
              on creating a premium online destination for jewellery discovery
              and shopping.
            </p>
          </div>

          <div className="vj-intro-grid">
            <ProjectImage
              src="/works/verda.png"
              alt="Vardha Jewels homepage"
            />

            <div className="vj-intro-copy">
              <div className="vj-large-number">01</div>

              <h3>Designed around the product.</h3>

              <p>
                Jewellery requires a digital experience where presentation,
                detail and trust work together. The website is structured to
                give products the visual focus they deserve while keeping the
                shopping journey simple.
              </p>

              <p>
                The project combines premium visual design with Shopify's
                e-commerce foundation and custom development.
              </p>

              <div className="vj-check-list">
                <div>
                  <Check size={16} />
                  Premium visual presentation
                </div>

                <div>
                  <Check size={16} />
                  Shopify commerce foundation
                </div>

                <div>
                  <Check size={16} />
                  Responsive experience
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="vj-section vj-services-section">
        <div className="vj-container">
          <div className="vj-section-topline">
            <div className="vj-section-number">02 / WHAT WE BUILT</div>

            <p>
              From visual direction to Shopify development, the project brings
              the complete digital experience together.
            </p>
          </div>

          <div className="vj-services-grid">
            {services.map((service) => (
              <article className="vj-service-card" key={service.number}>
                <div className="vj-service-top">
                  <span>{service.number}</span>

                  <div className="vj-service-icon">{service.icon}</div>
                </div>

                <h3>{service.title}</h3>

                <p>{service.text}</p>

                <ArrowDownRight className="vj-card-arrow" size={20} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VISUAL EXPERIENCE */}
      <section className="vj-section vj-visual-section">
        <div className="vj-container">
          <div className="vj-section-heading compact">
            <div className="vj-section-number">03 / VISUAL EXPERIENCE</div>

            <h2>
              Premium design,
              <br />
              <span>built for discovery.</span>
            </h2>
          </div>

          <div className="vj-gallery">
            <ProjectImage
              src="/case-study-banner/verda-colection.png"
              alt="Vardha Jewels collection page"
              className="vj-gallery-large"
            />

            <ProjectImage
              src="/case-study-banner/verda-product-grid.png"
              alt="Vardha Jewels product grid"
            />
          </div>
        </div>
      </section>

      {/* PRODUCT EXPERIENCE */}
      <section className="vj-section vj-product-section">
        <div className="vj-container">
          <div className="vj-product-grid">
            <div className="vj-product-content">
              <div className="vj-section-number">04 / PRODUCT EXPERIENCE</div>

              <h2>
                Make every
                <br />
                <span>product count.</span>
              </h2>

              <p>
                The product experience is designed to give customers a clear
                view of the jewellery while making important shopping actions
                easy to access.
              </p>

              <div className="vj-feature-list">
                {experiencePoints.map((point) => (
                  <div key={point}>
                    <Check size={15} />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <ProjectImage
              src="/case-study-banner/verda-product.png"
              alt="Vardha Jewels product page"
            />
          </div>
        </div>
      </section>

      {/* BESPOKE */}
      <section className="vj-section vj-bespoke">
        <div className="vj-container">
          <div className="vj-bespoke-grid">
            <ProjectImage
              src="/case-study-banner/verda-bespok.png"
              alt="Vardha Jewels bespoke jewellery experience"
            />

            <div className="vj-bespoke-content">
              <div className="vj-section-number">05 / BESPOKE EXPERIENCE</div>

              <div className="vj-bespoke-icon">
                <Heart size={21} />
              </div>

              <h2>
                Beyond
                <br />
                <span>e-commerce.</span>
              </h2>

              <p>
                Jewellery is not always a straightforward online purchase.
                The experience also needs to support customers looking for
                personalised guidance and bespoke services.
              </p>

              <div className="vj-bespoke-points">
                <div>
                  <strong>01</strong>
                  <span>Collection discovery</span>
                </div>

                <div>
                  <strong>02</strong>
                  <span>Bespoke consultation</span>
                </div>

                <div>
                  <strong>03</strong>
                  <span>Appointment journey</span>
                </div>
              </div>

              <Link href="/contact" className="vj-text-link">
                Discuss a similar project
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DEVELOPMENT */}
      <section className="vj-section vj-development">
        <div className="vj-container">
          <div className="vj-development-header">
            <div>
              <div className="vj-section-number">06 / DEVELOPMENT</div>

              <h2>
                Fully developed
                <br />
                <span>on Shopify.</span>
              </h2>
            </div>

            <p>
              The project uses Shopify as the commerce foundation with custom
              development and theme-level implementation to create the
              required experience.
            </p>
          </div>

          <div className="vj-development-grid">
            <div className="vj-tech-panel">
              <div className="vj-tech-orb">
                <Code2 size={28} />
              </div>

              <span>TECHNOLOGY</span>

              <h3>Shopify + Custom Development</h3>

              <div className="vj-tech-tags">
                <span>SHOPIFY</span>
                <span>LIQUID</span>
                <span>CSS</span>
                <span>RESPONSIVE</span>
                <span>E-COMMERCE</span>
              </div>
            </div>

            <div className="vj-development-list">
              {developmentPoints.map((point, index) => (
                <div key={point}>
                  <span>0{index + 1}</span>
                  <strong>{point}</strong>
                  <Check size={16} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE */}
      <section className="vj-section vj-mobile">
        <div className="vj-container">
          <div className="vj-mobile-grid">
            <div className="vj-mobile-content">
              <div className="vj-section-number">07 / RESPONSIVE EXPERIENCE</div>

              <h2>
                Designed to work
                <br />
                <span>across every screen.</span>
              </h2>

              <p>
                The experience is designed to remain visually consistent and
                easy to use across desktop, tablet and mobile devices.
              </p>

              <div className="vj-responsive-points">
                <span>DESKTOP</span>
                <span>TABLET</span>
                <span>MOBILE</span>
              </div>
            </div>

            <ProjectImage
              src="/case-study-banner/verda-responsive.png"
              alt="Vardha Jewels mobile experience"
            />
          </div>
        </div>
      </section>

      {/* ONGOING */}
      <section className="vj-section vj-ongoing">
        <div className="vj-container">
          <div className="vj-ongoing-card">
            <div className="vj-ongoing-left">
              <div className="vj-status">
                <span />
                ONGOING PROJECT
              </div>

              <h2>
                Built today.
                <br />
                <span>Still evolving tomorrow.</span>
              </h2>

              <p>
                Vardha Jewels is an ongoing project. As the business and its
                digital requirements evolve, the Shopify experience continues
                to be improved and developed.
              </p>
            </div>

            <div className="vj-ongoing-right">
              <div className="vj-ongoing-stat">
                <strong>SHOPIFY</strong>
                <span>Commerce Platform</span>
              </div>

              <div className="vj-ongoing-stat">
                <strong>ONGOING</strong>
                <span>Development Status</span>
              </div>

              <div className="vj-ongoing-stat">
                <strong>GROWQWIQ</strong>
                <span>Design & Development</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL */}
      <section className="vj-final">
        <div className="vj-container">
          <div className="vj-final-content">
            <div className="vj-final-mark">
              <Gem size={25} />
            </div>

            <div className="vj-section-number">GROWQWIQ / CASE STUDY</div>

            <h2>
              Digital experiences
              <br />
              <span>designed to grow.</span>
            </h2>

            <p>
              Have a Shopify project that needs more than a standard theme?
              Let's build something around your brand and your business.
            </p>

            <Link href="/contact" className="vj-btn vj-btn-light">
              Start Your Project
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}