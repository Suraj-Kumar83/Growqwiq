import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getAllCategories } from "@/lib/blog-data";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import "./blog.css";

function ArrowRightIcon() {
  return (
    <svg
      width="16"
      height="16"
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

export const metadata: Metadata = {
  title: "Insights & Technical Guides | Web Engineering & SEO | Growqwiq",
  description:
    "Actionable blueprints and guides on Next.js web development, Core Web Vitals, technical SEO, and conversion rate optimization by the Growqwiq engineering team.",
  alternates: {
    canonical: "https://growqwiq.com/blog",
  },
  openGraph: {
    title: "Insights & Technical Guides | Web Engineering & SEO | Growqwiq",
    description:
      "Actionable blueprints and guides on Next.js web development, Core Web Vitals, technical SEO, and conversion rate optimization by the Growqwiq engineering team.",
    url: "https://growqwiq.com/blog",
    siteName: "Growqwiq",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Insights & Technical Guides | Web Engineering & SEO | Growqwiq",
    description:
      "Actionable blueprints and guides on Next.js web development, Core Web Vitals, technical SEO, and conversion rate optimization by the Growqwiq engineering team.",
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();
  const [featuredPost, ...otherPosts] = posts;

  return (
    <main className="blog-page">
      {/* Breadcrumb Navigation */}
      <section className="container">
        <Breadcrumbs
          items={[
            {
              label: "Blog",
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
              name: "Blog",
              url: "https://growqwiq.com/blog",
            },
          ]}
        />
      </section>

      {/* Hero Section */}
      <section className="blog-hero">
        <div className="container">
          <div className="blog-badge">
            ENGINEERING &amp; SEARCH INSIGHTS
          </div>

          <h1 className="blog-hero-title">
            Actionable strategies for <span>web engineering</span> and organic growth.
          </h1>

          <p className="blog-hero-subline">
            Deep-dive frameworks, technical SEO teardowns, and modern web architecture benchmarks
            written by the practitioners at Growqwiq.
          </p>

          <div className="blog-categories-pills">
            {categories.map((category) => (
              <span key={category} className="blog-category-pill">
                {category}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="blog-featured-section">
          <div className="container">
            <div className="blog-section-label">
              Featured Strategic Blueprint
            </div>

            <article className="blog-featured-card">
              <div className="blog-featured-content">
                <div className="blog-meta-row">
                  <span className="blog-category-tag">
                    {featuredPost.category}
                  </span>
                  <span className="blog-meta-dot">&bull;</span>
                  <span className="blog-read-time">{featuredPost.readTime}</span>
                  <span className="blog-meta-dot">&bull;</span>
                  <time className="blog-date" dateTime={featuredPost.publishedAt}>
                    {new Date(featuredPost.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                </div>

                <h2 className="blog-featured-title">
                  <Link href={`/blog/${featuredPost.slug}`}>
                    {featuredPost.title}
                  </Link>
                </h2>

                <p className="blog-featured-excerpt">
                  {featuredPost.excerpt}
                </p>

                <div>
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="blog-read-link"
                  >
                    <span>Read Full Blueprint</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
              </div>

              <div className="blog-featured-aside">
                <div>
                  <span className="blog-aside-badge">Key Takeaway</span>
                  <p className="blog-aside-quote">
                    &ldquo;Protecting your hard-earned SEO authority during a redesign requires strict 1-to-1 redirect mapping and zero compromise on Core Web Vitals.&rdquo;
                  </p>
                </div>

                <div className="blog-author-block">
                  <div className="blog-author-avatar">GQ</div>
                  <div>
                    <div className="blog-author-name">{featuredPost.author.name}</div>
                    <div className="blog-author-role">{featuredPost.author.role}</div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="blog-grid-section">
        <div className="container">
          <div className="blog-section-label">
            All Architecture &amp; Growth Guides
          </div>

          <div className="blog-grid">
            {otherPosts.map((post) => (
              <article key={post.slug} className="blog-card">
                <div className="blog-meta-row">
                  <span className="blog-category-tag">{post.category}</span>
                  <span className="blog-meta-dot">&bull;</span>
                  <span className="blog-read-time">{post.readTime}</span>
                </div>

                <h2 className="blog-card-title">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="blog-card-excerpt">{post.excerpt}</p>

                <div className="blog-card-footer">
                  <time className="blog-date" dateTime={post.publishedAt}>
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>

                  <Link href={`/blog/${post.slug}`} className="blog-read-link">
                    <span>Read Guide</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Conversion Box */}
          <div className="blog-cta-banner">
            <span className="blog-cta-badge">FREE GROWTH DIAGNOSTIC</span>
            <h2 className="blog-cta-headline">
              Uncover what is holding your search rankings back.
            </h2>
            <p className="blog-cta-subline">
              Get an actionable breakdown of your site&apos;s Core Web Vitals, schema markup, and technical SEO health in under 2 minutes.
            </p>
            <div className="blog-cta-buttons">
              <Link href="/audit" className="blog-btn-primary">
                <span>Run Free Website Audit</span>
                <ArrowRightIcon />
              </Link>
              <Link href="/contact" className="blog-btn-secondary">
                <span>Speak With Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
