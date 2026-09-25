"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import "./AboutWhoWeAre.css";

const principles = [
  {
    number: "01",
    title: "BUILD",
    description: "Create a strong digital foundation.",
  },
  {
    number: "02",
    title: "REACH",
    description: "Connect your business with the right audience.",
  },
  {
    number: "03",
    title: "GROW",
    description: "Keep improving what you've already built.",
  },
];

export default function AboutWhoWeAre() {
  return (
    <section className="about-who">
      <div className="container">

        {/* Header */}
        <div className="about-who-header">
          <span className="about-who-eyebrow">
            WHO WE ARE
          </span>

          <div className="about-who-index">
            <span>02</span>
            <span>/</span>
            <span>ABOUT</span>
          </div>
        </div>


        {/* Main Content */}
        <div className="about-who-main">

          {/* Left */}
          <div className="about-who-intro">

            <h2>
              A digital partner
              <br />
              for businesses
              <br />
              <span>that want to keep moving.</span>
            </h2>

            <div className="about-who-copy">

              <p>
                Businesses don't need another website that simply
                looks good.
              </p>

              <p>
                They need a digital presence that works — one that
                communicates clearly, performs across devices, can
                be found through search and can evolve as the
                business grows.
              </p>

              <p>
                That's where Growqwiq comes in.
              </p>

              <p>
                We build, maintain and market digital experiences
                for businesses. Our work brings together website
                design and development, ongoing website support,
                SEO and social media management.
              </p>

            </div>

            <Link
              href="/services/website-design-development"
              className="about-who-link"
            >
              Explore What We Do
              <ArrowUpRight size={17} />
            </Link>

          </div>


          {/* Right */}
          <div className="about-who-principles">

            {principles.map((item) => (
              <div
                className="about-who-principle"
                key={item.number}
              >

                <div className="about-who-principle-number">
                  {item.number}
                </div>

                <div className="about-who-principle-content">

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.description}
                  </p>

                </div>

                <span className="about-who-principle-line" />

              </div>
            ))}

          </div>

        </div>


        {/* Bottom Statement */}
        <div className="about-who-statement">

          <span className="about-who-statement-mark">
            "
          </span>

          <p>
            Your digital presence shouldn't be something you
            launch and leave behind. It should evolve with your
            business.
          </p>

        </div>

      </div>
    </section>
  );
}