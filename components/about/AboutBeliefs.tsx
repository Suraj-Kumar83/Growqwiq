"use client";

import {
  ArrowUpRight,
  Compass,
  Layers3,
  RefreshCw,
  Sparkles,
} from "lucide-react";

import "./AboutBeliefs.css";

const beliefs = [
  {
    number: "01",
    title: "THINK BEFORE WE BUILD",
    description:
      "We don't believe every business problem needs a new website. We first understand what exists, what's missing and what actually needs to change.",
    icon: Compass,
  },
  {
    number: "02",
    title: "DESIGN WITH PURPOSE",
    description:
      "Design isn't decoration. Every layout, interaction and piece of content should make the experience clearer and easier to use.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "BUILD FOR THE LONG TERM",
    description:
      "A website shouldn't stop being useful after launch. We build with maintainability, scalability and future improvements in mind.",
    icon: Layers3,
  },
  {
    number: "04",
    title: "IMPROVE CONTINUOUSLY",
    description:
      "Digital presence is not a one-time project. Websites, SEO and social media need to evolve as your business changes.",
    icon: RefreshCw,
  },
];

export default function AboutBeliefs() {
  return (
    <section className="about-beliefs">
      <div className="container">

        {/* Section Header */}
        <div className="about-beliefs-header">
          <div className="about-beliefs-label">
            <span className="about-beliefs-dot" />
            WHAT WE BELIEVE
          </div>

          <span className="about-beliefs-index">
            03 / 04
          </span>
        </div>


        {/* Main Statement */}
        <div className="about-beliefs-intro">

          <div className="about-beliefs-intro-left">
            <span className="about-beliefs-small-label">
              OUR APPROACH
            </span>
          </div>

          <div className="about-beliefs-intro-right">
            <h2>
              We believe good
              <br />
              digital work
              <br />
              <span>should do more.</span>
            </h2>

            <p>
              Every digital project is an opportunity to make something
              clearer, more useful and more valuable for the business
              behind it.
            </p>
          </div>

        </div>


        {/* Belief Grid */}
        <div className="about-beliefs-grid">

          {beliefs.map((belief) => {
            const Icon = belief.icon;

            return (
              <article
                className="about-belief-card"
                key={belief.number}
              >

                <div className="about-belief-top">

                  <span className="about-belief-number">
                    {belief.number}
                  </span>

                  <div className="about-belief-icon">
                    <Icon size={18} />
                  </div>

                </div>


                <div className="about-belief-content">

                  <h3>
                    {belief.title}
                  </h3>

                  <p>
                    {belief.description}
                  </p>

                </div>


                <div className="about-belief-bottom">

                  <span>
                    GROWQWIQ / {belief.number}
                  </span>

                  <ArrowUpRight
                    size={17}
                    className="about-belief-arrow"
                  />

                </div>

              </article>
            );
          })}

        </div>


        {/* Bottom Statement */}
        <div className="about-beliefs-footer">

          <span className="about-beliefs-footer-line" />

          <p>
            We care about what happens after the website goes live —
            because that's when the real work begins.
          </p>

        </div>

      </div>
    </section>
  );
}