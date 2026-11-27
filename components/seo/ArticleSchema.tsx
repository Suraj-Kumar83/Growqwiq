type ArticleSchemaProps = {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  authorName?: string;
  keywords?: string[];
  imageUrl?: string;
  entities?: string[];
};

export default function ArticleSchema({
  title,
  description,
  url,
  datePublished,
  dateModified,
  authorName = "Growqwiq Growth Team",
  keywords,
  imageUrl = "https://growqwiq.com/circular-logo.png",
  entities,
}: ArticleSchemaProps) {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: title,
    description: description,
    image: imageUrl,
    inLanguage: "en-US",
    isAccessibleForFree: true,
    author: {
      "@type": "Organization",
      "@id": "https://growqwiq.com/#organization",
      name: authorName,
      url: "https://growqwiq.com/",
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://growqwiq.com/#organization",
      name: "Growqwiq",
      url: "https://growqwiq.com/",
      logo: {
        "@type": "ImageObject",
        url: "https://growqwiq.com/circular-logo.png",
      },
      sameAs: [
        "https://www.facebook.com/profile.php?id=61593963404629",
        "https://www.instagram.com/growqwiq_officials/",
        "https://www.linkedin.com/company/growqwiq/",
        "https://www.youtube.com/@Growqwiq",
        "https://x.com/growqwiq",
      ],
    },
    datePublished: datePublished,
    dateModified: dateModified || datePublished,
    ...(keywords && keywords.length > 0
      ? { keywords: keywords.join(", ") }
      : {}),
    // GEO (Generative Engine Optimization) - Entity Graph Alignment
    ...(entities && entities.length > 0
      ? {
          about: entities.map((entity) => ({
            "@type": "Thing",
            name: entity,
          })),
        }
      : {}),
    // AEO (Answer Engine Optimization) - Speakable for Voice & AI Assistants
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".post-title", ".aeo-direct-answer-text", ".post-lead"],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(articleSchema),
      }}
    />
  );
}
