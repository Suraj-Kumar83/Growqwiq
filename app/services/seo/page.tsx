import SEOHero from "@/components/services/SEOHero";
import SEOFoundation from "@/components/services/SEOFoundation";
import SEOCTA from "@/components/services/SEOCTA";

export default function SEOPage() {
  return (
    <main>

      {/* 01 — SEO Hero */}
      <SEOHero />

      {/* 02 — SEO Foundation */}
      <SEOFoundation />

      {/* SEO CTA */}
      <SEOCTA />

    </main>
  );
}