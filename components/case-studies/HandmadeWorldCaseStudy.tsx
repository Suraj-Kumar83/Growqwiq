"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Check,
  ChevronRight,
  Gift,
  Heart,
  Layout,
  Monitor,
  Palette,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  WandSparkles,
} from "lucide-react";

import "./HandmadeWorldCaseStudy.css";

const projectDetails = [
  {
    label: "INDUSTRY",
    value: "Gifting & Wedding",
  },
  {
    label: "PROJECT TYPE",
    value: "E-commerce Website",
  },
  {
    label: "PLATFORM",
    value: "WordPress",
  },
  {
    label: "ROLE",
    value: "Design · Development",
  },
];

const transformationPoints = [
  "Premium visual direction",
  "Better product presentation",
  "Clear category structure",
  "Improved shopping experience",
  "Responsive design",
  "E-commerce functionality",
];

const ecommerceFeatures = [
  {
    number: "01",
    title: "Product Discovery",
    description:
      "Products are organised into clear categories so customers can explore the collection more easily.",
    icon: <ShoppingBag size={20} />,
  },
  {
    number: "02",
    title: "Product Experience",
    description:
      "The design gives products more visual attention while keeping important information easy to access.",
    icon: <Gift size={20} />,
  },
  {
    number: "03",
    title: "Shopping Journey",
    description:
      "The experience connects product discovery, cart and checkout into a clear customer journey.",
    icon: <Store size={20} />,
  },
  {
    number: "04",
    title: "Responsive Experience",
    description:
      "The website was designed to provide a consistent experience across desktop, tablet and mobile.",
    icon: <Smartphone size={20} />,
  },
];

const productCategories = [
  "Wedding Stationery",
  "Wedding Cards",
  "Trunks",
  "Papers & Cardstocks",
  "Packaging & Hampers",
  "Journals & Tagsheets",
  "Notepads",
  "E-Invites",
];

const wordpressPoints = [
  "WordPress website development",
  "E-commerce implementation",
  "Product and category structure",
  "Responsive front-end development",
  "Website customisation",
  "Shopping journey implementation",
];

const designPrinciples = [
  {
    number: "01",
    title: "Premium",
    text: "The visual direction was elevated to make the products and brand feel more premium.",
  },
  {
    number: "02",
    title: "Attractive",
    text: "Strong visual presentation was used to create a more engaging shopping experience.",
  },
  {
    number: "03",
    title: "Simple",
    text: "The interface was kept structured so customers can find products without unnecessary friction.",
  },
  {
    number: "04",
    title: "Responsive",
    text: "The experience was designed to adapt across different screen sizes.",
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
    <div className={`hwm-image-wrap ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="hwm-image"
      />
    </div>
  );
}

export default function HandmadeWorldCaseStudy() {
  return (
    <div className="hwm-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="hwm-hero">

        <div className="hwm-container">

          <div className="hwm-hero-grid">

            <div className="hwm-hero-content">

              <div className="hwm-eyebrow">
                <span />
                GIFTING · E-COMMERCE · WORDPRESS
              </div>

              <h1>
                My first
                <br />
                <span>WordPress journey.</span>
              </h1>

              <p>
                A premium e-commerce experience created for Handmade World
                Craft Supplies — combining gifting, wedding stationery,
                handcrafted products and a more attractive digital shopping
                experience.
              </p>

              <div className="hwm-hero-tags">
                <span>WORDPRESS</span>
                <span>E-COMMERCE</span>
                <span>GIFTING</span>
                <span>PREMIUM DESIGN</span>
              </div>

              <div className="hwm-hero-actions">

                <Link
                  href="/contact"
                  className="hwm-btn hwm-btn-primary"
                >
                  Start a Project
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/case-studies"
                  className="hwm-btn hwm-btn-secondary"
                >
                  View Our Work
                  <ChevronRight size={17} />
                </Link>

              </div>

            </div>


            <div className="hwm-hero-visual">

              <CaseImage
                src="/works/hwcs.png"
                alt="Handmade World Craft Supplies website"
              />

              <div className="hwm-floating-card">

                <div className="hwm-floating-icon">
                  <Gift size={18} />
                </div>

                <div>
                  <span>FIRST WORDPRESS PROJECT</span>
                  <strong>PREMIUM E-COMMERCE</strong>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          PROJECT DETAILS
      ===================================================== */}

      <section className="hwm-project-info">

        <div className="hwm-container">

          <div className="hwm-info-grid">

            {projectDetails.map((item) => (
              <div
                className="hwm-info-item"
                key={item.label}
              >
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          INTRO
      ===================================================== */}

      <section className="hwm-section hwm-intro">

        <div className="hwm-container">

          <div className="hwm-intro-grid">

            <div>

              <div className="hwm-section-number">
                 THE BEGINNING
              </div>

              <h2>
                Where my
                <br />
                <span>WordPress journey started.</span>
              </h2>

            </div>


            <div className="hwm-intro-copy">

              <p>
                Handmade World Craft Supplies was one of the projects that
                marked the beginning of my journey into WordPress website
                development.
              </p>

              <p>
                The goal was not simply to put products online. I wanted to
                create a digital experience that felt more premium, visually
                attractive and suitable for a gifting and wedding-focused
                brand.
              </p>

              <div className="hwm-intro-statement">
                <span />
                <strong>
                  Learning the platform while building a real e-commerce
                  experience.
                </strong>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CHALLENGE
      ===================================================== */}

      <section className="hwm-section hwm-challenge">

        <div className="hwm-container">

          <div className="hwm-section-heading">

            <div className="hwm-section-number">
               THE CHALLENGE
            </div>

            <h2>
              Making handmade
              <br />
              <span>feel premium online.</span>
            </h2>

            <p>
              Gifting and wedding products depend heavily on visual appeal.
              The website therefore needed to make the products feel special
              while still giving customers a straightforward shopping journey.
            </p>

          </div>


          <div className="hwm-challenge-grid">

            <article className="hwm-challenge-card">

              <span>01</span>

              <h3>
                Premium Presentation
              </h3>

              <p>
                Create a visual experience that makes handcrafted products
                feel more refined and premium.
              </p>

            </article>


            <article className="hwm-challenge-card">

              <span>02</span>

              <h3>
                Product Discovery
              </h3>

              <p>
                Organise a wide range of products into a structure that
                customers can understand and explore.
              </p>

            </article>


            <article className="hwm-challenge-card">

              <span>03</span>

              <h3>
                E-commerce Experience
              </h3>

              <p>
                Connect product browsing with cart, checkout and payment
                into a complete online shopping journey.
              </p>

            </article>

          </div>

        </div>

      </section>


      {/* =====================================================
          BEFORE / AFTER
      ===================================================== */}

      <section className="hwm-section hwm-transformation">

        <div className="hwm-container">

          <div className="hwm-transformation-grid">

            <div className="hwm-transformation-content">

              <div className="hwm-section-number">
                 TRANSFORMATION
              </div>

              <h2>
                From a website
                <br />
                <span>to a premium experience.</span>
              </h2>

              <p>
                The focus was on elevating the overall digital experience —
                from the visual language and product presentation to the way
                customers navigate the store.
              </p>

              <div className="hwm-transformation-list">

                {transformationPoints.map((point) => (

                  <div key={point}>

                    <Check size={16} />

                    <span>
                      {point}
                    </span>

                  </div>

                ))}

              </div>

            </div>


            <div className="hwm-transformation-visual">

              <CaseImage
                src="/works/hwcs.png"
                alt="Handmade World premium website transformation"
              />

              <div className="hwm-transformation-badge">

                <WandSparkles size={18} />

                <span>
                  PREMIUM DIGITAL EXPERIENCE
                </span>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          VISUAL EXPERIENCE
      ===================================================== */}

      <section className="hwm-section hwm-visual">

        <div className="hwm-container">

          <div className="hwm-section-heading">

            <div className="hwm-section-number">
               VISUAL EXPERIENCE
            </div>

            <h2>
              Designed to make
              <br />
              <span>products stand out.</span>
            </h2>

            <p>
              The design direction was built around product imagery,
              whitespace, hierarchy and a premium gifting aesthetic.
            </p>

          </div>


          <div className="hwm-gallery">

            <CaseImage
              src="/works/hwcs.png"
              alt="Handmade World homepage"
              className="hwm-gallery-large"
            />

            <CaseImage
              src="/case-study-banner/hwcs-collection.png"
              alt="Handmade World shop page"
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          CATEGORIES
      ===================================================== */}

      <section className="hwm-section hwm-categories">

        <div className="hwm-container">

          <div className="hwm-categories-grid">

            <div>

              <div className="hwm-section-number">
                05 / PRODUCT STRUCTURE
              </div>

              <h2>
                Built around
                <br />
                <span>the way people shop.</span>
              </h2>

              <p>
                The website brings together multiple gifting and wedding
                stationery categories under one e-commerce experience.
              </p>

            </div>


            <div className="hwm-category-list">

              {productCategories.map((category, index) => (

                <div
                  className="hwm-category-item"
                  key={category}
                >

                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <strong>
                    {category}
                  </strong>

                  <ChevronRight size={17} />

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          ECOMMERCE
      ===================================================== */}

      <section className="hwm-section hwm-ecommerce">

        <div className="hwm-container">

          <div className="hwm-section-heading hwm-centered">

            <div className="hwm-section-number">
              E-COMMERCE EXPERIENCE
            </div>

            <h2>
              More than a
              <br />
              <span>beautiful website.</span>
            </h2>

            <p>
              The project was developed as a complete e-commerce experience,
              connecting product discovery with the actual shopping journey.
            </p>

          </div>


          <div className="hwm-ecommerce-grid">

            {ecommerceFeatures.map((item) => (

              <article
                className="hwm-ecommerce-card"
                key={item.number}
              >

                <div className="hwm-ecommerce-top">

                  <span>
                    {item.number}
                  </span>

                  <div className="hwm-ecommerce-icon">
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
          SHOPPING JOURNEY
      ===================================================== */}

      <section className="hwm-section hwm-shopping">

        <div className="hwm-container">

          <div className="hwm-shopping-grid">

            <div className="hwm-shopping-content">

              <div className="hwm-section-number">
                 CUSTOMER JOURNEY
              </div>

              <h2>
                From discovery
                <br />
                <span>to checkout.</span>
              </h2>

              <p>
                The experience was structured around a simple e-commerce
                journey that allows visitors to move from discovering a
                product to completing an order.
              </p>

              <div className="hwm-shopping-flow">

                <div>
                  <span>01</span>
                  <strong>Discover</strong>
                </div>

                <div className="hwm-flow-line" />

                <div>
                  <span>02</span>
                  <strong>Explore</strong>
                </div>

                <div className="hwm-flow-line" />

                <div>
                  <span>03</span>
                  <strong>Choose</strong>
                </div>

                <div className="hwm-flow-line" />

                <div>
                  <span>04</span>
                  <strong>Checkout</strong>
                </div>

              </div>

            </div>


            <div className="hwm-shopping-visual">

              <div className="hwm-shopping-core">
                <ShoppingBag size={28} />
              </div>

              <div className="hwm-shopping-node shopping-node-top">
                PRODUCTS
              </div>

              <div className="hwm-shopping-node shopping-node-right">
                CART
              </div>

              <div className="hwm-shopping-node shopping-node-bottom">
                CHECKOUT
              </div>

              <div className="hwm-shopping-node shopping-node-left">
                CUSTOMER
              </div>

              <div className="hwm-shopping-orbit shopping-orbit-one" />
              <div className="hwm-shopping-orbit shopping-orbit-two" />

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          DESIGN PRINCIPLES
      ===================================================== */}

      <section className="hwm-section hwm-design">

        <div className="hwm-container">

          <div className="hwm-section-heading">

            <div className="hwm-section-number">
              DESIGN DIRECTION
            </div>

            <h2>
              A gifting brand
              <br />
              <span>needs personality.</span>
            </h2>

            <p>
              The website was designed to move away from a generic online
              store appearance and create a more distinctive gifting
              experience.
            </p>

          </div>


          <div className="hwm-design-grid">

            {designPrinciples.map((item) => (

              <article
                className="hwm-design-card"
                key={item.number}
              >

                <span>
                  {item.number}
                </span>

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.text}
                </p>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          WORDPRESS JOURNEY
      ===================================================== */}

      <section className="hwm-section hwm-wordpress">

        <div className="hwm-container">

          <div className="hwm-wordpress-grid">

            <div className="hwm-wordpress-visual">

              <div className="hwm-wordpress-core">
                <Palette size={28} />
              </div>

              <div className="hwm-wordpress-label wp-label-one">
                WORDPRESS
              </div>

              <div className="hwm-wordpress-label wp-label-two">
                E-COMMERCE
              </div>

              <div className="hwm-wordpress-label wp-label-three">
                DESIGN
              </div>

              <div className="hwm-wordpress-label wp-label-four">
                DEVELOPMENT
              </div>

              <div className="hwm-wordpress-orbit wp-orbit-one" />
              <div className="hwm-wordpress-orbit wp-orbit-two" />

            </div>


            <div className="hwm-wordpress-content">

              <div className="hwm-section-number">
                MY WORDPRESS JOURNEY
              </div>

              <h2>
                The project that
                <br />
                <span>taught me by building.</span>
              </h2>

              <p>
                This project became an important part of my early WordPress
                journey. Instead of learning the platform only through
                tutorials, I learned by working with a real e-commerce
                requirement.
              </p>

              <p>
                It gave me practical experience in thinking about product
                presentation, categories, responsive layouts and the overall
                customer shopping experience.
              </p>


              <div className="hwm-wordpress-list">

                {wordpressPoints.map((point) => (

                  <div key={point}>

                    <Check size={16} />

                    <span>
                      {point}
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          RESPONSIVE
      ===================================================== */}

      <section className="hwm-section hwm-responsive">

        <div className="hwm-container">

          <div className="hwm-responsive-grid">

            <div className="hwm-responsive-content">

              <div className="hwm-section-number">
                 RESPONSIVE EXPERIENCE
              </div>

              <h2>
                One store.
                <br />
                <span>Every screen.</span>
              </h2>

              <p>
                The website was designed to maintain the same premium visual
                language and shopping experience across desktop, tablet and
                mobile devices.
              </p>

              <div className="hwm-responsive-tags">
                <span>DESKTOP</span>
                <span>TABLET</span>
                <span>MOBILE</span>
              </div>

            </div>


            <div className="hwm-devices">

              <div className="hwm-desktop-device">

                <div className="hwm-device-bar">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="hwm-device-screen">

                  <CaseImage
                    src="/works/hwcs.png"
                    alt="Handmade World desktop experience"
                  />

                </div>

              </div>


              <div className="hwm-mobile-device">

                <div className="hwm-mobile-screen">

                  <CaseImage
                    src="/case-study-banner/hwcs-mobile.png"
                    alt="Handmade World mobile experience"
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

      <section className="hwm-section hwm-result">

        <div className="hwm-container">

          <div className="hwm-result-card">

            <div className="hwm-result-icon">
              <Heart size={24} />
            </div>

            <div className="hwm-section-number">
              11 / THE RESULT
            </div>

            <h2>
              A more premium way
              <br />
              <span>to experience gifting online.</span>
            </h2>

            <p>
              The project transformed the website into a more attractive,
              structured and product-focused e-commerce experience while
              becoming an important milestone in my WordPress development
              journey.
            </p>

            <div className="hwm-result-stats">

              <div>
                <strong>WORDPRESS</strong>
                <span>Platform</span>
              </div>

              <div>
                <strong>E-COMMERCE</strong>
                <span>Shopping Experience</span>
              </div>

              <div>
                <strong>PREMIUM</strong>
                <span>Visual Direction</span>
              </div>

              <div>
                <strong>RESPONSIVE</strong>
                <span>Multi-device</span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          PERSONAL TAKEAWAY
      ===================================================== */}

      <section className="hwm-section hwm-takeaway">

        <div className="hwm-container">

          <div className="hwm-takeaway-inner">

            <div className="hwm-section-number">
              GROWQWIQ / PROJECT JOURNEY
            </div>

            <h2>
              Every project teaches
              <br />
              <span>something new.</span>
            </h2>

            <p>
              This wasn't just an e-commerce website. It was the beginning
              of my WordPress journey — learning how a real online store
              comes together from design and products to customer experience.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="hwm-final">

        <div className="hwm-container">

          <div className="hwm-final-content">

            <div className="hwm-final-mark">
              <Sparkles size={24} />
            </div>

            <div className="hwm-section-number">
              GROWQWIQ / CASE STUDY
            </div>

            <h2>
              Have a product.
              <br />
              <span>Let's build its experience.</span>
            </h2>

            <p>
              We design and develop premium e-commerce experiences that
              help products, brands and businesses stand out online.
            </p>

            <Link
              href="/contact"
              className="hwm-btn hwm-btn-light"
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