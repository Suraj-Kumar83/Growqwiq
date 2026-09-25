import Link from "next/link";
import Image from "next/image";
import "./Footer.css";

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services/website-design-development" },
  { name: "Work", href: "/case-studies" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const websiteServices = [
  { name: "Website Design", href: "/services/website-design-development" },
  { name: "Website Development", href: "/services/website-design-development" },
  { name: "Website Maintenance", href: "/services/website-maintenance" },
];

const marketingServices = [
  { name: "SEO", href: "/services/seo" },
  {
    name: "Social Media Management",
    href: "/services/social-media-management",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">

      {/* =====================================================
          FOOTER CTA
      ===================================================== */}

      <section className="footer-cta">

        <div className="footer-container">

          <div className="footer-cta-grid">

            {/* LEFT CONTENT */}
            <div className="footer-cta-content">

              <div className="footer-section-label">
                <span></span>
                LET&apos;S WORK TOGETHER
              </div>

              <h2>
                Build something
                <br />
                <strong>worth growing.</strong>
              </h2>

              <p>
                Whether you need a new website, a better digital
                experience, ongoing website support, SEO or social
                media management, let&apos;s talk about what your
                business needs next.
              </p>

              <Link
                href="/contact"
                className="footer-cta-button"
              >
                <span>Start a Project</span>

                <span className="footer-arrow-circle">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 19L19 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />

                    <path
                      d="M8 5h11v11"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>

            </div>


            {/* RIGHT VISUAL */}
            <div className="footer-visual">

              <div className="footer-grid-pattern"></div>

              <div className="footer-circle footer-circle-1"></div>
              <div className="footer-circle footer-circle-2"></div>
              <div className="footer-circle footer-circle-3"></div>

              <div className="footer-center">

                <Image
                  src="/circular-logo.png"
                  alt="Growqwiq"
                  width={120}
                  height={120}
                  className="footer-center-logo"
                />



              </div>

              <div className="footer-floating-label footer-label-build">
                BUILD
              </div>

              <div className="footer-floating-label footer-label-reach">
                REACH
              </div>

              <div className="footer-floating-label footer-label-grow">
                GROW
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          MAIN FOOTER
      ===================================================== */}

      <section className="footer-main">

        <div className="footer-container">

          {/* BRAND ROW */}
          <div className="footer-brand-row">

            <div className="footer-brand">

              <Link href="/" className="footer-logo">
                <Image
                  src="/logo.png"
                  alt="GROWQWIQ"
                  width={150}
                  height={120}
                  priority
                />
              </Link>

              <p>
                Website development and digital marketing
                solutions for businesses ready to build,
                reach and grow online.
              </p>

            </div>

            <div className="footer-brand-tagline">
              BUILD.
              <span> REACH.</span>
              GROW.
            </div>

          </div>


          {/* =================================================
              LINK GRID
          ================================================= */}

          <div className="footer-links-grid">

            {/* NAVIGATION */}
            <div className="footer-column">

              <div className="footer-column-heading">
                NAVIGATION
              </div>

              <nav className="footer-nav">

                {navigationLinks.map((link) => (
                  <Link
                    href={link.href}
                    key={link.name}
                    className="footer-link"
                  >
                    <span>{link.name}</span>

                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 19L19 5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />

                      <path
                        d="M8 5h11v11"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                ))}

              </nav>

            </div>


            {/* WEBSITE SOLUTIONS */}
            <div className="footer-column">

              <div className="footer-column-heading">
                WEBSITE SOLUTIONS
              </div>

              <nav className="footer-nav">

                {websiteServices.map((service) => (
                  <Link
                    href={service.href}
                    key={service.name}
                    className="footer-link"
                  >
                    <span>{service.name}</span>

                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 19L19 5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />

                      <path
                        d="M8 5h11v11"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                ))}

              </nav>

            </div>


            {/* DIGITAL MARKETING */}
            <div className="footer-column">

              <div className="footer-column-heading">
                DIGITAL MARKETING
              </div>

              <nav className="footer-nav">

                {marketingServices.map((service) => (
                  <Link
                    href={service.href}
                    key={service.name}
                    className="footer-link"
                  >
                    <span>{service.name}</span>

                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 19L19 5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />

                      <path
                        d="M8 5h11v11"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                ))}

              </nav>

            </div>


            {/* CONTACT */}
            <div className="footer-column footer-contact-column">

              <div className="footer-column-heading">
                GET IN TOUCH
              </div>

              <a
                href="mailto:growqwiq10926@gmail.com"
                className="footer-email"
              >
                growqwiq10926@gmail.com
              </a>

              <Link
                href="/contact"
                className="footer-contact-link"
              >
                Tell us about your project

                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="M5 19L19 5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />

                  <path
                    d="M8 5h11v11"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

            </div>

          </div>


          {/* =================================================
              CONTACT STRIP
          ================================================= */}

          <div className="footer-contact-strip">

            <div className="footer-contact-box">

              <span>EMAIL</span>

              <a href="mailto:growqwiq10926@gmail.com">
                growqwiq10926@gmail.com
              </a>

            </div>


            <div className="footer-contact-box">

              <span>WHAT WE DO</span>

              <p>
                Websites · SEO · Social Media
              </p>

            </div>


            <div className="footer-contact-box">

              <span>APPROACH</span>

              <p>
                BUILD · REACH · GROW
              </p>

            </div>

          </div>


          {/* =================================================
              BOTTOM BAR
          ================================================= */}

          <div className="footer-bottom">

            <div className="footer-copyright">
              © {year} Growqwiq. All rights reserved.
            </div>


            <div className="footer-socials">

              {/* Instagram */}
              <a
                href="https://www.instagram.com/growqwiq_officials/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="footer-social"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />

                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />

                  <circle
                    cx="17.3"
                    cy="6.7"
                    r="1"
                    fill="currentColor"
                  />
                </svg>
              </a>


              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/growqwiq/about/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="footer-social"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="M6 9v9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  <circle
                    cx="6"
                    cy="5.5"
                    r="1"
                    fill="currentColor"
                  />

                  <path
                    d="M10 18v-5a3 3 0 0 1 6 0v5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  <path
                    d="M10 10v8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </a>


              {/* Facebook */}
              <a
                href="https://www.facebook.com/profile.php?id=61593963404629"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="footer-social"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="M14 8h2V4h-2.4C10.6 4 9 5.8 9 8.6V11H6v4h3v5h4v-5h3l.5-4H13V8.8c0-.5.3-.8 1-.8Z"
                    fill="currentColor"
                  />
                </svg>
              </a>


              {/* Email */}
              <a
                href="mailto:growqwiq10926@gmail.com"
                aria-label="Email"
                className="footer-social"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />

                  <path
                    d="m4 7 8 6 8-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

            </div>


            <div className="footer-legal">

              <Link href="/privacy-policy">
                Privacy Policy
              </Link>

              <Link href="/terms">
                Terms & Conditions
              </Link>

            </div>

          </div>

        </div>

      </section>

    </footer>
  );
}