import Technology from "@/components/sections/Technology";
import WebsiteDevelopmentHero from "@/components/services/WebsiteDevelopmentHero";
import WebsiteTrustBar from "@/components/services/WebsiteTrustBar";
import WebsiteTypes from "@/components/services/WebsiteTypes";

export default function WebsiteDesignDevelopmentPage() {
  return (
    <main>
      <WebsiteDevelopmentHero />
      <WebsiteTrustBar/>
      <WebsiteTypes/>
      <Technology/>
    </main>
  );
}