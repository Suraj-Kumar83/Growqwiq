import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BLOG_POSTS,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/blog-data";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import ArticleSchema from "@/components/seo/ArticleSchema";
import FAQSchema from "@/components/seo/FAQSchema";
import "./blog-post.css";

type Props = {
  params: Promise<{ slug: string }>;
};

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

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | Growqwiq",
    };
  }

  const postUrl = `https://growqwiq.com/blog/${post.slug}`;

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: postUrl,
      siteName: "Growqwiq",
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      tags: post.keywords,
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post.slug, 2);
  const postUrl = `https://growqwiq.com/blog/${post.slug}`;

  return (
    <main className="post-wrapper">
      {/* Visual & Structured Breadcrumbs */}
      <section className="container">
        <Breadcrumbs
          items={[
            {
              label: "Blog",
              href: "/blog",
            },
            {
              label: post.title,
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
            {
              name: post.title,
              url: postUrl,
            },
          ]}
        />

        {/* Article Schema for Rich Snippets & GEO Entities */}
        <ArticleSchema
          title={post.title}
          description={post.metaDescription}
          url={postUrl}
          datePublished={post.publishedAt}
          dateModified={post.updatedAt}
          authorName={post.author.name}
          keywords={post.keywords}
          entities={post.entities}
        />

        {/* AEO FAQ Schema for Voice Search & AI Overviews */}
        {post.faqs && post.faqs.length > 0 && (
          <FAQSchema items={post.faqs} />
        )}
      </section>

      {/* Post Header */}
      <header className="post-header">
        <div className="container">
          <div className="post-header-inner">
            <div className="post-meta-badges">
              <span className="post-category">{post.category}</span>
              <span className="blog-meta-dot">&bull;</span>
              <span className="post-reading-time">{post.readTime}</span>
              <span className="blog-meta-dot">&bull;</span>
              <time className="post-date" dateTime={post.publishedAt}>
                Published on{" "}
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
            </div>

            <h1 className="post-title">{post.title}</h1>

            <p className="post-lead">{post.content.lead}</p>

            <div className="post-author-bar">
              <div className="post-author-avatar">GQ</div>
              <div>
                <div className="post-author-name">{post.author.name}</div>
                <div className="post-author-role">{post.author.role}</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Post Body & Sidebar */}
      <div className="container">
        <div className="post-body-container">
          {/* Table of Contents */}
          {post.tableOfContents && post.tableOfContents.length > 0 && (
            <aside className="post-toc" aria-label="Table of Contents">
              <div className="post-toc-title">Table of Contents</div>
              <ul className="post-toc-list">
                {post.tableOfContents.map((toc) => (
                  <li key={toc.id}>
                    <a href={`#${toc.id}`}>{toc.text}</a>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {/* AEO Direct Answer / Executive Summary Box */}
          {post.quickAnswer && (
            <section className="aeo-direct-answer" aria-label="Executive Summary & Direct Answer">
              <span className="aeo-badge">AEO Quick Answer</span>
              <h2 className="aeo-direct-answer-title">Key Takeaway &amp; Summary</h2>
              <p className="aeo-direct-answer-text">{post.quickAnswer}</p>
            </section>
          )}

          {/* Article Content */}
          <article className="post-article">
            {post.content.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="post-section"
              >
                <h2 className="post-section-heading">{section.heading}</h2>

                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="post-paragraph">
                    {p}
                  </p>
                ))}

                {section.bulletPoints && section.bulletPoints.length > 0 && (
                  <ul className="post-bullet-list">
                    {section.bulletPoints.map((bullet, idx) => (
                      <li key={idx} className="post-bullet-item">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}

                {section.callout && (
                  <div className="post-callout">
                    <div className="post-callout-title">
                      {section.callout.title}
                    </div>
                    <div className="post-callout-text">
                      {section.callout.text}
                    </div>
                    {section.callout.ctaHref && section.callout.ctaText && (
                      <Link
                        href={section.callout.ctaHref}
                        className="post-callout-link"
                      >
                        <span>{section.callout.ctaText}</span>
                        <ArrowRightIcon />
                      </Link>
                    )}
                  </div>
                )}
              </section>
            ))}

            {/* AEO / GEO Interactive FAQ Section */}
            {post.faqs && post.faqs.length > 0 && (
              <section className="post-faq-section" aria-label="Frequently Asked Questions">
                <div className="post-faq-header">
                  <span className="post-faq-badge">AEO &amp; Search Q&amp;A</span>
                  <h2 className="post-faq-title">Frequently Asked Questions</h2>
                </div>

                <div className="post-faq-list">
                  {post.faqs.map((faq, idx) => (
                    <details key={idx} className="post-faq-item">
                      <summary className="post-faq-question">{faq.question}</summary>
                      <div className="post-faq-answer">{faq.answer}</div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Bottom Conversion Box */}
            <div className="post-bottom-cta">
              <span className="post-bottom-cta-badge">LET&apos;S SCALE YOUR SITE</span>
              <h2 className="post-bottom-cta-headline">{post.cta.headline}</h2>
              <p className="post-bottom-cta-subline">{post.cta.subline}</p>
              <Link href={post.cta.buttonHref} className="blog-btn-primary">
                <span>{post.cta.buttonText}</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </article>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div className="post-related-section">
              <div className="post-related-title">
                <span>Related Engineering &amp; Growth Insights</span>
              </div>

              <div className="blog-grid">
                {relatedPosts.map((related) => (
                  <article key={related.slug} className="blog-card">
                    <div className="blog-meta-row">
                      <span className="blog-category-tag">
                        {related.category}
                      </span>
                      <span className="blog-meta-dot">&bull;</span>
                      <span className="blog-read-time">{related.readTime}</span>
                    </div>

                    <h3 className="blog-card-title">
                      <Link href={`/blog/${related.slug}`}>
                        {related.title}
                      </Link>
                    </h3>

                    <p className="blog-card-excerpt">{related.excerpt}</p>

                    <div className="blog-card-footer">
                      <Link
                        href={`/blog/${related.slug}`}
                        className="blog-read-link"
                      >
                        <span>Read Blueprint</span>
                        <ArrowRightIcon />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
