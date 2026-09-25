"use client";

import Link from "next/link";
import Image from "next/image";
import "./Hero.css";
import StartProjectButton from "@/components/contact/StartProjectButton";
import {
  ArrowDownRight,
  ArrowRight,
  Code2,
  Search,
  Share2,
} from "lucide-react";

const capabilities = [
  {
    number: "01",
    title: "BUILD",
    description: "Websites",
    icon: Code2,
  },
  {
    number: "02",
    title: "REACH",
    description: "SEO + Social",
    icon: Search,
  },
  {
    number: "03",
    title: "GROW",
    description: "Digital Presence",
    icon: Share2,
  },
];

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-grid-background" />

      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="container hero-container">
        {/* Top Label */}
        <div className="hero-top">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            WEBSITE SOLUTIONS · DIGITAL MARKETING
          </div>
        </div>

        {/* Main Hero */}
        <div className="hero-main">
          {/* Left Content */}
          <div className="hero-content">
            <h1 className="hero-title">
              Build a digital
              <br />
              presence that
              <br />
              <span className="hero-title-outline">moves.</span>
            </h1>

            <p className="hero-description">
              We design, develop and maintain professional websites while
              helping businesses reach their audience through SEO and social
              media management.
            </p>

            <div className="hero-actions">
              <StartProjectButton
                className="btn btn-primary hero-primary-btn"
              >
                Start a Project
              </StartProjectButton>

              <Link
                href="/audit"
                className="btn btn-secondary hero-secondary-btn"
              >
                Get Free Website Audit
              </Link>
            </div>

            {/* Hero Stats */}
            <div className="hero-trust">

              <div className="hero-trust-item">
                <strong>20+</strong>
                <div>
                  <span>PROJECTS</span>
                  <small>Delivered</small>
                </div>
              </div>

              <div className="hero-trust-divider" />

              <div className="hero-trust-item">
                <strong>2+</strong>
                <div>
                  <span>YEARS</span>
                  <small>Experience</small>
                </div>
              </div>

              <div className="hero-trust-divider" />

              <div className="hero-trust-item">
                <strong>5+</strong>
                <div>
                  <span>Industries</span>
                  <small>Served</small>
                </div>
              </div>

            </div>
          </div>
          {/* Right Visual */}
          <div className="hero-visual">
            <div className="hero-visual-frame">

              {/* Corner labels */}
              <div className="hero-corner hero-corner-top">
                <span>GQ / 001</span>
                <span>2026</span>
              </div>



              {/* Status */}
              <div className="hero-system-status">
                <span className="hero-status-dot" />
                SYSTEM ACTIVE
              </div>

              {/* Orbit System */}
              <div className="hero-orbit hero-orbit-large" />
              <div className="hero-orbit hero-orbit-small" />

              {/* Orbit Labels */}
              <div className="hero-orbit-label hero-orbit-label-top">
                DIGITAL PRESENCE
              </div>

              <div className="hero-orbit-label hero-orbit-label-right">
                STRATEGY
              </div>

              <div className="hero-orbit-label hero-orbit-label-bottom">
                GROWTH
              </div>

              {/* Main Circle */}
              <div className="hero-core">
                <div className="hero-core-inner">

                  <Image
                    src="/circular-logo.png"
                    alt="Growqwiq"
                    width={115}
                    height={115}
                    priority
                    className="hero-core-logo"
                  />


                </div>
              </div>

              {/* Floating Cards */}

              {/* BUILD */}
              <div className="hero-floating-card hero-card-top">
                <div className="hero-card-icon">
                  <Code2 size={19} />
                </div>

                <div>
                  <span>01 / BUILD</span>
                  <strong>Web Experience</strong>
                </div>
              </div>

              {/* REACH */}
              <div className="hero-floating-card hero-card-bottom">
                <div className="hero-card-icon">
                  <Search size={19} />
                </div>

                <div>
                  <span>02 / REACH</span>
                  <strong>Search + Social</strong>
                </div>
              </div>

              {/* GROW */}
              <div className="hero-floating-card hero-card-grow">
                <div className="hero-card-icon">
                  <Share2 size={19} />
                </div>

                <div>
                  <span>03 / GROW</span>
                  <strong>Digital Growth</strong>
                </div>
              </div>



              {/* Decorative Lines */}
              <div className="hero-line hero-line-one" />
              <div className="hero-line hero-line-two" />
              <div className="hero-line hero-line-three" />

              <div className="hero-cross hero-cross-one">+</div>
              <div className="hero-cross hero-cross-two">+</div>

            </div>
          </div>
        </div>

        {/* Capability Strip */}
        <div className="hero-capabilities">
          {capabilities.map((item) => {
            const Icon = item.icon;

            return (
              <div className="hero-capability" key={item.number}>
                <div className="hero-capability-number">{item.number}</div>

                <div className="hero-capability-icon">
                  <Icon size={16} />
                </div>

                <div className="hero-capability-content">
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </div>

                <ArrowRight className="hero-capability-arrow" size={15} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}