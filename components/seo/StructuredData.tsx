
export default function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://growqwiq.com/#organization",
    name: "Growqwiq",
    url: "https://growqwiq.com/",
    logo: {
      "@type": "ImageObject",
      url: "https://growqwiq.com/circular-logo.png",
    },
    description:
      "Growqwiq builds websites, e-commerce experiences and digital growth solutions for businesses, institutions and growing brands.",

    sameAs: [
      "https://www.facebook.com/profile.php?id=61593963404629",
      "https://www.instagram.com/growqwiq_officials/",
      "https://www.linkedin.com/company/growqwiq/",
      "https://www.youtube.com/@Growqwiq",
      "https://x.com/growqwiq",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://growqwiq.com/#website",
    name: "Growqwiq",
    url: "https://growqwiq.com/",
    publisher: {
      "@id": "https://growqwiq.com/#organization",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
    </>
  );
}
