import FeaturedWork from "@/components/sections/SelectedWork";
import Hero from "@/components/sections/Hero";
import WhatWeDo from "@/components/sections/Whatwedo";
import WhyGrowqwiq from "@/components/sections/WhyGrowqwiq";
import ClientMarquee from "@/components/sections/ClientMarquee";
import HowWeWork from "@/components/sections/HowWeWork";
import FAQ from "@/components/sections/FAQ";

export default function Home() {
  return (
    <main>
      <Hero />
      <WhatWeDo/>
       <ClientMarquee/>
      <WhyGrowqwiq/>
      <FeaturedWork/>
      
     
      <HowWeWork/>
      <FAQ/>
     
    
    </main>
  );
}