import Link from "next/link";
import {
  ArrowUpRight,
  SearchCheck,
  Code2,
  Settings2,
} from "lucide-react";

import "./SEOCTA.css";

const seoAreas = [
  {
    icon: SearchCheck,
    label: "ON-PAGE SEO",
  },
  {
    icon: Settings2,
    label: "TECHNICAL SEO",
  },
  {
    icon: Code2,
    label: "SEO DEVELOPMENT",
  },
];

export default function SEOCTA() {
  return (
    <section className="seo-cta">

      <div className="container">

        <div className="seo-cta-wrapper">

          {/* =================================================
              BACKGROUND DECORATION
          ================================================= */}

          <div
            className="seo-cta-circle seo-cta-circle-one"
            aria-hidden="true"
          />

          <div
            className="seo-cta-circle seo-cta-circle-two"
            aria-hidden="true"
          />


          {/* =================================================
              LEFT CONTENT
          ================================================= */}

          <div className="seo-cta-content">

            <div className="seo-cta-eyebrow">
              <span />
              SEO AUDIT & CONSULTATION
            </div>


            <h2>
              Is Your Website
              <br />
              <span>Search-Ready?</span>
            </h2>


            <p>
              Your website may look great, but there can still be
              technical and on-page issues affecting how search
              engines crawl, understand and index your content.
            </p>


            <p>
              Get a practical SEO review of your website and
              identify opportunities across technical SEO,
              on-page optimization, website structure and
              performance.
            </p>


            {/* =================================================
                BUTTONS
            ================================================= */}

            <div className="seo-cta-actions">

              <Link
                href="/audit"
                className="seo-cta-primary"
              >
                <SearchCheck size={18} />

                <span>
                  Get Free Website Audit
                </span>

                <ArrowUpRight size={18} />
              </Link>


              <Link
                href="/contact?type=seo"
                className="seo-cta-secondary"
              >
                <span>
                  Start a Project
                </span>

                <ArrowUpRight size={18} />
              </Link>

            </div>

          </div>


          {/* =================================================
              RIGHT — SEO AREAS
          ================================================= */}

          <div className="seo-cta-visual">

            <div className="seo-cta-visual-heading">

              <span>
                WHAT WE REVIEW
              </span>

              <strong>
                Your SEO foundation,
                <br />
                from page to platform.
              </strong>

            </div>


            <div className="seo-cta-area-list">

              {seoAreas.map((area, index) => {

                const Icon = area.icon;

                return (
                  <div
                    className="seo-cta-area"
                    key={area.label}
                  >

                    <div className="seo-cta-area-number">
                      0{index + 1}
                    </div>

                    <div className="seo-cta-area-icon">
                      <Icon size={19} />
                    </div>

                    <span>
                      {area.label}
                    </span>

                    <ArrowUpRight
                      className="seo-cta-area-arrow"
                      size={17}
                    />

                  </div>
                );

              })}

            </div>


            <div className="seo-cta-note">

              <span />

              <p>
                <strong>No complicated reports.</strong>{" "}
                Just practical recommendations you can act on.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}