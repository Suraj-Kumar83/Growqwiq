"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "./WorkHero.css";
import StartProjectButton from "../contact/StartProjectButton";

const workStats = [
  {
    number: 23,
    suffix: "+",
    label: "PROJECTS DELIVERED",
  },
  {
    number: 5,
    suffix: "+",
    label: "INDUSTRIES",
  },
  {
    number: 3,
    suffix: "",
    label: "CORE SERVICES",
  },
];

export default function WorkHero() {
  const [counts, setCounts] = useState([0, 0, 0]);

  useEffect(() => {
    const duration = 1800;
    const startTime = performance.now();

    let frame: number;

    const animate = (time: number) => {
      const progress = Math.min(
        (time - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts(
        workStats.map((stat) =>
          Math.floor(stat.number * eased)
        )
      );

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        setCounts(workStats.map((stat) => stat.number));
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="work-hero">
      {/* Background */}
      <div className="work-hero-grid" />
      <div className="work-hero-glow work-hero-glow-one" />
      <div className="work-hero-glow work-hero-glow-two" />

      <div className="container work-hero-container">

        {/* Main hero */}
        <div className="work-hero-content">

          <div className="work-hero-overline">
            SELECTED WORK
          </div>

          <h1 className="work-hero-title">
            Work that moves
            <br />
            businesses <span>forward.</span>
          </h1>

          <p className="work-hero-description">
            A selection of websites, e-commerce experiences and
            digital growth projects built to create stronger brands,
            better experiences and meaningful digital presence.
          </p>

          <div className="work-hero-actions">
            <Link
              href="/audit"
              className="work-hero-primary"
            >
              Get Free Website Audit
              <span>↗</span>
            </Link>

            <StartProjectButton
              className="work-hero-secondary"
            >
              Start a Project
             
            </StartProjectButton>
          </div>
        </div>

        {/* Large editorial word */}
        <div className="work-hero-word" aria-hidden="true">
          <span>WORK</span>
          <span>WORK</span>
        </div>

        {/* Visual divider */}
        <div className="work-hero-divider">
          <span />
          <div className="work-hero-divider-label">
            BUILD · REACH · GROW
          </div>
          <span />
        </div>

        {/* Stats */}
        <div className="work-hero-stats">
          {workStats.map((stat, index) => (
            <div
              className="work-hero-stat"
              key={stat.label}
            >
              <div className="work-hero-stat-index">
                0{index + 1}
              </div>

              <div className="work-hero-stat-main">
                <div className="work-hero-stat-number">
                  <strong>
                    {String(counts[index]).padStart(2, "0")}
                  </strong>

                  {stat.suffix && (
                    <span>{stat.suffix}</span>
                  )}
                </div>

                <span className="work-hero-stat-label">
                  {stat.label}
                </span>
              </div>

              {index !== workStats.length - 1 && (
                <div className="work-hero-stat-divider" />
              )}
            </div>
          ))}
        </div>

        {/* Bottom information */}
        <div className="work-hero-bottom">
          <span>WEBSITE</span>
          <span>ECOMMERCE</span>
          <span>SEO</span>
          <span>SOCIAL MEDIA</span>
          <span>DEVELOPMENT</span>
        </div>
      </div>
    </section>
  );
}