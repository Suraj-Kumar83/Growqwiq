"use client";

import Link from "next/link";
import Image from "next/image";

import "./Hero.css";

import StartProjectButton from "@/components/contact/StartProjectButton";

import {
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
    <section
      className="hero-section"
      aria-labelledby="hero-title"
    >
      <div
        className="hero-grid-background"
        aria-hidden="true"
      />

      <div
        className="hero-glow hero-glow-one"
        aria-hidden="true"
      />

      <div
        className="hero-glow hero-glow-two"
        aria-hidden="true"
      />

      <div className="container hero-container">

        {/* Top Label */}
        <div className="hero-top">
          <div className="hero-eyebrow">
            <span
              className="hero-eyebrow-dot"
              aria-hidden="true"
            />

            WEB DEVELOPMENT · DIGITAL GROWTH
          </div>
        </div>

        {/* Main Hero */}
        <div className="hero-main">

          {/* Left Content */}
          <div className="hero-content">

            <h1
              id="hero-title"
              className="hero-title"
            >
              Build a digital
              <br />
              presence that
              <br />
              <span className="hero-title-outline">
                moves.
              </span>
            </h1>

            <p className="hero-description">
              We design, develop and maintain professional websites
              while helping businesses reach their audience through
              SEO and social media management.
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
                Get Free Website & Social Audit 
              </Link>
            </div>

            {/* Hero Stats */}
            <div
              className="hero-trust"
              aria-label="Growqwiq experience statistics"
            >
              <div className="hero-trust-item">
                <strong>23+</strong>

                <div>
                  <span>PROJECTS</span>
                  <small>Delivered</small>
                </div>
              </div>

              <div
                className="hero-trust-divider"
                aria-hidden="true"
              />

              <div className="hero-trust-item">
                <strong>2+</strong>

                <div>
                  <span>YEARS</span>
                  <small>Experience</small>
                </div>
              </div>

              <div
                className="hero-trust-divider"
                aria-hidden="true"
              />

              <div className="hero-trust-item">
                <strong>5+</strong>

                <div>
                  <span>INDUSTRIES</span>
                  <small>Served</small>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div
            className="hero-visual"
            aria-hidden="true"
          >
            <div className="hero-visual-frame">

              {/* Corner Labels */}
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

              <div className="hero-orbit-label hero-orbit-label-bottom">
                GROWTH
              </div>

              {/* Main Circle */}
              <div className="hero-core">
                <div className="hero-core-inner">
                  <Image
                    src="/circular-logo.png"
                    alt=""
                    width={115}
                    height={115}
                    priority
                    className="hero-core-logo"
                  />
                </div>
              </div>

              {/* Decorative Lines */}
              <div className="hero-line hero-line-one" />
              <div className="hero-line hero-line-two" />
              <div className="hero-line hero-line-three" />

              <div className="hero-cross hero-cross-one">
                +
              </div>

              <div className="hero-cross hero-cross-two">
                +
              </div>

            </div>
          </div>
        </div>

        {/* Capability Strip */}
        <div
          className="hero-capabilities"
          aria-label="Growqwiq capabilities"
        >
          {capabilities.map((item) => {
            const Icon = item.icon;

            return (
              <div
                className="hero-capability"
                key={item.number}
              >
                <div className="hero-capability-number">
                  {item.number}
                </div>

                <div
                  className="hero-capability-icon"
                  aria-hidden="true"
                >
                  <Icon size={16} />
                </div>

                <div className="hero-capability-content">
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </div>

                <ArrowRight
                  className="hero-capability-arrow"
                  size={15}
                  aria-hidden="true"
                />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}