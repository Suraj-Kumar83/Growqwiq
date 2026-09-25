import WebsiteMaintenanceHero from "@/components/services/WebsiteMaintenanceHero";
import WebsiteMaintenanceTrustBar from "@/components/services/WebsiteMaintenanceTrustBar";
import WebsiteMaintenanceWhatWeHandle from "@/components/services/WebsiteMaintenanceWhatWeHandle";
import WebsiteMaintenanceImprovements from "@/components/services/WebsiteMaintenanceImprovements";

export default function WebsiteMaintenancePage() {
  return (
    <main>
      {/* 01 */}
      <WebsiteMaintenanceHero />

      {/* 02 */}
      <WebsiteMaintenanceTrustBar />

      {/* 03 */}
      <WebsiteMaintenanceWhatWeHandle />

      {/* 04 */}
      <WebsiteMaintenanceImprovements />
    </main>
  );
}