"use client";

import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";

import StartProjectButton from "@/components/contact/StartProjectButton";

import "./HowWeWork.css";

const processSteps = [
  {
    number: "01",
    title: "DISCOVER",
    shortTitle: "Understand",
    description:
      "We start by understanding your business, audience, goals and requirements so the project has a clear direction from the beginning.",
    focus: "Business · Goals · Audience",
  },
  {
    number: "02",
    title: "PLAN",
    shortTitle: "Define",
    description:
      "We define the project structure, content requirements, functionality, technology and priorities before moving into execution.",
    focus: "Structure · Strategy · Technology",
  },
  {
    number: "03",
    title: "DESIGN",
    shortTitle: "Create",
    description:
      "We create a clear, responsive and purposeful digital experience that reflects your brand and makes the user journey easy to understand.",
    focus: "UI · UX · Visual Direction",
  },
  {
    number: "04",
    title: "DEVELOP",
    shortTitle: "Build",
    description:
      "We turn the approved direction into a functional digital experience using the right technologies, platforms and development approach.",
    focus: "Code · Integration · Performance",
  },
  {
    number: "05",
    title: "LAUNCH",
    shortTitle: "Deliver",
    description:
      "Before launch, we test the experience across devices, review functionality and make the necessary refinements for a smooth release.",
    focus: "Testing · Optimization · Launch",
  },
  {
    number: "06",
    title: "SUPPORT",
    shortTitle: "Grow",
    description:
      "Our relationship can continue after launch through website maintenance, SEO and social media management to help keep your digital presence active.",
    focus: "Maintenance · SEO · Social",
  },
];

export default function HowWeWork() {
  const [activeStep, setActiveStep] = useState(0);

  const active = processSteps[activeStep];

  return (
    <section
      className="how-we-work"
      aria-labelledby="how-we-work-title"
    >
      {/* =====================================================
          TOP HEADER
      ===================================================== */}

      <div className="hww-container">
        <div className="hww-top">

          <div className="hww-heading">
            <div className="hww-label">
              <span aria-hidden="true" />
              HOW WE WORK
            </div>

            <h2 id="how-we-work-title">
              From idea to
              <br />
              <em>execution.</em>
            </h2>
          </div>

          <div className="hww-intro">
            <p>
              Every project starts with understanding the business,
              defining the right direction and creating a clear path
              from strategy to execution.
            </p>

            <div className="hww-intro-line" aria-hidden="true">
              <span>OUR PROCESS</span>
              <span>01 — 06</span>
            </div>
          </div>

        </div>
      </div>

      {/* =====================================================
          PROCESS AREA
      ===================================================== */}

      <div className="hww-process">
        <div className="hww-process-container">

          {/* LEFT VISUAL */}

          <div
            className="hww-visual"
            aria-live="polite"
            aria-label={`Current process step: ${active.title}`}
          >
            <div
              className="hww-visual-grid"
              aria-hidden="true"
            />

            <div className="hww-visual-content">

              <span className="hww-visual-label">
                GROWQWIQ / PROCESS
              </span>

              <div
                className="hww-big-number"
                aria-hidden="true"
              >
                {active.number}
              </div>

              <div className="hww-active-info">
                <span className="hww-active-step">
                  STEP {active.number}
                </span>

                <h3>{active.title}</h3>

                <p>{active.description}</p>
              </div>

            </div>
          </div>

          {/* RIGHT STEPS */}

          <div
            className="hww-steps"
            role="list"
            aria-label="Growqwiq project process"
          >
            {processSteps.map((step, index) => {
              const isActive = activeStep === index;

              return (
                <button
                  type="button"
                  key={step.number}
                  className={`hww-step ${
                    isActive ? "is-active" : ""
                  }`}
                  onMouseEnter={() => setActiveStep(index)}
                  onFocus={() => setActiveStep(index)}
                  onClick={() => setActiveStep(index)}
                  aria-pressed={isActive}
                  role="listitem"
                >
                  <span
                    className="hww-step-number"
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>

                  <span className="hww-step-main">
                    <span className="hww-step-title">
                      {step.title}
                    </span>

                    <span className="hww-step-focus">
                      {step.focus}
                    </span>
                  </span>

                  <span
                    className="hww-step-icon"
                    aria-hidden="true"
                  >
                    {isActive ? (
                      <ArrowUpRight
                        size={20}
                        strokeWidth={1.7}
                      />
                    ) : (
                      <Plus
                        size={20}
                        strokeWidth={1.7}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

        </div>
      </div>

      {/* =====================================================
          BOTTOM FRAMEWORK
      ===================================================== */}

      <div className="hww-container">
        <div className="hww-bottom">

          <div
            className="hww-framework"
            aria-label="Growqwiq framework: Build, Reach, Grow"
          >
            <span className="build">BUILD</span>

            <span
              className="framework-arrow"
              aria-hidden="true"
            >
              →
            </span>

            <span className="reach">REACH</span>

            <span
              className="framework-arrow"
              aria-hidden="true"
            >
              →
            </span>

            <span className="grow">GROW</span>
          </div>

          <p>
            One clear process. Different digital solutions.
          </p>

          <StartProjectButton className="hww-cta">
            <span>Start a Project</span>
          </StartProjectButton>

        </div>
      </div>
    </section>
  );
}