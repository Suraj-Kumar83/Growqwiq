import Image from "next/image";
import Link from "next/link";
import {
    ArrowUpRight,
    TrendingUp,
    Users,
    CalendarDays,
} from "lucide-react";

import "./UniqueSeriesCaseStudyOverview.css";

const platforms = [
    {
        name: "Instagram",
        logo: "/logo/Instagram.png",
        growth: "+280.43%",
    },
    {
        name: "Facebook",
        logo: "/logo/Facebook.png",
        growth: "+300.00%",
        approximate: true,
    },
    {
        name: "LinkedIn",
        logo: "/logo/LinkedIN.png",
        growth: "1.5K%",
    },
    {
        name: "YouTube",
        logo: "/logo/YT.png",
        growth: "+132.02%",
    },
];

export default function UniqueSeriesCaseStudyOverview() {
    return (
        <section className="unique-case-overview">
            <div className="container">
                <div className="unique-case-overview-header">
                    <div>
                        <span className="unique-case-overview-eyebrow">
                            CASE STUDY
                        </span>

                        <h2>
                            Growing An Educational Platforms Across Social Platforms.
                        </h2>
                    </div>

                    <p>
                        See how we helped Educational Institutions strengthen their social
                        media presence through consistent content, creative
                        production, platform management and optimization.
                    </p>
                </div>

                <div className="unique-case-overview-card">
                    {/* Left Content */}
                    <div className="unique-case-overview-content">
                        <div className="unique-case-client">
                            <div className="unique-case-client-logo">
                                <Image
                                    src="/clients/logo17a.png"
                                    alt="Educational Institution logo"
                                    width={58}
                                    height={58}
                                />
                            </div>

                            <div>
                                <span className="unique-case-client-label">
                                    CLIENT
                                </span>
                                <h3>Educational Institution</h3>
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
                            We established a structured social media presence
                            through content planning, creative production,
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
                                <TrendingUp size={20} />

                                <div>
                                    <strong>Social Growth</strong>
                                    <span>Performance-Focused Strategy</span>
                                </div>
                            </div>

                            <div className="unique-case-stat">
                                <CalendarDays size={20} />

                                <div>
                                    <strong>2 Months</strong>
                                    <span>Campaign Progress</span>
                                </div>
                            </div>
                        </div>

                        <Link
                            href="/work/#social-media-work"
                            className="unique-case-view-button"
                        >
                            View Our Work
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>

                    {/* Percentage Growth Panel */}
                    <div className="unique-case-overview-visual">
                        <div className="unique-case-report-heading">
                            <div>
                                <span className="unique-case-report-label">
                                    SOCIAL MEDIA PERFORMANCE
                                </span>

                                <h3>Growth in Two Months</h3>
                            </div>

                            <TrendingUp size={22} />
                        </div>

                        <div className="unique-case-platform-grid">
                            {platforms.map((platform) => (
                                <div
                                    className="unique-case-platform"
                                    key={platform.name}
                                >
                                    <div className="unique-case-platform-top">
                                        <Image
                                            src={platform.logo}
                                            alt={`${platform.name} logo`}
                                            width={32}
                                            height={32}
                                        />

                                        <span className="unique-case-platform-name">
                                            {platform.name}
                                        </span>
                                    </div>

                                    <div className="unique-case-platform-growth">
                                        {platform.growth !== "N/A" && (
                                            <TrendingUp
                                                size={17}
                                                aria-hidden="true"
                                            />
                                        )}

                                        <strong>{platform.growth}</strong>
                                    </div>

                                    <span className="unique-case-growth-caption">
                                        {platform.name === "LinkedIn"
                                            ? "Growth in Impressions"
                                            : platform.approximate
                                              ? "Approximate growth"
                                              : "Growth in views"}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <p className="unique-case-data-note">
                            Growth is based on the available platform analytics.
                            Facebook growth is approximate. LinkedIn growth
                            requires comparable reporting periods.
                        </p>

                        <div className="unique-case-visual-footer">
                            <span>EDUCATIONAL INSTITUTIONS</span>
                            <span>EDUCATION</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}