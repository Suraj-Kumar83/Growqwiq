"use client";

import {
  Search,
  Lightbulb,
  PenTool,
  Code2,
  TrendingUp,
} from "lucide-react";

import "./CaseStudiesApproach.css";

const steps = [
  {
    number: "01",
    title: "DISCOVER",
    subtitle: "Understand the business, audience, goals and the problem.",
    icon: Search,
    accent: "green",
  },
  {
    number: "02",
    title: "UNDERSTAND",
    subtitle: "Identify what needs to change and where the opportunity is.",
    icon: Lightbulb,
    accent: "bronze",
  },
  {
    number: "03",
    title: "DESIGN",
    subtitle: "Create the structure, visual direction and experience.",
    icon: PenTool,
    accent: "green",
  },
  {
    number: "04",
    title: "BUILD",
    subtitle: "Develop, integrate, test and refine the solution.",
    icon: Code2,
    accent: "bronze",
  },
  {
    number: "05",
    title: "IMPROVE",
    subtitle: "Maintain, optimize and evolve the digital experience.",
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

            <span>03 / 05</span>

            <p>
              We don't jump straight into building. We first understand
              what needs to happen, then move from strategy to execution.
            </p>

          </div>

        </div>


        {/* =========================================
            VISUAL PROCESS
        ========================================= */}

        <div className="case-studies-process">

          <div
            className="case-studies-process-line"
            aria-hidden="true"
          />

          {steps.map((step, index) => {

            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className={`case-studies-process-step process-${step.accent}`}
              >

                {/* Number + Icon */}

                <div className="case-studies-process-top">

                  <span className="case-studies-process-number">
                    {step.number}
                  </span>

                  <div className="case-studies-process-icon">
                    <Icon size={25} strokeWidth={1.6} />
                  </div>

                </div>


                {/* Heading */}

                <h3>
                  {step.title}
                </h3>


                {/* Subheading */}

                <p>
                  {step.subtitle}
                </p>


                {/* Connector */}

                {index < steps.length - 1 && (
                  <span
                    className="case-studies-process-connector"
                    aria-hidden="true"
                  />
                )}

              </div>
            );

          })}

        </div>

      </div>
    </section>
  );
}