"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  FileText,
  Target,
  TrendingUp,
} from "lucide-react";

import "./WorkSocialMedia.css";
import StartProjectButton from "../contact/StartProjectButton";

const platforms = [
  {
    name: "Instagram",
    logo: "/logo/Instagram.png",
    value: "1,569",
    label: "30-DAY VIEWS",
    sub: "Started with 19 followers",
  },
  {
    name: "Facebook",
    logo: "/logo/Facebook.png",
    value: "2.5K",
    label: "CURRENT VIEWS",
    sub: "Previous period: 11 views",
  },
  {
    name: "LinkedIn",
    logo: "/logo/LinkedIN.png",
    value: "730",
    label: "IMPRESSIONS",
    sub: "Previous period: 4 impressions",
  },
  {
    name: "YouTube",
    logo: "/logo/YT.png",
    value: "108.8K",
    label: "AUGUST VIEWS",
    sub: "July: 93.3K views",
  },
];

const services = [
  {
    number: "01",
    icon: Target,
    title: "Strategy",
    description:
      "Defined the content direction around the education audience, brand goals and platform requirements.",
  },
  {
    number: "02",
    icon: CalendarDays,
    title: "Content Planning",
    description:
      "Built a monthly content calendar covering topics, formats, campaigns and publishing requirements.",
  },
  {
    number: "03",
    icon: FileText,
    title: "Content Creation",
    description:
      "Developed educational, informational, promotional and engagement-focused content.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Performance",
    description:
      "Reviewed platform insights to understand visibility, audience response and future content opportunities.",
  },
];

export default function WorkSocialMedia() {
  return (
    <section className="work-social-media" id="social-media-work">
      <div className="work-social-media-bg-grid" />
      <div className="work-social-media-glow work-social-media-glow-one" />
      <div className="work-social-media-glow work-social-media-glow-two" />

      <div className="container work-social-media-container">
        {/* HEADER */}
        <div className="work-social-media-header">
          <div className="work-social-media-heading">
            <div className="work-social-media-label">
              <span />
              SOCIAL MEDIA MANAGEMENT
            </div>

            <h2>
              Building a stronger
              <br />
              <span>social presence.</span>
            </h2>

            <p>
              We built a structured social media system for Unique Series,
              combining strategy, content creation, planning and performance
              review across four major platforms.
            </p>
          </div>

          <div className="work-social-media-brand">
            <div className="work-social-media-brand-logo">
              <Image
                src="/clients/logo17.png"
                alt="Unique Series"
                width={64}
                height={64}
              />
            </div>

            <div>
              <span>CLIENT</span>
              <strong>Unique Series</strong>
              <small>Education · Digital Learning</small>
            </div>
          </div>
        </div>

        {/* PLATFORM STRIP */}
        <div className="work-social-platforms">
          {platforms.map((platform) => (
            <article
              className="work-social-platform"
              key={platform.name}
            >
              <div className="work-social-platform-top">
                <div className="work-social-platform-logo">
                  <Image
                    src={platform.logo}
                    alt={platform.name}
                    width={28}
                    height={28}
                  />
                </div>

                <span>{platform.name}</span>
              </div>

              <strong>{platform.value}</strong>

              <span className="work-social-platform-label">
                {platform.label}
              </span>

              <p>{platform.sub}</p>
            </article>
          ))}
        </div>

        {/* MAIN CONTENT */}
        <div className="work-social-main">
          {/* LEFT — STORY */}
          <div className="work-social-story">
            <div className="work-social-section-label">
              <span>01</span>
              THE WORK
            </div>

            <h3>
              From scattered activity
              <br />
              to a <span>planned system.</span>
            </h3>

            <p>
              The engagement started with an established YouTube audience,
              while Instagram, Facebook and LinkedIn had considerably smaller
              audiences and limited visibility.
            </p>

            <p>
              Instead of simply publishing individual posts, we organized the
              social presence around a repeatable content and publishing
              system.
            </p>

            <div className="work-social-starting">
              <div>
                <span>INSTAGRAM</span>
                <strong>19</strong>
                <small>Starting followers</small>
              </div>

              <div>
                <span>FACEBOOK</span>
                <strong>601</strong>
                <small>Starting followers</small>
              </div>

              <div>
                <span>LINKEDIN</span>
                <strong>116</strong>
                <small>Starting followers</small>
              </div>

              <div>
                <span>YOUTUBE</span>
                <strong>56.4K</strong>
                <small>Starting subscribers</small>
              </div>
            </div>
          </div>

          {/* RIGHT — WHAT WE DID */}
          <div className="work-social-services">
            <div className="work-social-section-label">
              <span>02</span>
              WHAT WE MANAGED
            </div>

            <div className="work-social-service-grid">
              {services.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    className="work-social-service"
                    key={item.number}
                  >
                    <div className="work-social-service-top">
                      <span>{item.number}</span>

                      <div className="work-social-service-icon">
                        <Icon size={19} strokeWidth={1.7} />
                      </div>
                    </div>

                    <h4>{item.title}</h4>

                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* CONTENT SYSTEM */}
        <div className="work-social-system">
          <div className="work-social-system-copy">
            <div className="work-social-section-label">
              <span>03</span>
              CONTENT SYSTEM
            </div>

            <h3>
              Content planned with
              <br />
              <span>a clear purpose.</span>
            </h3>

            <p>
              A monthly content calendar was introduced to organize what
              should be communicated, when it should be published and which
              format best suited the message.
            </p>

            <div className="work-social-content-types">
              <span>Educational</span>
              <span>Informational</span>
              <span>Promotional</span>
              <span>Engagement</span>
              <span>Brand Communication</span>
            </div>

            <Link
              href="https://docs.google.com/spreadsheets/d/1oUKoXzL0P_Emlbw9AK7Rs3vgz2ro8iVXubY0XeN7b34/edit?gid=1751514933#gid=1751514933"
              target="_blank"
              rel="noopener noreferrer"
              className="work-social-calendar-link"
            >
              <span>VIEW CONTENT CALENDAR</span>
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="work-social-calendar">
            <div className="work-social-calendar-window">
              <div className="work-social-calendar-bar">
                <div className="work-social-window-dots">
                  <span />
                  <span />
                  <span />
                </div>

                <span>MONTHLY CONTENT CALENDAR</span>
              </div>

              <div className="work-social-calendar-body">
                <div className="work-social-calendar-title">
                  <span>UNIQUE SERIES</span>
                  <strong>SOCIAL CONTENT PLAN</strong>
                </div>

                <div className="work-social-calendar-row work-social-calendar-head">
                  <span>DATE</span>
                  <span>CONTENT</span>
                  <span>FORMAT</span>
                </div>

                <div className="work-social-calendar-row">
                  <span>01</span>
                  <span>Educational</span>
                  <span>POST</span>
                </div>

                <div className="work-social-calendar-row">
                  <span>05</span>
                  <span>Student Content</span>
                  <span>REEL</span>
                </div>

                <div className="work-social-calendar-row">
                  <span>09</span>
                  <span>Academic Tips</span>
                  <span>CAROUSEL</span>
                </div>

                <div className="work-social-calendar-row">
                  <span>14</span>
                  <span>Educational</span>
                  <span>POST</span>
                </div>

                <div className="work-social-calendar-row">
                  <span>20</span>
                  <span>Campaign</span>
                  <span>REEL</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PERFORMANCE */}
        <div className="work-social-performance">
          <div className="work-social-performance-header">
            <div>
              <div className="work-social-section-label">
                <span>04</span>
                PERFORMANCE SNAPSHOT
              </div>

              <h3>
                Visibility increased
                <br />
                across the <span>social ecosystem.</span>
              </h3>
            </div>

            <p>
              The first reporting period showed measurable activity across
              Instagram, Facebook, LinkedIn and YouTube.
            </p>
          </div>

          <div className="work-social-performance-grid">
            <div className="work-social-highlight">
              <span>YOUTUBE</span>
              <strong>+16.6%</strong>
              <p>Views increased from 93.3K in July to 108.8K in August.</p>
            </div>

            <div className="work-social-highlight">
              <span>FACEBOOK</span>
              <strong>2.5K</strong>
              <p>
                Current reporting period views compared with 11 in the
                previous period.
              </p>
            </div>

            <div className="work-social-highlight">
              <span>LINKEDIN</span>
              <strong>730</strong>
              <p>
                Current impressions compared with 4 in the previous period.
              </p>
            </div>

            <div className="work-social-highlight">
              <span>INSTAGRAM</span>
              <strong>1,569</strong>
              <p>
                Views recorded over the last 30 days during the reporting
                period.
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="work-social-bottom">
          <div className="work-social-bottom-copy">
            <span>UNIQUE SERIES · AUGUST — SEPTEMBER 2026</span>

            <h3>
              Social media managed as a
              <br />
              <span>growth system.</span>
            </h3>

            <p>
              Strategy, content, consistency and performance review brought
              together into one structured social media workflow.
            </p>
          </div>

          <div className="work-social-bottom-actions">
            <Link
              href="/audit"
              className="work-social-primary"
            >
              Get Socail Media Free Audit
              <ArrowUpRight size={17} />
            </Link>

            <StartProjectButton
              className="work-social-secondary"
            >
              Start a Social Media Project
            </StartProjectButton>
          </div>
        </div>
      </div>
    </section>
  );
}