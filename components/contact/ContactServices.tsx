"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Search,
  Share2,
  Wrench,
} from "lucide-react";

import "./ContactServices.css";

const services = [
  {
    number: "01",
    title: "WEBSITE",
    heading: "Design & Development",
    description:
      "Build a professional, responsive and SEO-ready website around your business, audience and goals.",
    tags: ["DESIGN", "DEVELOPMENT", "E-COMMERCE"],
    icon: Code2,
    href: "/services/website-design-development",
  },
  {
    number: "02",
    title: "MAINTENANCE",
    heading: "Keep Your Website Moving",
    description:
      "Manage, update and improve your existing website with new pages, features, redesigns and technical support.",
    tags: ["UPDATES", "FEATURES", "SUPPORT"],
    icon: Wrench,
    href: "/services/website-maintenance",
  },
  {
    number: "03",
    title: "SEO",
    heading: "Improve Search Visibility",
    description:
      "Strengthen your website's SEO foundation with on-page optimization, technical SEO and search-friendly structure.",
    tags: ["ON-PAGE", "TECHNICAL", "STRUCTURE"],
    icon: Search,
    href: "/services/seo",
  },
  {
    number: "04",
    title: "SOCIAL",
    heading: "Build Your Social Presence",
    description:
      "Plan, create and manage consistent social media content that keeps your brand active and connected.",
    tags: ["STRATEGY", "CONTENT", "MANAGEMENT"],
    icon: Share2,
    href: "/services/social-media-management",
  },
];

export default function ContactServices() {
  const [activeService, setActiveService] = useState(0);

  const active = services[activeService];
  const ActiveIcon = active.icon;

  return (
    <section className="contact-services-section">
      <div className="container">
        {/* Header */}
        <div className="contact-services-header">
          <div>
            <div className="contact-services-label">

              WHAT CAN WE HELP WITH?
            </div>

            <h2>
              Choose where
              <br />
              you want to grow.
            </h2>
          </div>

          <p>
            From building your website to improving its visibility and
            maintaining what you've already built, we can support different
            stages of your digital journey.
          </p>
        </div>

        {/* Main */}
        <div className="contact-services-layout">
          {/* Service Navigation */}
          <div className="contact-services-list">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isActive = activeService === index;

              return (
                <button
                  key={service.number}
                  type="button"
                  className={`contact-service-item ${isActive ? "active" : ""
                    }`}
                  onClick={() => setActiveService(index)}
                >
                  <span className="contact-service-number">
                    {service.number}
                  </span>

                  <span className="contact-service-icon">
                    <Icon size={18} />
                  </span>

                  <span className="contact-service-item-content">
                    <strong>{service.title}</strong>
                    <small>{service.heading}</small>
                  </span>

                  <ArrowRight
                    size={17}
                    className="contact-service-item-arrow"
                  />
                </button>
              );
            })}
          </div>

          {/* Active Service */}
          <div className="contact-service-detail">
            <div className="contact-service-detail-top">
              <div className="contact-service-detail-icon">
                <ActiveIcon size={25} />
              </div>

              <span>
                SERVICE / {active.number}
              </span>
            </div>

            <div className="contact-service-detail-content">
              <span className="contact-service-detail-label">
                {active.title}
              </span>

              <h3>{active.heading}</h3>

              <p>{active.description}</p>

              <div className="contact-service-tags">
                {active.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <Link
                href={active.href}
                className="contact-service-link"
              >
                Explore This Service
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Decorative */}
            <div className="contact-service-detail-index">
              {active.number}
            </div>

            <div className="contact-service-detail-cross">
              +
            </div>
          </div>
        </div>

        {/* Bottom Statement */}
        <div className="contact-services-bottom">
          <span>NOT SURE WHAT YOU NEED?</span>

          <p>
            That's completely fine. Tell us about your business and what
            you're trying to achieve. We'll help you identify the right
            starting point.
          </p>

          <Link href="#project-enquiry">
            Tell Us About Your Project
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}