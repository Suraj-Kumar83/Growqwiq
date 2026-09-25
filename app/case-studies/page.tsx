import CaseStudiesHero from "@/components/case-studies/CaseStudiesHero";
import CaseStudiesWork from "@/components/case-studies/CaseStudiesWork";
import CaseStudiesApproach from "@/components/case-studies/CaseStudiesApproach";

export default function CaseStudiesPage() {
  return (
    <main>
      <CaseStudiesHero />

      <CaseStudiesWork />

      <CaseStudiesApproach />
    </main>
  );
}