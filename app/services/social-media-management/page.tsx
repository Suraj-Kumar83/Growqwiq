import SocialMediaHero from "@/components/services/SocialMediaHero";
import SocialMediaOfferings from "@/components/services/SocialMediaOfferings";
import UniqueSeriesCaseStudyOverview from "@/components/services/UniqueSeriesCaseStudyOverview";

export default function SocialMediaManagementPage() {
  return (
    <main>
      <SocialMediaHero />
      <SocialMediaOfferings />

      <UniqueSeriesCaseStudyOverview />

      {/* Other social media sections */}
    </main>
  );
}