
import Image from "next/image";
import {
    Plus,
    RefreshCw,
    LayoutTemplate,
    TrendingUp,
    ArrowRight,
} from "lucide-react";

import "./WebsiteMaintenanceImprovements.css";

const improvements = [
    {
        number: "01",
        icon: Plus,
        title: "Add",
        description:
            "Add new pages, products, sections, functionality or content when your business needs something new.",
    },
    {
        number: "02",
        icon: RefreshCw,
        title: "Update",
        description:
            "Keep products, pricing, images, services, business information and website content up to date.",
    },
    {
        number: "03",
        icon: LayoutTemplate,
        title: "Redesign",
        description:
            "Improve individual pages, layouts and user experience without rebuilding the entire website.",
    },
    {
        number: "04",
        icon: TrendingUp,
        title: "Improve",
        description:
            "Work on responsiveness, performance, SEO foundations, usability and technical improvements.",
    },
];

export default function WebsiteMaintenanceImprovements() {
    return (
        <section className="website-maintenance-improvements">

            <div className="container">

                {/* =================================================
            HEADER
        ================================================= */}

                <div className="website-maintenance-improvements-header">

                    <div>

                        <div className="section-eyebrow">
                            <span />
                            UPDATES & IMPROVEMENTS
                        </div>

                        <h2>
                            Your Website Changes.
                            <br />
                            <span>We Handle the Work.</span>
                        </h2>

                    </div>

                    <p>
                        You don't always need a new website. Sometimes you
                        simply need the existing one to do more.
                    </p>

                </div>


                {/* =================================================
            MAIN CONTENT
        ================================================= */}

                <div className="website-maintenance-improvements-layout">

                    {/* =================================================
              LEFT — IMPROVEMENTS
          ================================================= */}

                    <div className="website-maintenance-improvements-list">

                        {improvements.map((item) => {

                            const Icon = item.icon;

                            return (
                                <div
                                    className="website-maintenance-improvement-item"
                                    key={item.number}
                                >

                                    <div className="website-maintenance-improvement-number">
                                        {item.number}
                                    </div>

                                    <div className="website-maintenance-improvement-icon">
                                        <Icon size={20} strokeWidth={1.8} />
                                    </div>

                                    <div className="website-maintenance-improvement-content">

                                        <h3>
                                            {item.title}
                                        </h3>

                                        <p>
                                            {item.description}
                                        </p>

                                    </div>

                                    <ArrowRight
                                        className="website-maintenance-improvement-arrow"
                                        size={19}
                                    />

                                </div>
                            );

                        })}

                    </div>


                    {/* =================================================
              RIGHT — VISUAL
          ================================================= */}

                    <div className="website-maintenance-improvements-visual">

                        <div className="website-maintenance-visual-label">
                            <span>WEBSITE EVOLUTION</span>
                            <strong>Existing → Improved</strong>
                        </div>


                        <div className="website-maintenance-browser">

                            {/* Browser top */}

                            <div className="website-maintenance-browser-top">

                                <div className="website-maintenance-browser-dots">
                                    <span />
                                    <span />
                                    <span />
                                </div>

                                <div className="website-maintenance-browser-url">
                                    yourwebsite.com
                                </div>

                            </div>


                            {/* Browser content */}

                            <div className="website-maintenance-browser-content">

                                <div className="website-maintenance-browser-nav">
                                    <span />
                                    <span />
                                    <span />
                                </div>

                                <div className="website-maintenance-browser-hero">

                                    <div className="website-maintenance-browser-heading">
                                        <span />
                                        <span />
                                        <span />
                                    </div>

                                    <div className="website-maintenance-browser-image">
                                        <Image
                                            src="/maintenance-improve.png"
                                            alt="Website maintenance and improvement"
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                    </div>
                                </div>

                                <div className="website-maintenance-browser-cards">
                                    <span />
                                    <span />
                                    <span />
                                </div>

                            </div>

                        </div>


                        {/* Improvement overlay */}

                        <div className="website-maintenance-improvement-overlay">

                            <div className="website-maintenance-improvement-overlay-icon">
                                <TrendingUp size={19} />
                            </div>

                            <div>
                                <span>IMPROVED</span>
                                <strong>Design · UX · SEO · Performance</strong>
                            </div>

                        </div>


                        {/* Bottom message */}

                        <div className="website-maintenance-visual-footer">

                            <span />

                            <p>
                                Keep what works.
                                <strong> Improve what doesn't.</strong>
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}