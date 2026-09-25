import type { Metadata } from "next";
import HNBguDigitalPlatformsCaseStudy from "@/components/case-studies/HNBguDigitalPlatformsCaseStudy";

export const metadata: Metadata = {
  title: "HNBGU Digital Platforms | Institutional Web Development Case Study",
  description:
    "Three dynamic institutional websites designed and developed for Hemvati Nandan Bahuguna Garhwal University using Next.js.",
};

export default function HNBguDigitalPlatformsPage() {
  return (
    <main>
      <HNBguDigitalPlatformsCaseStudy />
    </main>
  );
}