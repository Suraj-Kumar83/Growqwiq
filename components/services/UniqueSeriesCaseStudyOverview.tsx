import Image from "next/image";
import Link from "next/link";
import {
    ArrowUpRight,
    BarChart3,
    CalendarDays,
    Users,
} from "lucide-react";

import "./UniqueSeriesCaseStudyOverview.css";

export default function UniqueSeriesCaseStudyOverview() {
    return (
        <section className="unique-case-overview">
            <div className="container">

                {/* Section Header */}
                <div className="unique-case-overview-header">
                    <div>
                        <span className="unique-case-overview-eyebrow">
                            CASE STUDY
                        </span>

                        <h2>
                            Building a Stronger Social Presence.
                        </h2>
                    </div>

                    <p>
                        See how we helped Unique Series build a more structured
                        social media presence through consistent content,
                        platform management and performance-focused optimization.
                    </p>
                </div>

                {/* Case Study Card */}
                <div className="unique-case-overview-card">

                    {/* Left */}
                    <div className="unique-case-overview-content">

                        <div className="unique-case-client">
                            <div className="unique-case-client-logo">
                                <Image
                                    src="/clients/logo17.png"
                                    alt="Unique Series logo"
                                    width={58}
                                    height={58}
                                />
                            </div>

                            <div>
                                <span className="unique-case-client-label">
                                    CLIENT
                                </span>

                                <h3>Unique Series</h3>
                            </div>
                        </div>

                        <div className="unique-case-meta">
                            <div>
                                <span>INDUSTRY</span>
                                <strong>Education</strong>
                            </div>

                            <div>
                                <span>STARTED</span>
                                <strong>August 2026</strong>
                            </div>

                            <div>
                                <span>SERVICE</span>
                                <strong>Social Media Management</strong>
                            </div>
                        </div>

                        <p className="unique-case-description">
                            We started with the complete social media setup,
                            followed by content planning, creative production,
                            consistent publishing and platform-specific
                            optimization across Instagram, Facebook, LinkedIn
                            and YouTube.
                        </p>

                        <div className="unique-case-stats">

                            <div className="unique-case-stat">
                                <Users size={20} />

                                <div>
                                    <strong>4</strong>
                                    <span>Platforms Managed</span>
                                </div>
                            </div>

                            <div className="unique-case-stat">
                                <BarChart3 size={20} />

                                <div>
                                    <strong>108.8K</strong>
                                    <span>YouTube Views</span>
                                </div>
                            </div>

                            <div className="unique-case-stat">
                                <CalendarDays size={20} />

                                <div>
                                    <strong>1 Month+</strong>
                                    <span>Initial Reporting Period</span>
                                </div>
                            </div>

                        </div>

                        <Link
                            href="/case-studies/unique-series"
                            className="unique-case-view-button"
                        >
                            View Full Case Study
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>

                    {/* Right Visual */}
                    <div className="unique-case-overview-visual">

                        <div className="unique-case-report-label">
                            SOCIAL MEDIA PERFORMANCE
                        </div>

                        <div className="unique-case-platform-grid">

                            <div className="unique-case-platform">
                                <Image
                                    src="/logo/instagram.png"
                                    alt="Instagram"
                                    width={32}
                                    height={32}
                                />

                                <div>
                                    <strong>1,569</strong>
                                    <span>Views · Last 30 Days</span>
                                </div>
                            </div>

                            <div className="unique-case-platform">
                                <Image
                                    src="/logo/facebook.png"
                                    alt="Facebook"
                                    width={32}
                                    height={32}
                                />

                                <div>
                                    <strong>2.5K</strong>
                                    <span>Views ·  Aug –  Sep</span>
                                </div>
                            </div>

                            <div className="unique-case-platform">
                                <Image
                                    src="/logo/linkedIN.png"
                                    alt="LinkedIn"
                                    width={32}
                                    height={32}
                                />

                                <div>
                                    <strong>730</strong>
                                    <span>Impressions</span>
                                </div>
                            </div>

                            <div className="unique-case-platform">
                                <Image
                                    src="/logo/YT.png"
                                    alt="YouTube"
                                    width={32}
                                    height={32}
                                />

                                <div>
                                    <strong>108.8K</strong>
                                    <span>Views · August</span>
                                </div>
                            </div>

                        </div>

                        <div className="unique-case-visual-footer">
                            <span>UNIQUE SERIES</span>
                            <span>EDUCATION</span>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}