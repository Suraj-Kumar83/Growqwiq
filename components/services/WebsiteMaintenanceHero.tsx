import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Settings2,
  SearchCheck,
} from "lucide-react";

import "./WebsiteMaintenanceHero.css";

const maintenanceItems = [
  {
    icon: Settings2,
    title: "Website Updates",
    description: "Pages, products & new features",
  },
  {
    icon: SearchCheck,
    title: "SEO Improvements",
    description: "Meta, schema & on-page updates",
  },
  {
    icon: CheckCircle2,
    title: "Ongoing Support",
    description: "Technical changes & improvements",
  },
];

export default function WebsiteMaintenanceHero() {
  return (
    <section className="website-maintenance-hero">

      {/* =================================================
          BACKGROUND
      ================================================= */}

      <div
        className="website-maintenance-hero-grid"
        aria-hidden="true"
      />

      <div className="container">

        <div className="website-maintenance-hero-layout">

          {/* =================================================
              LEFT — CONTENT
          ================================================= */}

          <div className="website-maintenance-hero-content">

            <div className="website-maintenance-hero-eyebrow">
              <span />
              WEBSITE MAINTENANCE & SUPPORT
            </div>


            <h1>
              Your website is live.
              <br />
              <span>Now keep it improving.</span>
            </h1>


            <p className="website-maintenance-hero-description">
              We help businesses manage, update and improve their
              existing websites — from new pages and product updates
              to new functionality, redesigns, technical improvements
              and SEO recommendations.
            </p>


            {/* =================================================
                ACTIONS
            ================================================= */}

            <div className="website-maintenance-hero-actions">

              <Link
                href="/audit"
                className="btn btn-primary"
              >
                <span>Get Free Website Audit</span>
                <ArrowUpRight />
              </Link>


              <Link
                href="/contact?type=maintenance"
                className="website-maintenance-hero-secondary"
              >
                Request Maintenance Proposal
                <ArrowUpRight />
              </Link>

            </div>


            {/* =================================================
                PLATFORM LINE
            ================================================= */}

            <div className="website-maintenance-platforms">

              <span>WE WORK WITH</span>

              <div className="website-maintenance-platform-list">
                <strong>Custom Code</strong>
                <i />
                <strong>Shopify</strong>
                <i />
                <strong>WordPress</strong>
              </div>

            </div>


            {/* =================================================
                VALUE STATEMENT
            ================================================= */}

            <div className="website-maintenance-hero-note">

              <span className="website-maintenance-hero-note-line" />

              <p>
                Already have a website? We can review what you have,
                recommend what can be improved and handle the changes
                as your business evolves.
              </p>

            </div>

          </div>


          {/* =================================================
              RIGHT — VISUAL
          ================================================= */}

          <div className="website-maintenance-hero-visual">

            <div className="website-maintenance-visual-frame">

              {/* Main website image */}

              <div className="website-maintenance-main-image">

                <Image
                  src="/maintenance.png"
                  alt="Website maintenance and improvement project"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="website-maintenance-image"
                />

                <div className="website-maintenance-image-overlay" />

              </div>


              {/* Update layer */}

              <div className="website-maintenance-update-card">

                <div className="website-maintenance-update-icon">
                  <Settings2 size={20} />
                </div>

                <div>
                  <span>ONGOING IMPROVEMENT</span>
                  <strong>Update · Improve · Maintain</strong>
                </div>

              </div>


              {/* Floating stat */}

              <div className="website-maintenance-stat-card">

                <strong>10+</strong>

                <span>
                  COMPANIES
                  <br />
                  SUPPORTED
                </span>

              </div>


              {/* Platform label */}

              <div className="website-maintenance-platform-card">

                <span>PLATFORM</span>

                <strong>
                  SHOPIFY
                  <br />
                  WORDPRESS
                  <br />
                  CUSTOM
                </strong>

              </div>

            </div>


            {/* =================================================
                CAPABILITY STRIP
            ================================================= */}

            <div className="website-maintenance-hero-capabilities">

              {maintenanceItems.map((item) => {

                const Icon = item.icon;

                return (
                  <div
                    className="website-maintenance-capability"
                    key={item.title}
                  >

                    <div className="website-maintenance-capability-icon">
                      <Icon size={18} />
                    </div>

                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.description}</span>
                    </div>

                  </div>
                );

              })}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}