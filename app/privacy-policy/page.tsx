import type { Metadata } from "next";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import "./PrivacyPolicy.css";

export const metadata: Metadata = {
  title: "Privacy Policy | Growqwiq",

  description:
    "Read Growqwiq's Privacy Policy to understand how information submitted through our website and services may be collected, used and protected.",

  alternates: {
    canonical: "https://growqwiq.com/privacy-policy",
  },

  openGraph: {
    title: "Privacy Policy | Growqwiq",

    description:
      "Read Growqwiq's Privacy Policy to understand how information submitted through our website and services may be collected, used and protected.",

    url: "https://growqwiq.com/privacy-policy",

    siteName: "Growqwiq",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Privacy Policy | Growqwiq",

    description:
      "Read Growqwiq's Privacy Policy to understand how information submitted through our website and services may be collected, used and protected.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="privacy-policy-page">
      {/* Breadcrumb */}
      <section className="container privacy-policy-breadcrumbs">
        <Breadcrumbs
          items={[
            {
              label: "Privacy Policy",
            },
          ]}
        />

        <BreadcrumbSchema
          items={[
            {
              name: "Home",
              url: "https://growqwiq.com/",
            },
            {
              name: "Privacy Policy",
              url: "https://growqwiq.com/privacy-policy",
            },
          ]}
        />
      </section>

      {/* Hero */}
      <section className="privacy-policy-hero">
        <div className="container">
          <div className="privacy-policy-hero-inner">
            <span className="privacy-policy-eyebrow">
              PRIVACY & DATA
            </span>

            <h1>Privacy Policy</h1>

            <p>
              Your privacy matters to us. This Privacy Policy explains how
              Growqwiq may collect, use and protect information when you visit
              our website, contact us or use our services.
            </p>

            <div className="privacy-policy-updated">
              <span>Last updated</span>
              <strong>October 2026</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="privacy-policy-content">
        <div className="container">
          <div className="privacy-policy-layout">
            <aside
              className="privacy-policy-sidebar"
              aria-label="Privacy Policy sections"
            >
              <span>ON THIS PAGE</span>

              <nav>
                <a href="#information-we-collect">
                  Information We Collect
                </a>

                <a href="#how-we-use-information">
                  How We Use Information
                </a>

                <a href="#website-forms">
                  Website Forms & Enquiries
                </a>

                <a href="#cookies">
                  Cookies & Similar Technologies
                </a>

                <a href="#third-party-services">
                  Third-Party Services
                </a>

                <a href="#data-retention">
                  Data Retention
                </a>

                <a href="#data-security">
                  Data Security
                </a>

                <a href="#your-rights">
                  Your Rights
                </a>

                <a href="#policy-updates">
                  Policy Updates
                </a>

                <a href="#contact-us">
                  Contact Us
                </a>
              </nav>
            </aside>

            <article className="privacy-policy-article">
              <section id="information-we-collect">
                <span className="privacy-policy-number">01</span>

                <h2>Information We Collect</h2>

                <p>
                  When you interact with Growqwiq through our website or
                  services, you may voluntarily provide information that helps
                  us understand your requirements and respond to your enquiry.
                </p>

                <p>
                  Depending on how you use the website, this may include
                  information such as:
                </p>

                <ul>
                  <li>Your name</li>
                  <li>Your email address</li>
                  <li>Your phone number</li>
                  <li>Your company or organization name</li>
                  <li>Project or service requirements</li>
                  <li>Information included in messages or enquiries</li>
                  <li>
                    Other information that you choose to provide to us
                  </li>
                </ul>

                <p>
                  We may also receive limited technical information associated
                  with your visit to our website, depending on the tools and
                  services used to operate and maintain the website.
                </p>
              </section>

              <section id="how-we-use-information">
                <span className="privacy-policy-number">02</span>

                <h2>How We Use Information</h2>

                <p>
                  Information submitted through the Growqwiq website may be
                  used for legitimate business and communication purposes,
                  including:
                </p>

                <ul>
                  <li>Responding to enquiries and project requests</li>
                  <li>Understanding your business and project requirements</li>
                  <li>Preparing proposals or discussing potential services</li>
                  <li>Providing and managing requested services</li>
                  <li>Communicating about ongoing projects</li>
                  <li>Improving our website, services and user experience</li>
                  <li>Maintaining website security and functionality</li>
                </ul>

                <p>
                  We aim to use information only for purposes that are relevant
                  to the interaction or service for which it was provided.
                </p>
              </section>

              <section id="website-forms">
                <span className="privacy-policy-number">03</span>

                <h2>Website Forms & Enquiries</h2>

                <p>
                  Growqwiq may provide contact forms, project enquiry forms or
                  digital audit forms on its website.
                </p>

                <p>
                  When you submit information through one of these forms, the
                  information may be used to understand your requirements,
                  contact you regarding your enquiry and determine how we can
                  assist you.
                </p>

                <p>
                  Please avoid submitting sensitive personal information
                  through general website forms unless it is specifically
                  requested and necessary for the service being discussed.
                </p>
              </section>

              <section id="cookies">
                <span className="privacy-policy-number">04</span>

                <h2>Cookies & Similar Technologies</h2>

                <p>
                  Our website may use cookies or similar technologies where
                  necessary to provide website functionality, understand
                  website usage, improve performance or support relevant
                  website features.
                </p>

                <p>
                  The specific cookies or technologies used may change as the
                  website and its supporting services evolve.
                </p>

                <p>
                  Where applicable, you can manage cookies through your browser
                  settings. Disabling certain cookies may affect some website
                  functionality.
                </p>
              </section>

              <section id="third-party-services">
                <span className="privacy-policy-number">05</span>

                <h2>Third-Party Services</h2>

                <p>
                  Growqwiq may use third-party platforms, hosting providers,
                  analytics tools, communication services, form-processing
                  services or other technologies to operate and improve the
                  website and deliver services.
                </p>

                <p>
                  Depending on the service being used, these third parties may
                  process information in accordance with their own privacy
                  policies and terms.
                </p>

                <p>
                  We aim to work with services that provide appropriate
                  security and privacy controls for the information they
                  process on our behalf or in connection with our website.
                </p>
              </section>

              <section id="data-retention">
                <span className="privacy-policy-number">06</span>

                <h2>Data Retention</h2>

                <p>
                  We retain information for as long as reasonably necessary
                  for the purpose for which it was collected, to maintain
                  business records, provide requested services, resolve
                  enquiries or meet applicable obligations.
                </p>

                <p>
                  The length of time information is retained may therefore
                  depend on the type of information and the reason it was
                  collected.
                </p>
              </section>

              <section id="data-security">
                <span className="privacy-policy-number">07</span>

                <h2>Data Security</h2>

                <p>
                  We take reasonable steps to protect information handled
                  through our website and services against unauthorized access,
                  misuse, alteration or disclosure.
                </p>

                <p>
                  However, no method of transmitting or storing information
                  electronically can be guaranteed to be completely secure.
                </p>
              </section>

              <section id="your-rights">
                <span className="privacy-policy-number">08</span>

                <h2>Your Rights</h2>

                <p>
                  Depending on your location and applicable law, you may have
                  rights relating to the personal information we hold about
                  you.
                </p>

                <p>
                  These may include requesting access to information,
                  requesting correction of inaccurate information, asking for
                  information to be deleted where applicable, or withdrawing
                  certain permissions.
                </p>

                <p>
                  If you have a privacy-related request or question, please
                  contact us using the details provided below.
                </p>
              </section>

              <section id="policy-updates">
                <span className="privacy-policy-number">09</span>

                <h2>Policy Updates</h2>

                <p>
                  We may update this Privacy Policy from time to time to
                  reflect changes to our website, services, technology or
                  applicable requirements.
                </p>

                <p>
                  When changes are made, the updated version will be published
                  on this page along with a revised update date.
                </p>
              </section>

              <section id="contact-us">
                <span className="privacy-policy-number">10</span>

                <h2>Contact Us</h2>

                <p>
                  If you have questions about this Privacy Policy, how your
                  information is handled, or a privacy-related request, please
                  contact Growqwiq through our contact page.
                </p>

                <div className="privacy-policy-contact">
                  <span>PRIVACY QUESTIONS</span>

                  <a href="/contact">
                    Contact Growqwiq
                  </a>
                </div>
              </section>

              <div className="privacy-policy-footer-note">
                <p>
                  This Privacy Policy applies to information collected through
                  the Growqwiq website and related interactions with Growqwiq,
                  subject to the nature of the service and applicable
                  requirements.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}