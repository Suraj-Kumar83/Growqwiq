"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Search,
  Share2,
  Wrench,
} from "lucide-react";

import "./Whatwedo.css";

const websiteServices = [
  "Website Design",
  "Website Development",
  "Website Maintenance",
  "E-commerce",
  "Shopify",
];

const marketingServices = [
  "SEO",
  "SEO-Optimized Websites",
  "Social Media Management",
  "Content Planning",
];

export default function WhatWeDo() {
  return (
    <section className="what-we-do-section">
      <div className="container">

        {/* =====================================================
            SECTION HEADER
        ===================================================== */}

        <div className="what-we-do-header">

          <div className="what-we-do-label">
            <span className="what-we-do-label-line" />
            WHAT WE DO
          </div>

          <div className="what-we-do-header-content">
            <h2>
              Digital solutions
              <br />
              built around your business.
            </h2>

            <p>
              From building your website to helping your brand stay visible,
              we bring web development and digital marketing together under
              one digital partner.
            </p>
          </div>

        </div>


        {/* =====================================================
            SERVICE CARDS
        ===================================================== */}

        <div className="what-we-do-grid">

          {/* =================================================
              BUILD CARD
          ================================================= */}

          <article className="what-we-do-card what-we-do-card-build">

            <div className="what-we-do-card-grid" />

            {/* Top */}
            <div className="what-we-do-card-top">

              <span className="what-we-do-number">
                01
              </span>

              <span className="what-we-do-card-label">
                BUILD
              </span>

              <div className="what-we-do-card-arrow">
                <ArrowUpRight size={20} />
              </div>

            </div>


            {/* Icon */}
            <div className="what-we-do-icon">
              <Code2 size={25} />
            </div>


            {/* Content */}
            <div className="what-we-do-card-content">

              <span className="what-we-do-mini-label">
                WEBSITE SOLUTIONS
              </span>

              <h3>
                Websites that
                <br />
                work for your business.
              </h3>

              <p>
                We design, develop and maintain professional websites built
                around your brand, audience and business requirements.
              </p>

            </div>


            {/* Services */}
            <div className="what-we-do-services">

              {websiteServices.map((service, index) => (
                <div
                  className="what-we-do-service"
                  key={service}
                >
                  <span>
                    0{index + 1}
                  </span>

                  <strong>
                    {service}
                  </strong>

                  <ArrowUpRight size={13} />
                </div>
              ))}

            </div>


            {/* Bottom */}
            <div className="what-we-do-card-footer">

              <Link
                href="/services"
                className="what-we-do-link"
              >
                Explore Website Solutions
                <ArrowUpRight size={15} />
              </Link>

            </div>

          </article>


          {/* =================================================
              REACH CARD
          ================================================= */}

          <article className="what-we-do-card what-we-do-card-reach">

            <div className="what-we-do-card-grid" />

            {/* Top */}
            <div className="what-we-do-card-top">

              <span className="what-we-do-number">
                02
              </span>

              <span className="what-we-do-card-label">
                REACH
              </span>

              <div className="what-we-do-card-arrow">
                <ArrowUpRight size={20} />
              </div>

            </div>


            {/* Icon */}
            <div className="what-we-do-icon">
              <Search size={25} />
            </div>


            {/* Content */}
            <div className="what-we-do-card-content">

              <span className="what-we-do-mini-label">
                DIGITAL MARKETING
              </span>

              <h3>
                Stay visible
                <br />
                where it matters.
              </h3>

              <p>
                We help businesses improve their search visibility and
                maintain a consistent, professional presence across social
                media.
              </p>

            </div>


            {/* Services */}
            <div className="what-we-do-services">

              {marketingServices.map((service, index) => (
                <div
                  className="what-we-do-service"
                  key={service}
                >
                  <span>
                    0{index + 1}
                  </span>

                  <strong>
                    {service}
                  </strong>

                  <ArrowUpRight size={13} />
                </div>
              ))}

            </div>


            {/* Bottom */}
            <div className="what-we-do-card-footer">

              <Link
                href="/services"
                className="what-we-do-link"
              >
                Explore Digital Marketing
                <ArrowUpRight size={15} />
              </Link>

            </div>

          </article>

        </div>


        {/* =====================================================
            BOTTOM BRAND STATEMENT
        ===================================================== */}

        <div className="what-we-do-bottom">

          <div className="what-we-do-bottom-left">

            <div className="what-we-do-bottom-icon">
              <Share2 size={18} />
            </div>

            <div>
              <span>
                ONE DIGITAL PARTNER
              </span>

              <strong>
                Build it. Maintain it. Grow it.
              </strong>
            </div>

          </div>


          <div className="what-we-do-framework">

            <span className="framework-build">
              BUILD
            </span>

            <span className="framework-divider">
              /
            </span>

            <span className="framework-reach">
              REACH
            </span>

            <span className="framework-divider">
              /
            </span>

            <span className="framework-grow">
              GROW
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}