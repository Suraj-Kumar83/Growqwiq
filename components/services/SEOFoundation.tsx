import {
  SearchCheck,
  Settings2,
  Code2,
  CheckCircle2,
} from "lucide-react";

import "./SEOFoundation.css";

const seoPillars = [
  {
    number: "01",
    icon: SearchCheck,
    title: "On-Page SEO",
    description:
      "Optimize the content and structure of individual pages so users and search engines can clearly understand what each page is about.",
    points: [
      "Title Tags",
      "Meta Descriptions",
      "Heading Structure",
      "Internal Linking",
    ],
  },
  {
    number: "02",
    icon: Settings2,
    title: "Technical SEO",
    description:
      "Improve the technical foundation that helps search engines crawl, interpret and index your website effectively.",
    points: [
      "Robots.txt",
      "XML Sitemap",
      "Canonical URLs",
      "Structured Data",
    ],
  },
  {
    number: "03",
    icon: Code2,
    title: "SEO-Optimized Development",
    description:
      "Build websites with SEO fundamentals considered from the architecture and development stage rather than adding SEO later.",
    points: [
      "Clean Architecture",
      "SEO-Friendly URLs",
      "Semantic HTML",
      "Performance",
    ],
  },
];

const foundationItems = [
  "Crawlability",
  "Indexability",
  "Site Architecture",
  "URL Structure",
  "Metadata",
  "Internal Linking",
  "Structured Data",
  "Mobile Experience",
];

export default function SEOFoundation() {
  return (
    <section className="seo-foundation">

      <div className="container">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="seo-foundation-header">

          <div>

            <div className="section-eyebrow">
              <span />
              SEO FOUNDATION
            </div>

            <h2>
              SEO isn't one task.
              <br />
              <span>It's a system.</span>
            </h2>

          </div>

          <div className="seo-foundation-intro">

            <p>
              Effective SEO involves more than adding keywords to
              a page. Your website needs a structure that allows
              search engines to crawl, understand and index the
              right content.
            </p>

            <p>
              We work across the content, technical and development
              layers of your website to build a stronger SEO
              foundation.
            </p>

          </div>

        </div>


        {/* =================================================
            SEO PILLARS
        ================================================= */}

        <div className="seo-foundation-grid">

          {seoPillars.map((pillar) => {

            const Icon = pillar.icon;

            return (
              <article
                className="seo-foundation-card"
                key={pillar.number}
              >

                <div className="seo-foundation-card-top">

                  <span className="seo-foundation-number">
                    {pillar.number}
                  </span>

                  <div className="seo-foundation-icon">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                </div>


                <h3>
                  {pillar.title}
                </h3>


                <p>
                  {pillar.description}
                </p>


                <div className="seo-foundation-points">

                  {pillar.points.map((point) => (
                    <div
                      key={point}
                      className="seo-foundation-point"
                    >
                      <CheckCircle2 size={15} />
                      <span>{point}</span>
                    </div>
                  ))}

                </div>

              </article>
            );

          })}

        </div>


        {/* =================================================
            TECHNICAL FOUNDATION STRIP
        ================================================= */}

        <div className="seo-foundation-strip">

          <div className="seo-foundation-strip-heading">

            <span>
              SEO FOUNDATION
            </span>

            <strong>
              What we look at
            </strong>

          </div>


          <div className="seo-foundation-strip-items">

            {foundationItems.map((item) => (
              <div
                className="seo-foundation-strip-item"
                key={item}
              >
                <span />
                {item}
              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}