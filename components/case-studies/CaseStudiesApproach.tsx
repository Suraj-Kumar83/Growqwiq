"use client";

import {
  Search,
  Lightbulb,
  PenTool,
  Code2,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

import "./CaseStudiesApproach.css";

const steps = [
  {
    number: "01",
    title: "DISCOVER",
    description:
      "We understand the business, audience, goals and the problem that needs to be solved.",
    icon: Search,
    accent: "green",
  },
  {
    number: "02",
    title: "UNDERSTAND",
    description:
      "We identify what needs to change, what already works and where the biggest opportunities are.",
    icon: Lightbulb,
    accent: "bronze",
  },
  {
    number: "03",
    title: "DESIGN",
    description:
      "We create the structure, visual direction and experience around the actual business requirement.",
    icon: PenTool,
    accent: "green",
  },
  {
    number: "04",
    title: "BUILD",
    description:
      "We develop, integrate, test and refine the solution before it goes live.",
    icon: Code2,
    accent: "bronze",
  },
  {
    number: "05",
    title: "IMPROVE",
    description:
      "We maintain, optimize and improve the digital experience as the business continues to evolve.",
    icon: TrendingUp,
    accent: "green",
  },
];

export default function CaseStudiesApproach() {
  return (
    <section className="case-studies-approach">

      <div className="container case-studies-approach-container">

        {/* =========================================
            HEADER
        ========================================= */}

        <div className="case-studies-approach-header">

          <div className="case-studies-approach-heading">

            <div className="case-studies-approach-label">
              <span />
              OUR APPROACH
            </div>

            <h2>
              How we turn a business
              <br />
              <span>problem into digital work.</span>
            </h2>

          </div>

          <div className="case-studies-approach-intro">

            <span>
              03 / 05
            </span>

            <p>
              We don't jump straight into building. We first understand
              what needs to happen, then move from strategy to execution.
            </p>

          </div>

        </div>


        {/* =========================================
            PROCESS LINE
        ========================================= */}

        <div className="case-studies-process">

          <div className="case-studies-process-line" />

          {steps.map((step, index) => {

            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className={`case-studies-process-step process-${step.accent}`}
              >

                <div className="case-studies-process-top">

                  <span className="case-studies-process-number">
                    {step.number}
                  </span>

                  <div className="case-studies-process-icon">
                    <Icon size={18} />
                  </div>

                </div>

                <strong>
                  {step.title}
                </strong>

                {index < steps.length - 1 && (
                  <ArrowRight
                    className="case-studies-process-arrow"
                    size={17}
                  />
                )}

              </div>
            );

          })}

        </div>


        {/* =========================================
            DETAILS
        ========================================= */}

        <div className="case-studies-approach-details">

          {steps.map((step) => {

            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="case-studies-approach-detail"
              >

                <div className="case-studies-detail-top">

                  <span>
                    {step.number}
                  </span>

                  <div>
                    <Icon size={17} />
                  </div>

                </div>

                <h3>
                  {step.title}
                </h3>

                <p>
                  {step.description}
                </p>

              </article>
            );

          })}

        </div>


        {/* =========================================
            BOTTOM STATEMENT
        ========================================= */}

        <div className="case-studies-approach-footer">

          <div className="case-studies-approach-footer-line" />

          <div>

            <span>
              THE PRINCIPLE
            </span>

            <p>
              The technology changes from project to project.
              <strong>
                {" "}
                The way we think about the problem stays consistent.
              </strong>
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}