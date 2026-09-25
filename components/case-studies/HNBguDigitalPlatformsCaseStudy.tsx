"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Check,
  ChevronRight,
  Code2,
  Database,
  Layout,
  Monitor,
  RefreshCw,
  Smartphone,
  Sparkles,
} from "lucide-react";

import "./HNBguDigitalPlatformsCaseStudy.css";

const platforms = [
  {
    number: "01",
    name: "DACE HNBGU",
    title: "Dr. Ambedkar Centre of Excellence",
    description:
      "A dedicated institutional platform designed to present programmes, eligibility, selection procedures, activities, faculty and other important information in a structured digital experience.",
    image: "/case-study-banner/dace-banner.png",
    tags: ["NEXT.JS", "DYNAMIC", "INSTITUTIONAL"],
  },
  {
    number: "02",
    name: "TPIC E-CELL",
    title: "Technology Pre-Incubation Cell",
    description:
      "A dedicated digital platform for the university's technology and entrepreneurship ecosystem, designed around its initiatives, activities and institutional communication.",
    image: "/case-study-banner/tpic.png",
    tags: ["NEXT.JS", "DYNAMIC", "ENTREPRENEURSHIP"],
  },
  {
    number: "03",
    name: "DST–PURSE HNBGU",
    title: "Research & Scientific Excellence",
    description:
      "A dedicated institutional platform presenting the research initiative, its activities, facilities and information through a structured digital experience.",
    image: "/case-study-banner/purse-banner.png",
    tags: ["NEXT.JS", "DYNAMIC", "RESEARCH"],
  },
];

const capabilities = [
  {
    number: "01",
    title: "Institutional Structure",
    description:
      "Information architecture designed around the requirements and purpose of each university initiative.",
    icon: <Layout size={20} />,
  },
  {
    number: "02",
    title: "Dynamic Content",
    description:
      "A flexible development foundation designed to support changing institutional content and information.",
    icon: <RefreshCw size={20} />,
  },
  {
    number: "03",
    title: "Responsive Experience",
    description:
      "Interfaces designed to provide a consistent experience across desktop, tablet and mobile devices.",
    icon: <Smartphone size={20} />,
  },
  {
    number: "04",
    title: "Modern Development",
    description:
      "Next.js-based development used to create structured and scalable digital platforms.",
    icon: <Code2 size={20} />,
  },
];

const developmentStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Responsive Design",
  "Dynamic Content",
];

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description: "Understand institutional requirements and audience.",
  },
  {
    number: "02",
    title: "Structure",
    description: "Organise information and define the experience.",
  },
  {
    number: "03",
    title: "Design",
    description: "Create the visual system and interface.",
  },
  {
    number: "04",
    title: "Develop",
    description: "Build the platform using Next.js.",
  },
  {
    number: "05",
    title: "Make Dynamic",
    description: "Structure content for ongoing updates.",
  },
  {
    number: "06",
    title: "Responsive",
    description: "Adapt the experience across devices.",
  },
  {
    number: "07",
    title: "Refine",
    description: "Test, improve and prepare the final experience.",
  },
];

function CaseImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`hnbgu-image-wrap ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="hnbgu-image"
      />
    </div>
  );
}

export default function HNBguDigitalPlatformsCaseStudy() {
  return (
    <div className="hnbgu-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="hnbgu-hero">

        <div className="hnbgu-container">

          <div className="hnbgu-hero-grid">

            <div className="hnbgu-hero-content">

              <div className="hnbgu-eyebrow">
                <span />
                INSTITUTIONAL WEB DEVELOPMENT
              </div>

              <h1>
                Three platforms.
                <br />
                <span>One digital foundation.</span>
              </h1>

              <p>
                Designing and developing dynamic digital platforms for
                Hemvati Nandan Bahuguna Garhwal University, built around
                institutional requirements, structured information and
                modern user experiences.
              </p>

              <div className="hnbgu-hero-tags">
                <span>NEXT.JS</span>
                <span>DYNAMIC</span>
                <span>RESPONSIVE</span>
                <span>INSTITUTIONAL</span>
              </div>

              <div className="hnbgu-hero-actions">

                <Link
                  href="/contact"
                  className="hnbgu-btn hnbgu-btn-primary"
                >
                  Start a Project
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/case-studies"
                  className="hnbgu-btn hnbgu-btn-secondary"
                >
                  View Our Work
                  <ChevronRight size={17} />
                </Link>

              </div>

            </div>

            <div className="hnbgu-hero-visual">

              <CaseImage
                src="/works/tpic-purse.png"
                alt="HNBGU digital platforms"
              />

              <div className="hnbgu-floating-card">

                <div className="hnbgu-floating-icon">
                  <Sparkles size={18} />
                </div>

                <div>
                  <span>PROJECT TYPE</span>
                  <strong>INSTITUTIONAL PLATFORMS</strong>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          PROJECT INFO
      ===================================================== */}

      <section className="hnbgu-project-info">

        <div className="hnbgu-container">

          <div className="hnbgu-info-grid">

            <div className="hnbgu-info-item">
              <span>ORGANISATION</span>
              <strong>HNBGU</strong>
            </div>

            <div className="hnbgu-info-item">
              <span>PLATFORMS</span>
              <strong>3 Digital Platforms</strong>
            </div>

            <div className="hnbgu-info-item">
              <span>TECHNOLOGY</span>
              <strong>Next.js</strong>
            </div>

            <div className="hnbgu-info-item">
              <span>TYPE</span>
              <strong>Dynamic Websites</strong>
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CHALLENGE
      ===================================================== */}

      <section className="hnbgu-section hnbgu-challenge">

        <div className="hnbgu-container">

          <div className="hnbgu-section-heading">

            <div className="hnbgu-section-number">
              01 / THE CHALLENGE
            </div>

            <h2>
              Institutional requirements
              <br />
              <span>needed digital clarity.</span>
            </h2>

            <p>
              University initiatives have different audiences, information
              requirements and purposes. The challenge was to translate those
              requirements into modern digital platforms without losing the
              clarity and structure expected from institutional communication.
            </p>

          </div>


          <div className="hnbgu-challenge-grid">

            <div className="hnbgu-challenge-card">

              <div className="hnbgu-challenge-number">
                01
              </div>

              <h3>
                Different purposes
              </h3>

              <p>
                Each initiative required its own information structure,
                content hierarchy and digital experience.
              </p>

            </div>


            <div className="hnbgu-challenge-card">

              <div className="hnbgu-challenge-number">
                02
              </div>

              <h3>
                Structured information
              </h3>

              <p>
                Important institutional information needed to remain clear,
                accessible and easy to navigate.
              </p>

            </div>


            <div className="hnbgu-challenge-card">

              <div className="hnbgu-challenge-number">
                03
              </div>

              <h3>
                Evolving content
              </h3>

              <p>
                The platforms needed a foundation capable of supporting
                changing information and ongoing institutional updates.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          THREE PLATFORMS
      ===================================================== */}

      <section className="hnbgu-section hnbgu-platforms">

        <div className="hnbgu-container">

          <div className="hnbgu-section-heading hnbgu-centered">

            <div className="hnbgu-section-number">
              02 / THREE DIGITAL PLATFORMS
            </div>

            <h2>
              Different initiatives.
              <br />
              <span>Different experiences.</span>
            </h2>

            <p>
              Three platforms were designed and developed for different
              university initiatives, with each experience structured around
              its own purpose and audience.
            </p>

          </div>


          <div className="hnbgu-platform-list">

            {platforms.map((platform) => (

              <article
                className="hnbgu-platform"
                key={platform.number}
              >

                <div className="hnbgu-platform-content">

                  <div className="hnbgu-platform-number">
                    {platform.number}
                  </div>

                  <div className="hnbgu-platform-label">
                    {platform.name}
                  </div>

                  <h3>
                    {platform.title}
                  </h3>

                  <p>
                    {platform.description}
                  </p>

                  <div className="hnbgu-platform-tags">

                    {platform.tags.map((tag) => (
                      <span key={tag}>
                        {tag}
                      </span>
                    ))}

                  </div>

                </div>


                <CaseImage
                  src={platform.image}
                  alt={platform.title}
                  className="hnbgu-platform-image"
                />

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          REQUIREMENTS TO EXPERIENCE
      ===================================================== */}

      <section className="hnbgu-section hnbgu-approach">

        <div className="hnbgu-container">

          <div className="hnbgu-approach-header">

            <div>

              <div className="hnbgu-section-number">
                03 / FROM REQUIREMENTS TO EXPERIENCE
              </div>

              <h2>
                Built around the
                <br />
                <span>institution.</span>
              </h2>

            </div>

            <p>
              The websites were not treated as generic templates. Each
              platform was structured around its purpose, audience,
              information and institutional requirements.
            </p>

          </div>


          <div className="hnbgu-flow">

            <div className="hnbgu-flow-item">
              <span>01</span>
              <strong>Requirements</strong>
            </div>

            <div className="hnbgu-flow-line" />

            <div className="hnbgu-flow-item">
              <span>02</span>
              <strong>Structure</strong>
            </div>

            <div className="hnbgu-flow-line" />

            <div className="hnbgu-flow-item">
              <span>03</span>
              <strong>Design</strong>
            </div>

            <div className="hnbgu-flow-line" />

            <div className="hnbgu-flow-item">
              <span>04</span>
              <strong>Development</strong>
            </div>

            <div className="hnbgu-flow-line" />

            <div className="hnbgu-flow-item">
              <span>05</span>
              <strong>Digital Experience</strong>
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CAPABILITIES
      ===================================================== */}

      <section className="hnbgu-section hnbgu-capabilities">

        <div className="hnbgu-container">

          <div className="hnbgu-section-heading">

            <div className="hnbgu-section-number">
              04 / DIGITAL FOUNDATION
            </div>

            <h2>
              Built to be
              <br />
              <span>dynamic and scalable.</span>
            </h2>

            <p>
              The development approach focused on creating a flexible
              foundation that could support ongoing institutional content,
              updates and future requirements.
            </p>

          </div>


          <div className="hnbgu-capability-grid">

            {capabilities.map((item) => (

              <article
                className="hnbgu-capability-card"
                key={item.number}
              >

                <div className="hnbgu-capability-top">

                  <span>
                    {item.number}
                  </span>

                  <div className="hnbgu-capability-icon">
                    {item.icon}
                  </div>

                </div>

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.description}
                </p>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          VISUAL SHOWCASE
      ===================================================== */}

      <section className="hnbgu-section hnbgu-showcase">

        <div className="hnbgu-container">

          <div className="hnbgu-section-heading hnbgu-centered">

            <div className="hnbgu-section-number">
              05 / DIGITAL EXPERIENCES
            </div>

            <h2>
              Three platforms.
              <br />
              <span>One quality standard.</span>
            </h2>

          </div>


          <div className="hnbgu-showcase-grid">

            <CaseImage
              src="/case-study-banner/dace-banner.png"
              alt="DACE HNBGU website"
              className="hnbgu-showcase-large"
            />

            <CaseImage
              src="/case-study-banner/tpic.png"
              alt="TPIC E-Cell website"
            />

            <CaseImage
              src="/case-study-banner/purse-banner.png"
              alt="DST PURSE HNBGU website"
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          TECHNOLOGY
      ===================================================== */}

      <section className="hnbgu-section hnbgu-technology">

        <div className="hnbgu-container">

          <div className="hnbgu-tech-grid">

            <div className="hnbgu-tech-content">

              <div className="hnbgu-section-number">
                06 / TECHNOLOGY
              </div>

              <h2>
                Built with
                <br />
                <span>Next.js.</span>
              </h2>

              <p>
                A modern React and Next.js development foundation was used
                across the platforms to create structured, responsive and
                maintainable digital experiences.
              </p>

              <div className="hnbgu-tech-tags">

                {developmentStack.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}

              </div>

            </div>


            <div className="hnbgu-tech-visual">

              <div className="hnbgu-tech-core">

                <Code2 size={30} />

              </div>

              <div className="hnbgu-tech-node node-one">
                <span>React</span>
              </div>

              <div className="hnbgu-tech-node node-two">
                <span>TypeScript</span>
              </div>

              <div className="hnbgu-tech-node node-three">
                <span>Dynamic</span>
              </div>

              <div className="hnbgu-tech-node node-four">
                <span>Responsive</span>
              </div>

              <div className="hnbgu-tech-line line-one" />
              <div className="hnbgu-tech-line line-two" />
              <div className="hnbgu-tech-line line-three" />
              <div className="hnbgu-tech-line line-four" />

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          DESIGN FOR TRUST
      ===================================================== */}

      <section className="hnbgu-section hnbgu-trust">

        <div className="hnbgu-container">

          <div className="hnbgu-trust-grid">

            <div className="hnbgu-trust-visual">

              <div className="hnbgu-trust-icon">
                <Sparkles size={26} />
              </div>

              <div className="hnbgu-trust-label">
                INSTITUTIONAL DIGITAL EXPERIENCE
              </div>

            </div>


            <div className="hnbgu-trust-content">

              <div className="hnbgu-section-number">
                07 / DESIGN APPROACH
              </div>

              <h2>
                Professional.
                <br />
                <span>Clear. Credible.</span>
              </h2>

              <p>
                Institutional websites need to communicate information
                clearly while maintaining a professional and trustworthy
                digital presence.
              </p>

              <div className="hnbgu-trust-points">

                <div>
                  <Check size={16} />
                  <span>Clear information hierarchy</span>
                </div>

                <div>
                  <Check size={16} />
                  <span>Consistent visual language</span>
                </div>

                <div>
                  <Check size={16} />
                  <span>Structured navigation</span>
                </div>

                <div>
                  <Check size={16} />
                  <span>Responsive interface</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          DEVELOPMENT PROCESS
      ===================================================== */}

      <section className="hnbgu-section hnbgu-process">

        <div className="hnbgu-container">

          <div className="hnbgu-section-heading">

            <div className="hnbgu-section-number">
              08 / DEVELOPMENT PROCESS
            </div>

            <h2>
              From requirements
              <br />
              <span>to launch.</span>
            </h2>

          </div>


          <div className="hnbgu-process-grid">

            {processSteps.map((step) => (

              <div
                className="hnbgu-process-item"
                key={step.number}
              >

                <span>
                  {step.number}
                </span>

                <h3>
                  {step.title}
                </h3>

                <p>
                  {step.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          RESPONSIVE
      ===================================================== */}

      <section className="hnbgu-section hnbgu-responsive">

        <div className="hnbgu-container">

          <div className="hnbgu-responsive-grid">

            <div className="hnbgu-responsive-content">

              <div className="hnbgu-section-number">
                09 / RESPONSIVE EXPERIENCE
              </div>

              <h2>
                Built for
                <br />
                <span>every screen.</span>
              </h2>

              <p>
                The platforms were designed and developed to provide a
                consistent experience across desktop, tablet and mobile
                devices.
              </p>

              <div className="hnbgu-responsive-tags">
                <span>DESKTOP</span>
                <span>TABLET</span>
                <span>MOBILE</span>
              </div>

            </div>


            <div className="hnbgu-device-visual">

              <div className="hnbgu-device desktop-device">

                <div className="hnbgu-device-bar">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="hnbgu-device-screen">
                  <CaseImage
                    src="/works/tpic-purse.png"
                    alt="HNBGU website desktop experience"
                  />
                </div>

              </div>


              <div className="hnbgu-device mobile-device">

                <div className="hnbgu-mobile-screen">
                  <CaseImage
                    src="/case-study-banner/mobile-purse.png"
                    alt="HNBGU website mobile experience"
                  />
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          RESULT
      ===================================================== */}

      <section className="hnbgu-section hnbgu-result">

        <div className="hnbgu-container">

          <div className="hnbgu-result-card">

            <div className="hnbgu-result-icon">
              <Monitor size={24} />
            </div>

            <div className="hnbgu-section-number">
              10 / THE RESULT
            </div>

            <h2>
              Institutional requirements
              <br />
              <span>turned into digital platforms.</span>
            </h2>

            <p>
              Three university initiatives now have dedicated digital
              platforms designed around their individual purpose,
              information structure and audience.
            </p>


            <div className="hnbgu-result-stats">

              <div>
                <strong>03</strong>
                <span>Platforms</span>
              </div>

              <div>
                <strong>NEXT.JS</strong>
                <span>Development</span>
              </div>

              <div>
                <strong>DYNAMIC</strong>
                <span>Content</span>
              </div>

              <div>
                <strong>RESPONSIVE</strong>
                <span>Experience</span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="hnbgu-final">

        <div className="hnbgu-container">

          <div className="hnbgu-final-content">

            <div className="hnbgu-final-mark">
              <Sparkles size={24} />
            </div>

            <div className="hnbgu-section-number">
              GROWQWIQ / CASE STUDY
            </div>

            <h2>
              Build a digital platform
              <br />
              <span>around your organisation.</span>
            </h2>

            <p>
              From institutional websites to modern business platforms,
              we design and develop digital experiences around real
              requirements.
            </p>

            <Link
              href="/contact"
              className="hnbgu-btn hnbgu-btn-light"
            >
              Start Your Project
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}