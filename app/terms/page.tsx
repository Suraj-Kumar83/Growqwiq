import type { Metadata } from "next";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import "./Terms.css";

export const metadata: Metadata = {
  title: "Terms & Conditions | Growqwiq",

  description:
    "Read Growqwiq's Terms & Conditions governing the use of our website, project enquiries, digital services and interactions with Growqwiq.",

  alternates: {
    canonical: "https://growqwiq.com/terms",
  },

  openGraph: {
    title: "Terms & Conditions | Growqwiq",
    description:
      "Read Growqwiq's Terms & Conditions governing the use of our website, project enquiries, digital services and interactions with Growqwiq.",
    url: "https://growqwiq.com/terms",
    siteName: "Growqwiq",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | Growqwiq",
    description:
      "Read Growqwiq's Terms & Conditions governing the use of our website, project enquiries, digital services and interactions with Growqwiq.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsPage() {
  return (
    <main className="terms-page">
      {/* Breadcrumb */}
      <section className="container terms-breadcrumbs">
        <Breadcrumbs
          items={[
            {
              label: "Terms & Conditions",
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
              name: "Terms & Conditions",
              url: "https://growqwiq.com/terms",
            },
          ]}
        />
      </section>

      {/* Hero */}
      <section className="terms-hero">
        <div className="container">
          <div className="terms-hero-inner">
            <span className="terms-eyebrow">
              TERMS & USE
            </span>

            <h1>Terms & Conditions</h1>

            <p>
              These Terms & Conditions explain the general terms that apply
              when you visit the Growqwiq website, submit an enquiry or engage
              with our digital services.
            </p>

            <div className="terms-updated">
              <span>Last updated</span>
              <strong>October 2026</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="terms-content">
        <div className="container">
          <div className="terms-layout">
            {/* Sidebar */}
            <aside
              className="terms-sidebar"
              aria-label="Terms & Conditions sections"
            >
              <span>ON THIS PAGE</span>

              <nav>
                <a href="#acceptance">
                  Acceptance of Terms
                </a>

                <a href="#website-use">
                  Use of the Website
                </a>

                <a href="#services">
                  Our Services
                </a>

                <a href="#project-enquiries">
                  Project Enquiries
                </a>

                <a href="#proposals-payments">
                  Proposals & Payments
                </a>

                <a href="#client-responsibilities">
                  Client Responsibilities
                </a>

                <a href="#intellectual-property">
                  Intellectual Property
                </a>

                <a href="#third-party-services">
                  Third-Party Services
                </a>

                <a href="#website-availability">
                  Website Availability
                </a>

                <a href="#limitation">
                  Limitation of Liability
                </a>

                <a href="#changes">
                  Changes to These Terms
                </a>

                <a href="#contact">
                  Contact Us
                </a>
              </nav>
            </aside>

            {/* Article */}
            <article className="terms-article">
              <section id="acceptance">
                <span className="terms-number">01</span>

                <h2>Acceptance of Terms</h2>

                <p>
                  By accessing or using the Growqwiq website, you acknowledge
                  that you have read and understood these Terms & Conditions and
                  agree to be bound by them.
                </p>

                <p>
                  If you do not agree with these terms, please do not use the
                  website or submit enquiries through it.
                </p>

                <p>
                  These terms apply to your use of the Growqwiq website and
                  general interactions with Growqwiq. Specific projects or
                  services may also be governed by separate proposals,
                  agreements, statements of work or other written arrangements.
                </p>
              </section>

              <section id="website-use">
                <span className="terms-number">02</span>

                <h2>Use of the Website</h2>

                <p>
                  You may use the Growqwiq website for lawful purposes and in a
                  manner that does not interfere with the operation,
                  security or availability of the website.
                </p>

                <p>
                  You must not knowingly use the website to introduce
                  malicious code, attempt unauthorized access, disrupt website
                  functionality or engage in activity that could damage the
                  website or its users.
                </p>

                <p>
                  Website content should not be copied, reproduced,
                  redistributed or commercially exploited without appropriate
                  permission.
                </p>
              </section>

              <section id="services">
                <span className="terms-number">03</span>

                <h2>Our Services</h2>

                <p>
                  Growqwiq provides digital services that may include website
                  design and development, e-commerce development, website
                  maintenance, search engine optimization, social media
                  management and related digital solutions.
                </p>

                <p>
                  The exact scope, deliverables, timelines and commercial
                  terms of a project will depend on the specific requirements
                  agreed between Growqwiq and the client.
                </p>

                <p>
                  Information presented on the website is intended to provide
                  general information about our services and does not by
                  itself constitute a binding offer or guarantee that a
                  particular service will be available.
                </p>
              </section>

              <section id="project-enquiries">
                <span className="terms-number">04</span>

                <h2>Project Enquiries</h2>

                <p>
                  Information submitted through our contact, project enquiry
                  or digital audit forms may be reviewed to understand your
                  requirements and determine whether Growqwiq can assist with
                  your project.
                </p>

                <p>
                  Submitting an enquiry does not automatically create a
                  client-service relationship or guarantee that Growqwiq will
                  accept or undertake a project.
                </p>

                <p>
                  Any project engagement will be subject to the scope, pricing,
                  timeline and terms agreed before work begins.
                </p>
              </section>

              <section id="proposals-payments">
                <span className="terms-number">05</span>

                <h2>Proposals & Payments</h2>

                <p>
                  Where applicable, project proposals or written agreements may
                  specify the services to be delivered, project scope,
                  milestones, timelines, fees and payment terms.
                </p>

                <p>
                  Payment obligations, deposits, milestones, cancellations or
                  other commercial conditions will be governed by the specific
                  terms agreed for the relevant project.
                </p>

                <p>
                  Website information about services or pricing, where
                  provided, should not be treated as a substitute for the
                  final commercial terms agreed for an individual project.
                </p>
              </section>

              <section id="client-responsibilities">
                <span className="terms-number">06</span>

                <h2>Client Responsibilities</h2>

                <p>
                  Clients are responsible for providing accurate information,
                  content, access credentials, approvals and other materials
                  reasonably required to complete an agreed project.
                </p>

                <p>
                  Delays in providing required information, approvals,
                  materials or access may affect project timelines.
                </p>

                <p>
                  Clients should also ensure that content, images, trademarks,
                  documents and other materials supplied to Growqwiq are
                  authorized for use in the relevant project.
                </p>
              </section>

              <section id="intellectual-property">
                <span className="terms-number">07</span>

                <h2>Intellectual Property</h2>

                <p>
                  Growqwiq retains rights to its pre-existing materials,
                  frameworks, reusable components, processes, tools,
                  methodologies and other materials developed independently of
                  a specific client project, unless otherwise agreed in
                  writing.
                </p>

                <p>
                  Client-provided content, trademarks, images, documents and
                  other materials remain the responsibility of the client or
                  their respective rights holders.
                </p>

                <p>
                  Ownership or usage rights relating to final project
                  deliverables will depend on the specific agreement between
                  Growqwiq and the client.
                </p>
              </section>

              <section id="third-party-services">
                <span className="terms-number">08</span>

                <h2>Third-Party Services</h2>

                <p>
                  Digital projects may involve third-party platforms,
                  software, hosting providers, plugins, APIs, payment
                  providers, analytics tools or other external services.
                </p>

                <p>
                  Such services may have their own terms, pricing,
                  availability, limitations and policies. Their operation may
                  therefore be outside Growqwiq's direct control.
                </p>

                <p>
                  Where a project depends on a third-party platform, changes
                  made by that provider may affect functionality, availability
                  or project requirements.
                </p>
              </section>

              <section id="website-availability">
                <span className="terms-number">09</span>

                <h2>Website Availability</h2>

                <p>
                  We aim to keep the Growqwiq website accessible and
                  functioning properly, but we do not guarantee that the
                  website will always be available, uninterrupted or free from
                  errors.
                </p>

                <p>
                  Temporary interruptions may occur because of maintenance,
                  hosting issues, technical problems, security measures or
                  circumstances outside our reasonable control.
                </p>
              </section>

              <section id="limitation">
                <span className="terms-number">10</span>

                <h2>Limitation of Liability</h2>

                <p>
                  Information available on the Growqwiq website is provided
                  for general informational purposes. While we aim to keep
                  information accurate and useful, we do not guarantee that all
                  website content will always be complete, current or
                  error-free.
                </p>

                <p>
                  To the extent permitted by applicable law, Growqwiq will not
                  be responsible for losses arising solely from reliance on
                  general website information where no separate contractual
                  obligation exists.
                </p>

                <p>
                  Specific project responsibilities and limitations may be
                  defined separately in the agreement or documentation
                  applicable to that project.
                </p>
              </section>

              <section id="changes">
                <span className="terms-number">11</span>

                <h2>Changes to These Terms</h2>

                <p>
                  Growqwiq may update these Terms & Conditions from time to
                  time to reflect changes to our website, services, business
                  practices or applicable requirements.
                </p>

                <p>
                  Updated terms will be published on this page and the
                  "Last updated" date will be revised when appropriate.
                </p>

                <p>
                  Your continued use of the website after an updated version
                  is published constitutes use of the website under the updated
                  terms, subject to applicable law.
                </p>
              </section>

              <section id="contact">
                <span className="terms-number">12</span>

                <h2>Contact Us</h2>

                <p>
                  If you have questions about these Terms & Conditions or
                  require clarification regarding a Growqwiq service or
                  project, please contact us through our contact page.
                </p>

                <div className="terms-contact">
                  <span>TERMS & PROJECT QUESTIONS</span>

                  <a href="/contact">
                    Contact Growqwiq
                  </a>
                </div>
              </section>

              <div className="terms-footer-note">
                <p>
                  These Terms & Conditions apply to the use of the Growqwiq
                  website and general interactions with Growqwiq. Specific
                  projects may be subject to additional written agreements.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}