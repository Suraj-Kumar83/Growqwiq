import type { Metadata } from "next";

import FeaturedWork from "@/components/sections/SelectedWork";
import Hero from "@/components/sections/Hero";
import WhatWeDo from "@/components/sections/Whatwedo";
import WhyGrowqwiq from "@/components/sections/WhyGrowqwiq";
import ClientMarquee from "@/components/sections/ClientMarquee";
import HowWeWork from "@/components/sections/HowWeWork";
import FAQ from "@/components/sections/FAQ";
import FAQSchema from "@/components/seo/FAQSchema";

const homeFaqs = [
  {
    question: "What services does Growqwiq provide?",
    answer:
      "Growqwiq provides website design, website development, website maintenance, SEO and social media management. We can work on individual services or combine them based on your business requirements.",
  },
  {
    question: "Do you build websites from scratch?",
    answer:
      "Yes. We can design and develop websites from the ground up based on your brand, business goals, content and functionality requirements.",
  },
  {
    question: "Do you provide website maintenance after launch?",
    answer:
      "Yes. Website maintenance can include content updates, technical improvements, bug fixes, performance checks and other ongoing website requirements.",
  },
  {
    question: "Do you provide SEO services?",
    answer:
      "Yes. We work on SEO-focused website foundations and SEO activities designed to improve a website's search visibility. The exact scope depends on the website and business requirements.",
  },
  {
    question: "Do you manage social media accounts?",
    answer:
      "Yes. Our social media management service can cover content planning, post and reel planning, publishing support, profile optimization and maintaining a consistent social media presence.",
  },
  {
    question: "Can you work on an existing website?",
    answer:
      "Yes. We can work with an existing website for redesigns, improvements, maintenance, new functionality, SEO-related improvements or other development requirements.",
  },
  {
    question: "Which technologies and platforms do you work with?",
    answer:
      "Our development stack includes Next.js, React.js, JavaScript, TypeScript, Tailwind CSS, Node.js, Express.js, PostgreSQL, MongoDB, Supabase and AWS. We also work with Shopify, WordPress and custom-coded websites.",
  },
];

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

      {/* AEO / GEO Structured FAQ Schema */}
      <FAQSchema items={homeFaqs} />
    </main>
  );
}