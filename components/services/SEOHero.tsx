import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Search,
  Settings2,
} from "lucide-react";

import "./SEOHero.css";

const seoCapabilities = [
  {
    icon: Search,
    title: "On-Page SEO",
    description: "Content, metadata, headings & internal linking",
  },
  {
    icon: Settings2,
    title: "Technical SEO",
    description: "Crawling, indexing, sitemap & robots.txt",
  },
  {
    icon: Code2,
    title: "SEO-Optimized Development",
    description: "Search-friendly website architecture",
  },
];

const technicalPoints = [
  "Meta Titles",
  "Meta Descriptions",
  "XML Sitemap",
  "Robots.txt",
  "Schema Markup",
  "Canonical URLs",
];

export default function SEOHero() {
  return (
    <section className="seo-hero">

      {/* =================================================
          BACKGROUND
      ================================================= */}

      <div
        className="seo-hero-grid"
        aria-hidden="true"
      />

      <div
        className="seo-hero-glow seo-hero-glow-one"
        aria-hidden="true"
      />

      <div
        className="seo-hero-glow seo-hero-glow-two"
        aria-hidden="true"
      />


      <div className="container">

        <div className="seo-hero-layout">

          {/* =================================================
              LEFT CONTENT
          ================================================= */}

          <div className="seo-hero-content">

            <div className="seo-hero-eyebrow">
              <span />
              SEARCH ENGINE OPTIMIZATION
            </div>


            <h1>
              Build a Website
              <br />
              <span>Search Engines Can Understand.</span>
            </h1>


            <p className="seo-hero-description">
              We build and optimize websites with strong SEO
              foundations — combining on-page optimization,
              technical SEO and search-friendly website
              architecture to help search engines crawl,
              understand and index your content effectively.
            </p>


            {/* =================================================
                ACTIONS
            ================================================= */}

            <div className="seo-hero-actions">

              <Link
                href="/audit"
                className="btn btn-primary"
              >
                <span>Get Free Website Audit</span>
                <ArrowUpRight />
              </Link>


              <Link
                href="/contact?type=seo"
                className="seo-hero-secondary"
              >
                Talk About Your SEO
                <ArrowUpRight />
              </Link>

            </div>


            {/* =================================================
                SEO CAPABILITY LINE
            ================================================= */}

            <div className="seo-hero-capability-line">

              <span>SEO FOCUS</span>

              <div>
                <strong>ON-PAGE</strong>
                <i />
                <strong>TECHNICAL</strong>
                <i />
                <strong>DEVELOPMENT</strong>
              </div>

            </div>


            {/* =================================================
                TECHNICAL CHECKLIST
            ================================================= */}

            <div className="seo-hero-checklist">

              {technicalPoints.map((point) => (
                <div
                  className="seo-hero-check-item"
                  key={point}
                >
                  <CheckCircle2 size={15} />
                  <span>{point}</span>
                </div>
              ))}

            </div>

          </div>


          {/* =================================================
              RIGHT VISUAL
          ================================================= */}

          <div className="seo-hero-visual">

            <div className="seo-search-panel">

              {/* =================================================
                  SEARCH HEADER
              ================================================= */}

              <div className="seo-search-panel-header">

                <div className="seo-search-dots">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="seo-search-address">
                  yourwebsite.com
                </div>

              </div>


              {/* =================================================
                  SEARCH SCORE / STRUCTURE
              ================================================= */}

              <div className="seo-search-panel-body">

                <div className="seo-search-panel-top">

                  <div>

                    <span className="seo-panel-label">
                      SEO FOUNDATION
                    </span>

                    <h3>
                      Built for
                      <br />
                      Search.
                    </h3>

                  </div>


                  <div className="seo-score">

                    <div className="seo-score-ring">
                      <strong>SEO</strong>
                    </div>

                    <span>
                      OPTIMIZED
                    </span>

                  </div>

                </div>


                {/* =================================================
                    SEO STRUCTURE
                ================================================= */}

                <div className="seo-structure">

                  <div className="seo-structure-item">

                    <div className="seo-structure-icon">
                      <Search size={17} />
                    </div>

                    <div>
                      <strong>Crawlability</strong>
                      <span>
                        Search engines can access important pages
                      </span>
                    </div>

                    <b>✓</b>

                  </div>


                  <div className="seo-structure-item">

                    <div className="seo-structure-icon">
                      <Code2 size={17} />
                    </div>

                    <div>
                      <strong>Structure</strong>
                      <span>
                        Clear hierarchy, URLs & internal links
                      </span>
                    </div>

                    <b>✓</b>

                  </div>


                  <div className="seo-structure-item">

                    <div className="seo-structure-icon">
                      <Settings2 size={17} />
                    </div>

                    <div>
                      <strong>Technical Signals</strong>
                      <span>
                        Sitemap, robots.txt & structured data
                      </span>
                    </div>

                    <b>✓</b>

                  </div>

                </div>


                {/* =================================================
                    SEARCH RESULT PREVIEW
                ================================================= */}

                <div className="seo-result-preview">

                  <span>
                    SEARCH RESULT
                  </span>

                  <strong>
                    Your Business | Products & Services
                  </strong>

                  <p>
                    Clear, relevant content designed to help
                    users and search engines understand your page.
                  </p>

                </div>

              </div>

            </div>


            {/* =================================================
                FLOATING CAPABILITIES
            ================================================= */}

            <div className="seo-floating-card seo-floating-card-top">

              <div className="seo-floating-icon">
                <Search size={17} />
              </div>

              <div>
                <span>ON-PAGE SEO</span>
                <strong>Content + Metadata</strong>
              </div>

            </div>


            <div className="seo-floating-card seo-floating-card-bottom">

              <div className="seo-floating-icon">
                <Settings2 size={17} />
              </div>

              <div>
                <span>TECHNICAL SEO</span>
                <strong>Crawl + Index + Structure</strong>
              </div>

            </div>

          </div>

        </div>


        {/* =================================================
            CAPABILITY CARDS
        ================================================= */}

        <div className="seo-hero-capabilities">

          {seoCapabilities.map((item) => {

            const Icon = item.icon;

            return (
              <div
                className="seo-hero-capability"
                key={item.title}
              >

                <div className="seo-hero-capability-icon">
                  <Icon size={19} />
                </div>

                <div>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </div>

              </div>
            );

          })}

        </div>

      </div>

    </section>
  );
}