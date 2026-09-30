import type { Metadata } from "next";

import FeaturedWork from "@/components/sections/SelectedWork";
import Hero from "@/components/sections/Hero";
import WhatWeDo from "@/components/sections/Whatwedo";
import WhyGrowqwiq from "@/components/sections/WhyGrowqwiq";
import ClientMarquee from "@/components/sections/ClientMarquee";
import HowWeWork from "@/components/sections/HowWeWork";
import FAQ from "@/components/sections/FAQ";

export const metadata: Metadata = {
  title: "Web Development & Digital Growth Agency",

  description:
    "Growqwiq builds high-performance websites, e-commerce experiences and digital growth solutions that help businesses build, reach and grow online.",

  alternates: {
    canonical: "https://growqwiq.com/",
  },

  openGraph: {
    title: "Web Development & Digital Growth Agency | Growqwiq",
    description:
      "Growqwiq builds high-performance websites, e-commerce experiences and digital growth solutions that help businesses build, reach and grow online.",
    url: "https://growqwiq.com/",
    siteName: "Growqwiq",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Web Development & Digital Growth Agency | Growqwiq",
    description:
      "Growqwiq builds high-performance websites, e-commerce experiences and digital growth solutions that help businesses build, reach and grow online.",
  },
};

export default function Home() {
  return (
    <main>
      {/* 01 — Hero */}
      <Hero />

      {/* 02 — What We Do */}
      <WhatWeDo />

      {/* 03 — Our Clients */}
      <ClientMarquee />

      {/* 04 — Why Growqwiq */}
      <WhyGrowqwiq />

      {/* 05 — Selected Work */}
      <FeaturedWork />

      {/* 06 — How We Work */}
      <HowWeWork />

      {/* 07 — FAQ */}
      <FAQ />
    </main>
  );
}