import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Play,
  Sparkles,
} from "lucide-react";
import "./SocialMediaHero.css";

export default function SocialMediaHero() {
  return (
    <section className="social-media-hero">

      {/* =================================================
          BACKGROUND
      ================================================= */}

      <div
        className="social-media-hero-grid"
        aria-hidden="true"
      />

      <div
        className="social-media-hero-orbit social-media-hero-orbit-one"
        aria-hidden="true"
      />

      <div
        className="social-media-hero-orbit social-media-hero-orbit-two"
        aria-hidden="true"
      />


      <div className="container">

        <div className="social-media-hero-layout">

          {/* =================================================
              LEFT CONTENT
          ================================================= */}

          <div className="social-media-hero-content">

            <div className="social-media-hero-eyebrow">
              <span />
              SOCIAL MEDIA MANAGEMENT
            </div>


            <h1>
              Build a Social
              <br />
              <span>Presence That Works.</span>
            </h1>


            <p className="social-media-hero-description">
              We plan, create and manage social media content
              that keeps your brand consistent, relevant and
              active — combining strategy, creative content,
              platform management and performance insights
              around your business goals.
            </p>


            {/* =================================================
                ACTIONS
            ================================================= */}

            <div className="social-media-hero-actions">

              <Link
                href="/contact?type=social-media"
                className="btn btn-primary"
              >
                <span>Start a Project</span>
                <ArrowUpRight />
              </Link>


             

            </div>


            {/* =================================================
                SERVICE FOCUS
            ================================================= */}

            <div className="social-media-hero-focus">

              <span>SOCIAL FOCUS</span>

              <div>

                <strong>STRATEGY</strong>

                <i />

                <strong>CONTENT</strong>

                <i />

                <strong>CREATIVE</strong>

    

                <strong>MANAGEMENT</strong>

                

                

              </div>

            </div>


            {/* =================================================
                SUPPORTING STATEMENT
            ================================================= */}

            <div className="social-media-hero-note">

              <span />

              <p>
                From monthly content planning to campaign
                execution, we help turn your social channels
                into a consistent part of your digital presence.
              </p>

            </div>

          </div>


          {/* =================================================
              RIGHT VISUAL
          ================================================= */}

          <div className="social-media-hero-visual">

            {/* Main composition */}

            <div className="social-media-content-board">

              {/* =================================================
                  MAIN CONTENT CARD
              ================================================= */}

              <div className="social-media-main-card">

                <div className="social-media-main-card-top">

                  <div className="social-media-profile">
<div className="social-media-profile-icon">
  <Sparkles size={17} />
</div>
                    <div>
                      <strong>Your Brand</strong>
                      <span>Social Content</span>
                    </div>

                  </div>

                  <span className="social-media-post-label">
                    FEATURED
                  </span>

                </div>


                <div className="social-media-main-image">

                  {/* Use your actual social media artwork here
                      when available */}

                  <div className="social-media-main-image-content">

                    <span>
                      BUILD
                    </span>

                    <strong>
                      Your Brand.
                    </strong>

                    <small>
                      One consistent voice.
                    </small>

                  </div>

                </div>


                <div className="social-media-main-footer">

                  <span>
                    CONTENT CREATION
                  </span>

                  <div>
                    <span />
                    <span />
                    <span />
                  </div>

                </div>

              </div>


              {/* =================================================
                  REEL CARD
              ================================================= */}

              <div className="social-media-reel-card">

                <div className="social-media-reel-image">

                  <div className="social-media-reel-play">
                    <Play size={15} fill="currentColor" />
                  </div>

                  <span>
                    REEL
                  </span>

                </div>

                <div className="social-media-reel-info">
                  <strong>Short-form content</strong>
                  <span>Built for attention</span>
                </div>

              </div>


              {/* =================================================
                  CALENDAR CARD
              ================================================= */}

              <div className="social-media-calendar-card">

                <div className="social-media-calendar-icon">
                  <CalendarDays size={18} />
                </div>

                <div>
                  <span>CONTENT PLANNING</span>
                  <strong>Monthly Calendar</strong>
                </div>

              </div>


              {/* =================================================
                  ANALYTICS CARD
              ================================================= */}

              <div className="social-media-analytics-card">

                <div className="social-media-analytics-header">

                  <div>
                    <span>CONTENT PERFORMANCE</span>
                    <strong>Analyze · Learn · Improve</strong>
                  </div>

                  <BarChart3 size={20} />

                </div>


                <div className="social-media-chart">

                  <span style={{ height: "35%" }} />
                  <span style={{ height: "48%" }} />
                  <span style={{ height: "42%" }} />
                  <span style={{ height: "67%" }} />
                  <span style={{ height: "58%" }} />
                  <span style={{ height: "78%" }} />
                  <span style={{ height: "88%" }} />

                </div>

              </div>


              {/* =================================================
                  CREATIVE TAG
              ================================================= */}

              <div className="social-media-creative-tag">

                <Sparkles size={16} />

                <span>
                  CREATIVE + STRATEGY
                </span>

              </div>

            </div>

          </div>

        </div>


      </div>

    </section>
  );
}