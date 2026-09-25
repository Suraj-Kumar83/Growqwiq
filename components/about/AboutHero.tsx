"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Search,
  TrendingUp,
  Sparkles,
} from "lucide-react";

import "./AboutHero.css";

const principles = [
  {
    number: "01",
    title: "BUILD",
    description: "Websites that perform.",
    icon: Code2,
  },
  {
    number: "02",
    title: "REACH",
    description: "Be visible where it matters.",
    icon: Search,
  },
  {
    number: "03",
    title: "GROW",
    description: "Keep improving with purpose.",
    icon: TrendingUp,
  },
];

export default function AboutHero() {
  return (
    <section className="about-hero">

      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="about-hero-background">
        <div className="about-hero-green-glow" />
        <div className="about-hero-bronze-glow" />
      </div>

      <div className="about-hero-bg-word">
        ABOUT
      </div>


      <div className="container about-hero-container">

        {/* =====================================================
            TOP BAR
        ===================================================== */}

    


        {/* =====================================================
            MAIN HERO
        ===================================================== */}

        <div className="about-hero-main">

          {/* =================================================
              LEFT CONTENT
          ================================================= */}

          <div className="about-hero-content">

            <div className="about-hero-kicker">
              DIGITAL PARTNER FOR GROWING BUSINESSES
            </div>


            <h1 className="about-hero-title">

              <span className="about-title-dark">
                We build digital
              </span>

              <br />

              <span className="about-title-dark">
                experiences that
              </span>

              <br />

              <span className="about-title-accent">
                move businesses
              </span>

              <br />

              <span className="about-title-accent">
                forward.
              </span>

            </h1>


            <p className="about-hero-description">
              Growqwiq is a digital agency focused on building, improving
              and marketing digital experiences for businesses — from
              websites and ongoing support to SEO and social media management.
            </p>


            {/* CTA */}

            <div className="about-hero-actions">

              <Link
                href="/contact"
                className="about-hero-primary"
              >
                Start a Project
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/services/social-media-management"
                className="about-hero-secondary"
              >
                Explore Services
                <ArrowUpRight size={17} />
              </Link>

            </div>


            {/* =================================================
                STATEMENT
            ================================================= */}

            <div className="about-hero-statement">

              <div className="about-hero-statement-icon">
                <Sparkles size={18} />
              </div>

              <div className="about-hero-statement-content">

                <span>
                  OUR APPROACH
                </span>

                <p>
                  We don't just build what you're asking for.
                  <strong>
                    {" "}
                    We help you understand what your digital presence needs.
                  </strong>
                </p>

              </div>

            </div>

          </div>


          {/* =================================================
              RIGHT VISUAL
          ================================================= */}

          <div className="about-hero-visual">

            {/* Green background glow */}

            <div className="about-hero-visual-glow" />


            {/* =================================================
                BACK IMAGE 1
            ================================================= */}

            <div className="about-image about-image-one">

              <Image
                src="/about-hero.png"
                alt="Modern workspace"
                fill
                priority
                sizes="(max-width: 900px) 70vw, 30vw"
              />

              <div className="about-image-overlay" />

            </div>


            {/* =================================================
                BACK IMAGE 2
            ================================================= */}

            <div className="about-image about-image-two">

              <Image
                src="/about-hero-2.png"
                alt="Creative digital workspace"
                fill
                sizes="(max-width: 900px) 65vw, 28vw"
              />

              <div className="about-image-overlay" />

            </div>


            {/* =================================================
                BACK IMAGE 3
            ================================================= */}

            <div className="about-image about-image-three">

              <Image
                src="/about-hero-3.png"
                alt="Digital workspace detail"
                fill
                sizes="(max-width: 900px) 50vw, 20vw"
              />

              <div className="about-image-overlay" />

            </div>


            {/* =================================================
                MAIN BRAND CARD
            ================================================= */}

            <div className="about-brand-card">

              {/* Card header */}

              <div className="about-brand-card-header">

                <strong>
                  GROWQWIQ
                </strong>

                <span>
                  DIGITAL AGENCY
                </span>

              </div>


              {/* Card identity */}

              <div className="about-brand-identity">

                <div className="about-brand-logo">

                  <Image
                    src="/circular-logo.png"
                    alt="Growqwiq"
                    width={110}
                    height={110}
                    priority
                  />

                </div>


                <div className="about-brand-established">

                  <span>
                    ESTABLISHED
                  </span>

                  <strong>
                    2026
                  </strong>

                  <i />

                </div>

              </div>


              {/* Main statement */}

              <div className="about-brand-statement">

                <span>
                  OUR IDEA
                </span>

                <p>
                  Digital work should not simply exist.
                  <strong>
                    {" "}
                    It should move the business forward.
                  </strong>
                </p>

              </div>


              {/* =================================================
                  PRINCIPLES
              ================================================= */}

              <div className="about-brand-principles">

                {principles.map((item) => {

                  const Icon = item.icon;

                  return (
                    <div
                      className="about-brand-principle"
                      key={item.number}
                    >

                      <div className="about-principle-icon">
                        <Icon size={17} />
                      </div>

                      <span>
                        {item.number}
                      </span>

                      <strong>
                        {item.title}
                      </strong>

                      <small>
                        {item.description}
                      </small>

                    </div>
                  );

                })}

              </div>


              {/* Card footer */}

              <div className="about-brand-footer">

                <span>
                  BUILD&nbsp;&nbsp;·&nbsp;&nbsp;REACH&nbsp;&nbsp;·&nbsp;&nbsp;GROW
                </span>

                <div className="about-brand-footer-arrow">
                  <ArrowUpRight size={17} />
                </div>

              </div>

            </div>


            {/* =================================================
                FLOATING NOTE
            ================================================= */}

            <div className="about-floating-note">

              <span>
                PEOPLE
              </span>

              <span>
                IDEAS
              </span>

              <span>
                STRATEGY
              </span>

              <span>
                TECHNOLOGY
              </span>

              <span>
                IMPACT
              </span>

            </div>


            {/* =================================================
                FLOATING MESSAGE
            ================================================= */}

            <div className="about-floating-message">

              <span className="about-floating-message-line" />

              <div>

                <small>
                  DIGITAL PARTNER
                </small>

                <strong>
                  For what's next.
                </strong>

              </div>

            </div>


            {/* =================================================
                SMALL CAPTION
            ================================================= */}

            <div className="about-visual-caption">

              <span>
                BETTER WEBSITES
              </span>

              <span>
                BRIGHTER BUSINESSES
              </span>

            </div>


            {/* =================================================
                DECORATIVE ARC
            ================================================= */}

            <div className="about-visual-arc" />

            <div className="about-visual-dot" />

          </div>

        </div>


        {/* =====================================================
            BOTTOM FRAMEWORK
        ===================================================== */}

        <div className="about-hero-bottom">


       

        </div>

      </div>

    </section>
  );
}