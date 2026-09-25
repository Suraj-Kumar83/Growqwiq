import type { Metadata } from "next";
import HandmadeWorldCaseStudy from "@/components/case-studies/HandmadeWorldCaseStudy";

export const metadata: Metadata = {
  title:
    "Handmade World Craft Supplies | Premium E-commerce Website Case Study",
  description:
    "A premium WordPress e-commerce experience designed and developed for Handmade World Craft Supplies, focused on gifting, wedding stationery and handcrafted products.",
};

export default function HandmadeWorldCaseStudyPage() {
  return (
    <main>
      <HandmadeWorldCaseStudy />
    </main>
  );
}