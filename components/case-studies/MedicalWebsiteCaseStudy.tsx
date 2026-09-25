"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Code2,
  Layout,
  Monitor,
  Package,
  Smartphone,
  Sparkles,
  ShieldCheck,
  Stethoscope,
  BriefcaseBusiness,
  Search,
} from "lucide-react";

import Image from "next/image";

import "./MedicalWebsiteCaseStudy.css";

const projectDetails = [
  ["INDUSTRY", "Medical / Healthcare"],
  ["PROJECT TYPE", "B2B Website"],
  ["FOCUS", "Products & Business"],
  ["STATUS", "Developed"],
];

const challengeCards = [
  {
    number: "01",
    icon: <Stethoscope />,
    title: "Professional Presence",
    text: "A polished digital presence suitable for a medical and healthcare-focused business.",
  },
  {
    number: "02",
    icon: <Package />,
    title: "Product Communication",
    text: "Products and related information presented through a clear and structured experience.",
  },
  {
    number: "03",
    icon: <BriefcaseBusiness />,
    title: "Business Communication",
    text: "Clear paths for visitors to understand the business and get in touch.",
  },
];

const productPoints = [
  "Professional visual presentation",
  "Product-focused structure",
  "Clear information hierarchy",
  "Simple navigation",
  "Responsive interface",
  "Business enquiry journey",
];

const capabilities = [
  {
    number: "01",
    icon: <Sparkles />,
    title: "Professional Design",
    text: "Clean visual direction built around the professional nature of the medical industry.",
  },
  {
    number: "02",
    icon: <Package />,
    title: "Product Presentation",
    text: "A product-focused structure that makes the offering easier to discover.",
  },
  {
    number: "03",
    icon: <Layout />,
    title: "Clear Information",
    text: "Content organised to make company and product information easier to navigate.",
  },
  {
    number: "04",
    icon: <Smartphone />,
    title: "Responsive Development",
    text: "A consistent experience across desktop, tablet and mobile.",
  },
];

const developmentPoints = [
  "Modern component-based development",
  "Responsive layouts",
  "Structured page architecture",
  "Reusable UI components",
  "Product-focused sections",
  "Mobile-friendly implementation",
];

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Responsive Design",
  "Component Development",
];

const responsivePoints = [
  {
    icon: <Monitor />,
    title: "Desktop",
    text: "Structured layouts for larger screens.",
  },
  {
    icon: <Layout />,
    title: "Tablet",
    text: "Flexible layouts across medium screens.",
  },
  {
    icon: <Smartphone />,
    title: "Mobile",
    text: "Readable and usable mobile experience.",
  },
];

export default function MedicalWebsiteCaseStudy() {
  return (
    <main className="medical-page">

      {/* HERO */}

      <section className="medical-hero">
        <div className="medical-container">

          <div className="medical-hero-grid">

            <div className="medical-hero-content">

              <div className="medical-eyebrow">
                <span />
                MEDICAL · B2B WEBSITE
              </div>

              <h1>
                A professional
                <br />
                <span>digital experience.</span>
              </h1>

              <p>
                A responsive medical B2B website designed and developed to
                present healthcare products, company information and business
                content through a clear and professional digital experience.
              </p>

              <div className="medical-hero-tags">
                <span>MEDICAL</span>
                <span>B2B</span>
                <span>PRODUCTS</span>
                <span>RESPONSIVE</span>
              </div>

              <div className="medical-hero-actions">
                <Link
                  href="/contact"
                  className="medical-btn medical-btn-primary"
                >
                  Start a Project
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/case-studies"
                  className="medical-btn medical-btn-secondary"
                >
                  View Our Work
                  <ChevronRight size={17} />
                </Link>
              </div>

            </div>

            {/* ONLY IMAGE ON ENTIRE PAGE */}

            <div className="medical-hero-visual">

              <div className="medical-hero-image">
                <Image
                  src="/works/45-ibn.png"
                  alt="IBN Medical website"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 52vw"
                />
              </div>

              <div className="medical-floating-card">
                <div className="medical-floating-icon">
                  <ShieldCheck size={18} />
                </div>

                <div>
                  <span>PROJECT TYPE</span>
                  <strong>MEDICAL B2B</strong>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* PROJECT SNAPSHOT */}

      <section className="medical-project-info">
        <div className="medical-container">

          <div className="medical-info-grid">
            {projectDetails.map(([label, value]) => (
              <div className="medical-info-item" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* CHALLENGE */}

      <section className="medical-section medical-challenge">
        <div className="medical-container">

          <div className="medical-section-heading">
            <div className="medical-section-number">
              01 / THE CHALLENGE
            </div>

            <h2>
              Building trust
              <br />
              <span>through digital presentation.</span>
            </h2>

            <p>
              Medical and healthcare businesses need digital experiences that
              communicate information clearly while maintaining a professional
              and trustworthy visual presence.
            </p>
          </div>

          <div className="medical-challenge-grid">

            {challengeCards.map((item) => (
              <article
                className="medical-challenge-card"
                key={item.number}
              >
                <div className="medical-card-top">
                  <span>{item.number}</span>
                  <div>{item.icon}</div>
                </div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>
              </article>
            ))}

          </div>

        </div>
      </section>


      {/* APPROACH */}

      <section className="medical-section medical-approach">
        <div className="medical-container">

          <div className="medical-section-number">
            02 / THE APPROACH
          </div>

          <div className="medical-approach-grid">

            <div className="medical-approach-content">

              <h2>
                Professional design.
                <br />
                <span>Clear information.</span>
              </h2>

              <p>
                The website was designed around the needs of a medical B2B
                audience, combining a clean visual direction with structured
                content and straightforward navigation.
              </p>

              <div className="medical-approach-flow">

                {[
                  "Business",
                  "Products",
                  "Information",
                  "Enquiry",
                ].map((item, index) => (
                  <div key={item} className="medical-flow-item">
                    <span>0{index + 1}</span>
                    <strong>{item}</strong>
                    {index !== 3 && <ChevronRight size={18} />}
                  </div>
                ))}

              </div>

            </div>

            <div className="medical-approach-card">

              <div className="medical-approach-icon">
                <Package size={30} />
              </div>

              <span>CORE EXPERIENCE</span>

              <strong>
                Business → Product → Information → Enquiry
              </strong>

              <p>
                A straightforward journey designed around how visitors
                understand a medical business and its offering.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* PRODUCT EXPERIENCE */}

      <section className="medical-section medical-product">
        <div className="medical-container">

          <div className="medical-section-heading medical-centered">

            <div className="medical-section-number">
              03 / PRODUCT EXPERIENCE
            </div>

            <h2>
              Putting the
              <br />
              <span>product first.</span>
            </h2>

            <p>
              The website puts the medical product offering at the centre
              of the experience, creating a clear path from discovery to
              product information and business enquiry.
            </p>

          </div>

          <div className="medical-product-points">

            {productPoints.map((point, index) => (
              <div key={point} className="medical-product-point">

                <span>0{index + 1}</span>

                <div>
                  <Check size={17} />
                  <strong>{point}</strong>
                </div>

              </div>
            ))}

          </div>

        </div>
      </section>


      {/* WHAT WE BUILT */}

      <section className="medical-section medical-capabilities">
        <div className="medical-container">

          <div className="medical-section-heading">

            <div className="medical-section-number">
              04 / WHAT WE BUILT
            </div>

            <h2>
              A complete digital
              <br />
              <span>business experience.</span>
            </h2>

          </div>

          <div className="medical-capability-grid">

            {capabilities.map((item) => (
              <article
                className="medical-capability-card"
                key={item.number}
              >

                <div className="medical-capability-top">
                  <span>{item.number}</span>

                  <div className="medical-capability-icon">
                    {item.icon}
                  </div>
                </div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>

              </article>
            ))}

          </div>

        </div>
      </section>


      {/* DEVELOPMENT */}

      <section className="medical-section medical-development">
        <div className="medical-container">

          <div className="medical-development-grid">

            <div>

              <div className="medical-section-number">
                05 / DEVELOPMENT
              </div>

              <h2>
                From design
                <br />
                <span>to development.</span>
              </h2>

              <p>
                The visual experience was translated into a structured,
                responsive website with reusable components and a
                mobile-first approach.
              </p>

            </div>

            <div className="medical-development-list">

              {developmentPoints.map((point) => (
                <div key={point}>
                  <Check size={17} />
                  <span>{point}</span>
                </div>
              ))}

            </div>

          </div>

        </div>
      </section>


      {/* TECHNOLOGY */}

      <section className="medical-section medical-technology">
        <div className="medical-container">

          <div className="medical-technology-grid">

            <div>

              <div className="medical-section-number">
                06 / TECHNOLOGY
              </div>

              <h2>
                Built with
                <br />
                <span>modern technology.</span>
              </h2>

              <p>
                A modern component-based architecture focused on
                maintainability, responsiveness and a structured experience.
              </p>

            </div>

            <div className="medical-tech-panel">

              <div className="medical-tech-icon">
                <Code2 size={30} />
              </div>

              <div className="medical-tech-tags">
                {technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* RESPONSIVE */}

      <section className="medical-section medical-responsive">
        <div className="medical-container">

          <div className="medical-section-heading">

            <div className="medical-section-number">
              07 / RESPONSIVE EXPERIENCE
            </div>

            <h2>
              One experience.
              <br />
              <span>Every screen.</span>
            </h2>

            <p>
              The website was designed to maintain its structure,
              readability and usability across desktop, tablet and
              mobile devices.
            </p>

          </div>

          <div className="medical-responsive-grid">

            {responsivePoints.map((item) => (
              <article key={item.title}>

                <div className="medical-responsive-icon">
                  {item.icon}
                </div>

                <strong>{item.title}</strong>

                <p>{item.text}</p>

              </article>
            ))}

          </div>

        </div>
      </section>


      {/* RESULT */}

      <section className="medical-section medical-result">
        <div className="medical-container">

          <div className="medical-result-card">

            <div className="medical-result-icon">
              <Monitor size={24} />
            </div>

            <div className="medical-section-number">
              08 / THE RESULT
            </div>

            <h2>
              A stronger digital presence
              <br />
              <span>for a medical business.</span>
            </h2>

            <p>
              The project created a cleaner, more structured and professional
              digital experience focused on products, business information
              and customer communication.
            </p>

            <div className="medical-result-stats">

              <div>
                <strong>B2B</strong>
                <span>Business Focus</span>
              </div>

              <div>
                <strong>PRODUCT</strong>
                <span>Focused Experience</span>
              </div>

              <div>
                <strong>RESPONSIVE</strong>
                <span>Multi-device</span>
              </div>

              <div>
                <strong>MODERN</strong>
                <span>Web Experience</span>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* FINAL CTA */}

      <section className="medical-final">
        <div className="medical-container">

          <div className="medical-final-content">

            <div className="medical-final-mark">
              <Sparkles size={24} />
            </div>

            <div className="medical-section-number">
              GROWQWIQ / CASE STUDY
            </div>

            <h2>
              Your industry deserves
              <br />
              <span>a better digital experience.</span>
            </h2>

            <p>
              We design and develop professional digital experiences for
              businesses that need clarity, credibility and a stronger
              online presence.
            </p>

            <Link
              href="/contact"
              className="medical-btn medical-btn-light"
            >
              Start Your Project
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
}