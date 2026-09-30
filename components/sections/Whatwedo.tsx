"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Search,
} from "lucide-react";

import "./Whatwedo.css";

const websiteServices = [
  {
    label: "Website Design",
    href: "/services/website-design-development",
  },
  {
    label: "Website Development",
    href: "/services/website-design-development",
  },
  {
    label: "Website Maintenance",
    href: "/services/website-maintenance",
  },
  {
    label: "E-commerce",
    href: "/services/website-design-development",
  },
  {
    label: "Shopify",
    href: "/services/website-design-development",
  },
];

const marketingServices = [
  {
    label: "SEO",
    href: "/services/seo",
  },
  {
    label: "SEO-Optimized Websites",
    href: "/services/seo",
  },
  {
    label: "Social Media Management",
    href: "/services/social-media-management",
  },
  {
    label: "Content Planning",
    href: "/services/social-media-management",
  },
];

export default function WhatWeDo() {
  return (
    <section
      className="what-we-do-section"
      aria-labelledby="what-we-do-title"
    >
      <div className="container">

        {/* Section Header */}
        <div className="what-we-do-header">

          <div className="what-we-do-label">
            <span
              className="what-we-do-label-line"
              aria-hidden="true"
            />
            WHAT WE DO
          </div>

          <div className="what-we-do-header-content">
            <h2 id="what-we-do-title">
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

        {/* Service Cards */}
        <div className="what-we-do-grid">

          {/* BUILD */}
          <article className="what-we-do-card what-we-do-card-build">

            <div
              className="what-we-do-card-grid"
              aria-hidden="true"
            />

            {/* Top */}
            <div className="what-we-do-card-top">
              <span className="what-we-do-number">
                01
              </span>

              <span className="what-we-do-card-label">
                BUILD
              </span>
            </div>

            {/* Icon */}
            <div
              className="what-we-do-icon"
              aria-hidden="true"
            >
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
                <Link
                  href={service.href}
                  className="what-we-do-service"
                  key={service.label}
                  aria-label={`Explore ${service.label}`}
                >
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <strong>
                    {service.label}
                  </strong>

                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>

          </article>

          {/* REACH */}
          <article className="what-we-do-card what-we-do-card-reach">

            <div
              className="what-we-do-card-grid"
              aria-hidden="true"
            />

            {/* Top */}
            <div className="what-we-do-card-top">
              <span className="what-we-do-number">
                02
              </span>

              <span className="what-we-do-card-label">
                REACH
              </span>
            </div>

            {/* Icon */}
            <div
              className="what-we-do-icon"
              aria-hidden="true"
            >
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
                <Link
                  href={service.href}
                  className="what-we-do-service"
                  key={service.label}
                  aria-label={`Explore ${service.label}`}
                >
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <strong>
                    {service.label}
                  </strong>

                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>

          </article>

        </div>

        {/* Bottom Brand Statement */}
        <div className="what-we-do-bottom">

          <div className="what-we-do-bottom-left">
            <div>
              <span>
                ONE DIGITAL PARTNER
              </span>

              <strong>
                Build it. Maintain it. Grow it.
              </strong>
            </div>
          </div>

          <div
            className="what-we-do-framework"
            aria-label="Growqwiq framework"
          >
            <span className="framework-build">
              BUILD
            </span>

            <span
              className="framework-divider"
              aria-hidden="true"
            >
              /
            </span>

            <span className="framework-reach">
              REACH
            </span>

            <span
              className="framework-divider"
              aria-hidden="true"
            >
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