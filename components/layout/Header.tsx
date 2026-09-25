"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import "./Header.css";
function ChevronDown() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}


/* =========================================================
   SERVICE DATA
   ========================================================= */

const websiteServices = [
  {
    title: "Website Design & Development",
    description:
      "From strategy and design to development, we build responsive websites around your brand, audience and business goals.",
    href: "/services/website-design-development",
  },
  {
    title: "Website Maintenance",
    description: "Ongoing updates, improvements and support to keep your website running smoothly.",
    href: "/services/website-maintenance",
  },
];

const marketingServices = [
  {
    title: "SEO",
    description: "SEO-optimized websites and ongoing optimization to improve search visibility.",
    href: "/services/seo",
  },
  {
    title: "Social Media Management",
    description: "Consistent content and social media management for your brand.",
    href: "/services/social-media-management",
  },
];


/* =========================================================
   HEADER
   ========================================================= */

export default function Header() {

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileWebsiteOpen, setMobileWebsiteOpen] = useState(false);
  const [mobileMarketingOpen, setMobileMarketingOpen] = useState(false);

  return (
    <header className="site-header">

      <div className="container">

        <div className="header-inner">

          {/* =================================================
              LOGO
              ================================================= */}

          <Link
            href="/"
            className="header-logo"
            aria-label="Growqwiq Home"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Image
              src="/logo.png"
              alt="Growqwiq"
              width={180}
              height={60}
              priority
              className="h-auto w-[125px] sm:w-[160px]"
            />
          </Link>


          {/* =================================================
              DESKTOP NAVIGATION
              ================================================= */}

          <nav
            className="desktop-navigation"
            aria-label="Main navigation"
          >

    

            {/* SERVICES */}

            <div
              className="nav-dropdown"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >

              <button
                type="button"
                className={`nav-link nav-dropdown-trigger ${
                  servicesOpen ? "is-active" : ""
                }`}
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
              >
                <span>Services</span>
                <ChevronDown />
              </button>


              {servicesOpen && (

                <div className="services-dropdown">

                  <div className="services-dropdown-grid">

                    {/* -----------------------------------------
                        WEBSITE SOLUTIONS
                        ----------------------------------------- */}

                    <div className="services-dropdown-column">

                      <div className="services-dropdown-heading">

                        <span className="services-dropdown-number">
                          01
                        </span>

                        <div>
                          <span className="services-dropdown-title">
                            Website Solutions
                          </span>

                          <span className="services-dropdown-subtitle">
                            Design · Development · Maintenance
                          </span>
                        </div>

                      </div>


                      <div className="services-dropdown-items">

                        {websiteServices.map((service) => (

                          <Link
                            key={service.title}
                            href={service.href}
                            className="services-dropdown-item"
                            onClick={() => setServicesOpen(false)}
                          >

                            <div>

                              <span className="services-dropdown-item-title">
                                {service.title}
                              </span>

                              <span className="services-dropdown-item-description">
                                {service.description}
                              </span>

                            </div>

                            <ArrowRight />

                          </Link>

                        ))}

                      </div>

                    </div>


                    {/* -----------------------------------------
                        DIGITAL MARKETING
                        ----------------------------------------- */}

                    <div className="services-dropdown-column">

                      <div className="services-dropdown-heading">

                        <span className="services-dropdown-number bronze">
                          02
                        </span>

                        <div>
                          <span className="services-dropdown-title">
                            Digital Marketing
                          </span>

                          <span className="services-dropdown-subtitle">
                            SEO · Social Media
                          </span>
                        </div>

                      </div>


                      <div className="services-dropdown-items">

                        {marketingServices.map((service) => (

                          <Link
                            key={service.title}
                            href={service.href}
                            className="services-dropdown-item"
                            onClick={() => setServicesOpen(false)}
                          >

                            <div>

                              <span className="services-dropdown-item-title">
                                {service.title}
                              </span>

                              <span className="services-dropdown-item-description">
                                {service.description}
                              </span>

                            </div>

                            <ArrowRight />

                          </Link>

                        ))}

                      </div>

                    </div>

                  </div>


                  {/* Dropdown footer */}

                  <div className="services-dropdown-footer">

                    <span>
                      BUILD. REACH. GROW.
                    </span>

                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                    >
                      View All Services
                      <ArrowRight />
                    </Link>

                  </div>

                </div>

              )}

            </div>


            <Link
              href="/case-studies"
              className="nav-link"
            >
              Case Studies
            </Link>


          

            <Link
              href="/about"
              className="nav-link"
            >
              About
            </Link>


            <Link
              href="/contact"
              className="nav-link"
            >
              Contact
            </Link>

          </nav>


          {/* =================================================
              DESKTOP CTA
              ================================================= */}

          <div className="header-actions">

            <Link
              href="/contact"
              className="btn btn-primary header-cta"
            >
              <span>Start a Project</span>
              
            </Link>

          </div>


          {/* =================================================
              MOBILE MENU BUTTON
              ================================================= */}

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={
              mobileMenuOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <CloseIcon />
            ) : (
              <MenuIcon />
            )}
          </button>

        </div>

      </div>


      {/* =================================================
          MOBILE NAVIGATION
          ================================================= */}

      <div
        className={`mobile-navigation ${
          mobileMenuOpen ? "is-open" : ""
        }`}
      >

        <div className="mobile-navigation-inner">

          <Link
            href="/"
            className="mobile-nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>


          {/* MOBILE SERVICES */}

          <div className="mobile-services">

            <button
              type="button"
              className="mobile-nav-link mobile-services-trigger"
              onClick={() =>
                setServicesOpen(!servicesOpen)
              }
            >
              <span>Services</span>

              <ChevronDown />
            </button>


            {servicesOpen && (

              <div className="mobile-services-content">

                {/* Website */}

                <button
                  type="button"
                  className="mobile-service-group"
                  onClick={() =>
                    setMobileWebsiteOpen(!mobileWebsiteOpen)
                  }
                >
                  <span>
                    Website Solutions
                  </span>

                  <ChevronDown />
                </button>


                {mobileWebsiteOpen && (

                  <div className="mobile-service-items">

                    {websiteServices.map((service) => (

                      <Link
                        key={service.title}
                        href={service.href}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {service.title}
                      </Link>

                    ))}

                  </div>

                )}


                {/* Marketing */}

                <button
                  type="button"
                  className="mobile-service-group"
                  onClick={() =>
                    setMobileMarketingOpen(!mobileMarketingOpen)
                  }
                >
                  <span>
                    Digital Marketing
                  </span>

                  <ChevronDown />
                </button>


                {mobileMarketingOpen && (

                  <div className="mobile-service-items">

                    {marketingServices.map((service) => (

                      <Link
                        key={service.title}
                        href={service.href}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {service.title}
                      </Link>

                    ))}

                  </div>

                )}

              </div>

            )}

          </div>


          <Link
            href="/work"
            className="mobile-nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Work
          </Link>


          <Link
            href="/industries"
            className="mobile-nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Industries
          </Link>


          <Link
            href="/about"
            className="mobile-nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </Link>


          <Link
            href="/contact"
            className="mobile-nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </Link>


          <Link
            href="/contact"
            className="btn btn-primary mobile-nav-cta"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>Start a Project</span>

            <span className="btn-arrow">
              <ArrowRight />
            </span>
          </Link>

        </div>

      </div>

    </header>
  );
}