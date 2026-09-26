"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import StartProjectButton from "../contact/StartProjectButton";

import "./CaseStudiesHero.css";

const featuredProjects = [
  {
    number: "01",
    category: "SOCIAL MEDIA",
    title: "Unique Series",
    description:
      "Building a stronger social presence through structured content, creative direction and platform management.",
    image: "/hero1.png",
  },

  {
    number: "02",
    category: "WEB DEVELOPMENT",
    title: "Business Website",
    description:
      "A responsive website built with a focus on usability, structure and long-term maintainability.",
    image: "/hero2.png",
  },
];

export default function CaseStudiesHero() {
  return (
    <section className="case-studies-hero">

      {/* Background */}
      <div className="case-studies-hero-bg-word">
        WORK
      </div>

      <div className="case-studies-hero-glow" />

      <div className="container case-studies-hero-container">

        {/* =========================================
            TOP BAR
        ========================================= */}




        {/* =========================================
            MAIN
        ========================================= */}

        <div className="case-studies-hero-main">

          {/* LEFT */}
          <div className="case-studies-hero-content">

            <div className="case-studies-hero-kicker">
              SELECTED PROJECTS
            </div>

            <h1 className="case-studies-hero-title">
              Work that
              <br />
              turns ideas
              <br />
              <span>into outcomes.</span>
            </h1>

            <p className="case-studies-hero-description">
              A selection of projects where we worked across strategy,
              design, development, SEO and social media to help businesses
              build, reach and grow.
            </p>


            {/* CTA */}

            <div className="case-studies-hero-actions">

              <Link
                href="/audit"
                className="case-studies-hero-primary"
              >
                Get Free Audit Website
                <ArrowRight size={17} />
              </Link>
              <StartProjectButton className="case-studies-hero-secondary">
                Start a Project
                <ArrowUpRight size={17} />
              </StartProjectButton>

            </div>


            {/* Small statement */}

            <div className="case-studies-hero-statement">

              <span>
                OUR WORK
              </span>

              <p>
                Every project starts with a business problem.
                <strong>
                  {" "}
                  The work is about solving it well.
                </strong>
              </p>

            </div>

          </div>


          {/* =========================================
              RIGHT PROJECT VISUAL
          ========================================= */}

          <div className="case-studies-hero-visual">

            {/* Project counter */}



            {/* Main image */}

            <div className="case-studies-featured-image">

              <Image
                src={featuredProjects[0].image}
                alt={featuredProjects[0].title}
                fill
                priority
                sizes="(max-width: 900px) 90vw, 50vw"
              />

              <div className="case-studies-image-overlay" />


              {/* Image label */}

              <div className="case-studies-image-label">

                <span>
                  {featuredProjects[0].number}
                </span>

                <div>
                  <small>
                    {featuredProjects[0].category}
                  </small>

                  <strong>
                    {featuredProjects[0].title}
                  </strong>
                </div>

                <ArrowUpRight size={17} />

              </div>

            </div>


            {/* Secondary image */}

            <div className="case-studies-secondary-image">

              <Image
                src={featuredProjects[1].image}
                alt={featuredProjects[1].title}
                fill
                sizes="(max-width: 900px) 45vw, 20vw"
              />

              <div />

            </div>


            {/* Project index */}

            <div className="case-studies-index">

              {featuredProjects.map((project) => (
                <div
                  className="case-studies-index-item"
                  key={project.number}
                >

                  <span>
                    {project.number}
                  </span>

                  <div>
                    <strong>
                      {project.title}
                    </strong>

                    <small>
                      {project.category}
                    </small>
                  </div>

                </div>
              ))}

            </div>


            {/* Decorative text */}

            <div className="case-studies-visual-label">
              BUILD · REACH · GROW
            </div>

          </div>

        </div>
      </div>

    </section>
  );
}