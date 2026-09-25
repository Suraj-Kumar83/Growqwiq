import type { Metadata } from "next";
import RoshanakSystemCaseStudy from "@/components/case-studies/RoshanakSystemCaseStudy";

export const metadata: Metadata = {
  title: "Roshanak System | Digital Transformation Case Study",
  description:
    "A complete digital transformation of Roshanak System from an unclear digital presence into a premium, structured and modern digital experience.",
};

export default function RoshanakSystemPage() {
  return (
    <main>
      <RoshanakSystemCaseStudy />
    </main>
  );
}