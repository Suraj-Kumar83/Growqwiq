import type { Metadata } from "next";
import MedicalWebsiteCaseStudy from "@/components/case-studies/MedicalWebsiteCaseStudy";

export const metadata: Metadata = {
  title: "IBN Medical | Medical B2B Website Case Study",
  description:
    "A professional medical B2B website designed and developed to present healthcare products and business information through a structured digital experience.",
};

export default function MedicalWebsiteCaseStudyPage() {
  return (
    <main>
      <MedicalWebsiteCaseStudy />
    </main>
  );
}