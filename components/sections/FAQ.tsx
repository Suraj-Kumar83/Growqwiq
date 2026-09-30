"use client";

import { useState } from "react";
import { Plus, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import "./FAQ.css";

const faqs = [
  {
    number: "01",
    question: "What services does Growqwiq provide?",
    answer:
      "Growqwiq provides website design, website development, website maintenance, SEO and social media management. We can work on individual services or combine them based on your business requirements.",
  },
  {
    number: "02",
    question: "Do you build websites from scratch?",
    answer:
      "Yes. We can design and develop websites from the ground up based on your brand, business goals, content and functionality requirements.",
  },
  {
    number: "03",
    question: "Do you provide website maintenance after launch?",
    answer:
      "Yes. Website maintenance can include content updates, technical improvements, bug fixes, performance checks and other ongoing website requirements.",
  },
  {
    number: "04",
    question: "Do you provide SEO services?",
    answer:
      "Yes. We work on SEO-focused website foundations and SEO activities designed to improve a website's search visibility. The exact scope depends on the website and business requirements.",
  },
  {
    number: "05",
    question: "Do you manage social media accounts?",
    answer:
      "Yes. Our social media management service can cover content planning, post and reel planning, publishing support, profile optimization and maintaining a consistent social media presence.",
  },
  {
    number: "06",
    question: "Can you work on an existing website?",
    answer:
      "Yes. We can work with an existing website for redesigns, improvements, maintenance, new functionality, SEO-related improvements or other development requirements.",
  },
  {
    number: "07",
    question: "Which technologies and platforms do you work with?",
    answer:
      "Our development stack includes Next.js, React.js, JavaScript, TypeScript, Tailwind CSS, Node.js, Express.js, PostgreSQL, MongoDB, Supabase and AWS. We also work with Shopify, WordPress and custom-coded websites.",
  },
  {
    number: "08",
    question: "How do I start a project with Growqwiq?",
    answer:
      "Start by sharing your business, project requirements and goals with us. We will understand what you need, discuss the scope and define the appropriate next steps for the project.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) =>
      current === index ? null : index
    );
  };

  return (
    <section
      className="faq-section"
      aria-labelledby="faq-title"
    >
      <div className="faq-container">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="faq-header">

          <div className="faq-title-area">

            <div className="faq-label">
              <span aria-hidden="true" />
              FAQ
            </div>

            <h2 id="faq-title">
              Questions,
              <br />
              answered.
            </h2>

          </div>

          <div className="faq-intro">
            <p>
              A few things you may want to know before
              starting a project with Growqwiq.
            </p>
          </div>

        </div>


        {/* =================================================
            FAQ CONTENT
        ================================================= */}

        <div className="faq-layout">

          {/* =================================================
              LEFT SIDE
          ================================================= */}

          <aside
            className="faq-side"
            aria-label="Contact Growqwiq"
          >

            <div
              className="faq-side-number"
              aria-hidden="true"
            >
              08
            </div>

            <span className="faq-side-label">
              QUESTIONS / ANSWERS
            </span>

            <p>
              Still have something you want to discuss?
              Let&apos;s talk about your project.
            </p>

            <Link
              href="/contact"
              className="faq-side-link"
            >
              <span>Ask Us Directly</span>

              <ArrowUpRight
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>

          </aside>


          {/* =================================================
              RIGHT SIDE
          ================================================= */}

          <div
            className="faq-list"
            role="list"
          >

            {faqs.map((faq, index) => {
              const isActive = activeIndex === index;
              const answerId = `faq-answer-${index + 1}`;

              return (
                <article
                  className={`faq-item ${
                    isActive ? "is-active" : ""
                  }`}
                  key={faq.number}
                  role="listitem"
                >

                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isActive}
                    aria-controls={answerId}
                  >

                    <span
                      className="faq-number"
                      aria-hidden="true"
                    >
                      {faq.number}
                    </span>

                    <span className="faq-question-text">
                      {faq.question}
                    </span>

                    <span
                      className="faq-icon"
                      aria-hidden="true"
                    >
                      <Plus
                        size={21}
                        strokeWidth={1.7}
                      />
                    </span>

                  </button>


                  <div
                    id={answerId}
                    className="faq-answer-wrapper"
                    aria-hidden={!isActive}
                  >
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  </div>

                </article>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}