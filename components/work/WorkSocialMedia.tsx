import Image from "next/image";
import Link from "next/link";
import {
    ArrowUpRight,
    TrendingUp,
    Users,
    CalendarDays,
} from "lucide-react";

import "./WorkSocialMedia.css";

type PlatformMetric = {
    label: string;
    growth: string;
    approximate?: boolean;
};

type Platform = {
    name: string;
    logo: string;
    metrics: PlatformMetric[];
};

const platforms: Platform[] = [
    {
        name: "Instagram",
        logo: "/logo/Instagram.png",
        metrics: [
            {
                label: "Views Growth",
                growth: "+280.43%",
            },
            {
                label: "Follower Growth",
                growth: "+1K%",
            },
        ],
    },
    {
        name: "Facebook",
        logo: "/logo/Facebook.png",
        metrics: [
            {
                label: "Views Growth",
                growth: "+300.00%",
                approximate: true,
            },
        ],
    },
    {
        name: "LinkedIn",
        logo: "/logo/LinkedIN.png",
        metrics: [
            {
                label: "Impressions Growth",
                growth: "+1.5K%",
                approximate: true,
            },
        ],
    },
    {
        name: "YouTube",
        logo: "/logo/YT.png",
        metrics: [
            {
                label: "Views Growth",
                growth: "+132.02%",
            },
            {
                label: "Subscriber Growth",
                growth: "+0.79%",
            },
        ],
    },
];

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
                            Growing An Educational Platforms Across Social Platforms.
                        </h2>
                    </div>

                    <p>
                        See how we helped Educational Institutions strengthen their social
                        media presence through consistent content, creative
                        production, platform management and performance
                        optimization across four social platforms.
                    </p>
                </div>

                {/* Main Case Study Card */}
                <div className="unique-case-overview-card">
                    {/* Left Content */}
                    <div className="unique-case-overview-content">
                        {/* Client */}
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

                                <h3>An Educational Institution</h3>
                            </div>
                        </div>

                        {/* Project Information */}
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

                        {/* Description */}
                        <p className="unique-case-description">
                            We established a structured social media presence
                            through content planning, creative production,
                            consistent publishing and platform-specific
                            optimization across Instagram, Facebook, LinkedIn
                            and YouTube.
                        </p>

                        {/* Project Highlights */}
                        <div className="unique-case-stats">
                            <div className="unique-case-stat">
                                <Users
                                    size={20}
                                    aria-hidden="true"
                                />

                                <div>
                                    <strong>4 Platforms</strong>
                                    <span>Managed</span>
                                </div>
                            </div>

                            <div className="unique-case-stat">
                                <TrendingUp
                                    size={20}
                                    aria-hidden="true"
                                />

                                <div>
                                    <strong>Audience Growth</strong>
                                    <span>Views and followers</span>
                                </div>
                            </div>

                            <div className="unique-case-stat">
                                <CalendarDays
                                    size={20}
                                    aria-hidden="true"
                                />

                                <div>
                                    <strong>2 Months</strong>
                                    <span>Campaign Progress</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Performance Panel */}
                    <div className="unique-case-overview-visual">
                        {/* Performance Header */}
                        <div className="unique-case-report-heading">
                            <div>
                                <span className="unique-case-report-label">
                                    SOCIAL MEDIA PERFORMANCE
                                </span>

                                <h3>Growth in Two Months</h3>
                            </div>

                            <TrendingUp
                                size={22}
                                aria-hidden="true"
                            />
                        </div>

                        {/* Platform Cards */}
                        <div className="unique-case-platform-grid">
                            {platforms.map((platform) => (
                                <article
                                    className="unique-case-platform"
                                    key={platform.name}
                                >
                                    {/* Platform Logo */}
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

                                    {/* Platform Metrics */}
                                    <div className="unique-case-platform-metrics">
                                        {platform.metrics.map((metric) => (
                                            <div
                                                className="unique-case-platform-metric"
                                                key={metric.label}
                                            >
                                                <div className="unique-case-platform-growth">
                                                    <TrendingUp
                                                        size={15}
                                                        aria-hidden="true"
                                                    />

                                                    <strong>
                                                        {metric.growth}
                                                    </strong>
                                                </div>

                                                <span className="unique-case-growth-caption">
                                                    {metric.label}

                                                    {metric.approximate
                                                        ? " · Approx."
                                                        : ""}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </article>
                            ))}
                        </div>

                        {/* Data Disclaimer */}
                        <p className="unique-case-data-note">
                            Growth percentages are based on available platform
                            analytics. Facebook figures are approximate.
                            LinkedIn&apos;s calculation uses available
                            impressions snapshots, which may cover different
                            reporting periods.
                        </p>

                        {/* Panel Footer */}
                        <div className="unique-case-visual-footer">
                            <span>An Educational Institution</span>
                            <span>EDUCATION</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}