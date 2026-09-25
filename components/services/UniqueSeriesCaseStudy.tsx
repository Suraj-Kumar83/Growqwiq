import Image from "next/image";
import Link from "next/link";

import {
    ArrowRight,
    ArrowUpRight,
    BarChart3,
    CalendarDays,
    CheckCircle2,
    Eye,
    FileText,
    Target,
    TrendingUp,
} from "lucide-react";

import "./UniqueSeriesCaseStudy.css";

const platforms = [
    {
        name: "Instagram",
        logo: "/logo/instagram.png",
        metric: "1,569",
        metricLabel: "Views · Last 30 Days",
        secondary: "1,854",
        secondaryLabel: "Views · Last 90 Days",
    },
    {
        name: "Facebook",
        logo: "/logo/facebook.png",
        metric: "2.5K",
        metricLabel: "Views · 10 Aug – 6 Sep",
        secondary: "11",
        secondaryLabel: "Views · Previous Period",
        growth: "22,627%+",
    },
    {
        name: "LinkedIn",
        logo: "/logo/linkedIN.png",
        metric: "730",
        metricLabel: "Impressions ·  Aug –  Sep",
        secondary: "4",
        secondaryLabel: "Impressions · Previous Period",
        growth: "18,150%+",
    },
    {
        name: "YouTube",
        logo: "/logo/YT.png",
        metric: "108.8K",
        metricLabel: "Views · August",
        secondary: "93.3K",
        secondaryLabel: "Views · July",
        growth: "+16.6%",
    },
];

const process = [
    {
        number: "01",
        title: "Social Media Setup",
        description:
            "Reviewed the existing social presence and organized the platforms, profiles, branding and communication structure.",
        icon: Target,
    },
    {
        number: "02",
        title: "Content Planning",
        description:
            "Created a monthly content calendar to plan topics, formats, publishing dates and campaign requirements.",
        icon: CalendarDays,
    },
    {
        number: "03",
        title: "Content Creation",
        description:
            "Started producing educational, informative, promotional and engagement-focused social content.",
        icon: FileText,
    },
    {
        number: "04",
        title: "Consistent Publishing",
        description:
            "Established a regular publishing workflow across Instagram, Facebook, LinkedIn and YouTube.",
        icon: CheckCircle2,
    },
    {
        number: "05",
        title: "Performance Review",
        description:
            "Reviewed platform insights to understand content visibility, audience response and performance patterns.",
        icon: BarChart3,
    },
    {
        number: "06",
        title: "Optimization",
        description:
            "Used the observations from performance data to refine future content planning and publishing decisions.",
        icon: TrendingUp,
    },
];

export default function UniqueSeriesCaseStudy() {
    return (
        <section className="unique-case-study">

            <div className="container">

                {/* =====================================================
            HEADER
        ===================================================== */}

                <header className="ucs-header">

                    <div className="ucs-eyebrow">
                        <span />
                        SOCIAL MEDIA CASE STUDY
                    </div>

                    <div className="ucs-header-grid">

                        <div className="ucs-header-main">

                            <div className="ucs-client-brand">

                                <div className="ucs-client-logo">
                                    <Image
                                        src="/clients/logo17.png"
                                        alt="Unique Series logo"
                                        width={56}
                                        height={56}
                                    />
                                </div>

                                <div>
                                    
                                    <strong>Unique Series</strong>
                                </div>

                            </div>

                            <h2>
                                Building a Stronger
                                <br />
                                <span>Social Presence.</span>
                            </h2>

                            <p>
                                How we structured and managed the social media
                                presence of an education-focused digital brand
                                across Instagram, Facebook, LinkedIn and YouTube.
                            </p>

                        </div>


                        <div className="ucs-header-side">

                            <div className="ucs-project-meta">

                                <div>
                                    <span>INDUSTRY</span>
                                    <strong>Education</strong>
                                </div>

                                <div>
                                    <span>START DATE</span>
                                    <strong>August 2026</strong>
                                </div>

                                <div>
                                    <span>SERVICE</span>
                                    <strong>Social Media Management</strong>
                                </div>

                            </div>

                        </div>

                    </div>

                </header>


                {/* =====================================================
            STARTING POINT
        ===================================================== */}

                <section className="ucs-starting-point">

                    <div className="ucs-section-label">
                        <span>01</span>
                        THE STARTING POINT
                    </div>

                    <div className="ucs-section-heading">

                        <h3>
                            Starting With an
                            <br />
                            <span>Early-Stage Social Presence.</span>
                        </h3>

                        <p>
                            We started working with Unique Series on
                            10 August 2026. The brand already had an
                            established YouTube audience, while Instagram,
                            Facebook and LinkedIn had considerably smaller
                            audiences and limited content visibility.
                        </p>

                    </div>


                    <div className="ucs-baseline">

                        <div className="ucs-baseline-card">

                            <span>INSTAGRAM</span>

                            <strong>19</strong>

                            <small>Followers</small>

                        </div>


                        <div className="ucs-baseline-card">

                            <span>FACEBOOK</span>

                            <strong>601</strong>

                            <small>Followers</small>

                        </div>


                        <div className="ucs-baseline-card">

                            <span>LINKEDIN</span>

                            <strong>116</strong>

                            <small>Followers</small>

                        </div>


                        <div className="ucs-baseline-card">

                            <span>YOUTUBE</span>

                            <strong>56.4K</strong>

                            <small>Subscribers</small>

                        </div>

                    </div>


                    <div className="ucs-note">

                        <Eye size={17} />

                        <p>
                            These figures represent the starting audience
                            snapshot at the beginning of the engagement.
                        </p>

                    </div>

                </section>


                {/* =====================================================
            WHAT WE CHANGED
        ===================================================== */}

                <section className="ucs-change-section">

                    <div className="ucs-section-label">
                        <span>02</span>
                        WHAT WE CHANGED
                    </div>

                    <div className="ucs-section-heading">

                        <h3>
                            We Didn't Just Start
                            <br />
                            <span>Posting Content.</span>
                        </h3>

                        <p>
                            The focus was to create a structured social media
                            system that could support consistent content
                            production, publishing and performance review.
                        </p>

                    </div>


                    <div className="ucs-process-grid">

                        {process.map((item) => {

                            const Icon = item.icon;

                            return (
                                <article
                                    className="ucs-process-card"
                                    key={item.number}
                                >

                                    <div className="ucs-process-top">

                                        <span>{item.number}</span>

                                        <div className="ucs-process-icon">
                                            <Icon
                                                size={21}
                                                strokeWidth={1.7}
                                            />
                                        </div>

                                    </div>

                                    <h4>
                                        {item.title}
                                    </h4>

                                    <p>
                                        {item.description}
                                    </p>

                                </article>
                            );
                        })}

                    </div>

                </section>


                {/* =====================================================
            CONTENT SYSTEM
        ===================================================== */}

                <section className="ucs-content-system">

                    <div className="ucs-content-copy">

                        <div className="ucs-section-label">
                            <span>03</span>
                            CONTENT SYSTEM
                        </div>

                        <h3>
                            Turning Social Media
                            <br />
                            Into a <span>Planned System.</span>
                        </h3>

                        <p>
                            We created a monthly content calendar to organize
                            what should be communicated, when it should be
                            published and which format should be used.
                        </p>

                        <div className="ucs-content-list">

                            <div>
                                <span>01</span>
                                <strong>Educational Content</strong>
                            </div>

                            <div>
                                <span>02</span>
                                <strong>Informational Content</strong>
                            </div>

                            <div>
                                <span>03</span>
                                <strong>Promotional Content</strong>
                            </div>

                            <div>
                                <span>04</span>
                                <strong>Engagement Content</strong>
                            </div>

                            <div>
                                <span>05</span>
                                <strong>Brand Communication</strong>
                            </div>

                        </div>


                        <Link
                            href="https://docs.google.com/spreadsheets/d/1oUKoXzL0P_Emlbw9AK7Rs3vgz2ro8iVXubY0XeN7b34/edit?gid=1751514933#gid=1751514933"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ucs-link-button"
                        >
                            <span>VIEW CONTENT CALENDAR</span>
                            <ArrowUpRight size={17} />
                        </Link>

                    </div>


                    <div className="ucs-calendar-visual">

                        <div className="ucs-calendar-window">

                            <div className="ucs-calendar-top">

                                <div>
                                    <span />
                                    <span />
                                    <span />
                                </div>

                                <strong>
                                    MONTHLY CONTENT CALENDAR
                                </strong>

                            </div>


                            <div className="ucs-calendar-body">

                                <div className="ucs-calendar-title">
                                    <span>UNIQUE SERIES</span>
                                    <strong>
                                        SOCIAL CONTENT PLAN
                                    </strong>
                                </div>


                                <div className="ucs-calendar-row ucs-calendar-head">

                                    <span>DATE</span>
                                    <span>CONTENT</span>
                                    <span>FORMAT</span>

                                </div>


                                <div className="ucs-calendar-row">

                                    <span>01</span>
                                    <span>Educational</span>
                                    <span>POST</span>

                                </div>

                                <div className="ucs-calendar-row">

                                    <span>05</span>
                                    <span>Student Content</span>
                                    <span>REEL</span>

                                </div>

                                <div className="ucs-calendar-row">

                                    <span>09</span>
                                    <span>Academic Tips</span>
                                    <span>CAROUSEL</span>

                                </div>

                                <div className="ucs-calendar-row">

                                    <span>14</span>
                                    <span>Educational</span>
                                    <span>POST</span>

                                </div>

                                <div className="ucs-calendar-row">

                                    <span>20</span>
                                    <span>Campaign</span>
                                    <span>REEL</span>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>


                {/* =====================================================
            RESULTS INTRO
        ===================================================== */}

                <section className="ucs-results-intro">

                    <div className="ucs-section-label">
                        <span>04</span>
                        PLATFORM RESULTS
                    </div>

                    <div className="ucs-results-heading">

                        <h3>
                            What Changed After
                            <br />
                            <span>the First Month?</span>
                        </h3>

                        <p>
                            The platform analytics show a clear increase in
                            visibility on Facebook and LinkedIn, continued
                            growth on YouTube and measurable Instagram
                            activity during the reporting period.
                        </p>

                    </div>

                </section>


                {/* =====================================================
            YOUTUBE
        ===================================================== */}

                <section className="ucs-platform-result ucs-youtube">

                    <div className="ucs-platform-result-info">

                        <div className="ucs-platform-brand">

                            <div className="ucs-platform-logo">
                                <Image
                                    src="/logo/YT.png"
                                    alt="YouTube"
                                    width={34}
                                    height={34}
                                />
                            </div>

                            <div>
                                <span>PLATFORM</span>
                                <strong>YouTube</strong>
                            </div>

                        </div>


                        <h4>
                            Continued Growth on an
                            <br />
                            Already Established Channel.
                        </h4>

                        <p>
                            YouTube already had a significantly larger audience
                            than the other platforms. During the reported
                            period, monthly views increased from 93.3K in July
                            to 108.8K in August.
                        </p>


                        <div className="ucs-metric-pair">

                            <div>
                                <span>JULY VIEWS</span>
                                <strong>93.3K</strong>
                            </div>

                            <div>
                                <span>AUGUST VIEWS</span>
                                <strong>108.8K</strong>
                            </div>

                            <div className="highlight">
                                <span>CHANGE</span>
                                <strong>+16.6%</strong>
                            </div>

                        </div>


                        <div className="ucs-secondary-metrics">

                            <span>
                                Watch time:
                                <strong> 2.8K → 3.6K hours</strong>
                            </span>

                            <span>
                                Subscribers gained:
                                <strong> +178 → +411</strong>
                            </span>

                        </div>

                    </div>


                    <div className="ucs-report-image">

                        <Image
                            src="/case-study-banner/Youtube-banner.png"
                            alt="Unique Series YouTube Analytics report"
                            width={847}
                            height={606}
                            sizes="(max-width: 900px) 100vw, 55vw"
                        />

                    </div>

                </section>


                {/* =====================================================
            INSTAGRAM
        ===================================================== */}

                <section className="ucs-platform-result ucs-instagram">

                    <div className="ucs-platform-result-info">

                        <div className="ucs-platform-brand">

                            <div className="ucs-platform-logo">
                                <Image
                                    src="/logo/instagram.png"
                                    alt="Instagram"
                                    width={34}
                                    height={34}
                                />
                            </div>

                            <div>
                                <span>PLATFORM</span>
                                <strong>Instagram</strong>
                            </div>

                        </div>


                        <h4>
                            Establishing Activity on
                            <br />
                            a 19-Follower Account.
                        </h4>

                        <p>
                            Instagram started with only 19 followers.
                            During the reporting period, the account recorded
                            1,569 views over the last 30 days, while the
                            90-day view count reached 1,854.
                        </p>


                        <div className="ucs-metric-pair two">

                            <div>
                                <span>30-DAY VIEWS</span>
                                <strong>1,569</strong>
                            </div>

                            <div>
                                <span>90-DAY VIEWS</span>
                                <strong>1,854</strong>
                            </div>

                        </div>


                        <div className="ucs-result-note">
                            <TrendingUp size={17} />

                            <span>
                                The reporting period shows active content
                                consumption despite the channel's very small
                                starting audience.
                            </span>

                        </div>

                    </div>


                    <div className="ucs-report-image">

                        <Image
                            src="/case-study-banner/instagram-banner.png"
                            alt="Unique Series Instagram Insights report"
                            width={603}
                            height={655}
                            sizes="(max-width: 900px) 100vw, 55vw"
                        />

                    </div>

                </section>


                {/* =====================================================
            FACEBOOK
        ===================================================== */}

                <section className="ucs-platform-result ucs-facebook">

                    <div className="ucs-platform-result-info">

                        <div className="ucs-platform-brand">

                            <div className="ucs-platform-logo">
                                <Image
                                    src="/logo/facebook.png"
                                    alt="Facebook"
                                    width={34}
                                    height={34}
                                />
                            </div>

                            <div>
                                <span>PLATFORM</span>
                                <strong>Facebook</strong>
                            </div>

                        </div>


                        <h4>
                            A Sharp Increase in
                            <br />
                            Content Visibility.
                        </h4>

                        <p>
                            Facebook showed the strongest relative change
                            among the reported platforms. Views increased
                            from 11 in the earlier comparison period to
                            approximately 2.5K during 10 August to 6 September.
                        </p>


                        <div className="ucs-metric-pair">

                            <div>
                                <span>PREVIOUS</span>
                                <strong>11</strong>
                            </div>

                            <div>
                                <span>CURRENT</span>
                                <strong>2.5K</strong>
                            </div>

                            <div className="highlight">

                                <span>APPROX. CHANGE</span>

                                <strong>
                                    +22.6K%
                                </strong>

                            </div>

                        </div>


                        <div className="ucs-result-note">

                            <TrendingUp size={17} />

                            <span>
                                The increase is calculated from the two
                                periods shown in the supplied Facebook
                                Insights screenshots.
                            </span>

                        </div>

                    </div>


                    <div className="ucs-report-image">

                        <Image
                            src="/case-study-banner/Facebook-banner.png"
                            alt="Unique Series Facebook Insights report"
                            width={672}
                            height={655}
                            sizes="(max-width: 900px) 100vw, 55vw"
                        />

                    </div>

                </section>


                {/* =====================================================
            LINKEDIN
        ===================================================== */}

                <section className="ucs-platform-result ucs-linkedin">

                    <div className="ucs-platform-result-info">

                        <div className="ucs-platform-brand">

                            <div className="ucs-platform-logo">
                                <Image
                                    src="/logo/linkedIN.png"
                                    alt="LinkedIn"
                                    width={34}
                                    height={34}
                                />
                            </div>

                            <div>
                                <span>PLATFORM</span>
                                <strong>LinkedIn</strong>
                            </div>

                        </div>


                        <h4>
                            From Almost No Activity
                            <br />
                            to 730 Impressions.
                        </h4>

                        <p>
                            LinkedIn also showed a substantial increase in
                            visibility. The supplied reports show 4 impressions
                            in the earlier comparison period and 730 impressions
                            between  August and  September.
                        </p>


                        <div className="ucs-metric-pair">

                            <div>
                                <span>PREVIOUS</span>
                                <strong>4</strong>
                            </div>

                            <div>
                                <span>CURRENT</span>
                                <strong>730</strong>
                            </div>

                            <div className="highlight">

                                <span>APPROX. CHANGE</span>

                                <strong>
                                    +18.1K%
                                </strong>

                            </div>

                        </div>


                        <div className="ucs-result-note">

                            <TrendingUp size={17} />

                            <span>
                                This comparison reflects the periods visible
                                in the supplied LinkedIn analytics screenshots.
                            </span>

                        </div>

                    </div>


                    <div className="ucs-report-image">

                        <Image
                            src="/case-study-banner/LinkedIN-banner.png"
                            alt="Unique Series LinkedIn Analytics report"
                            width={677}
                            height={685}
                            sizes="(max-width: 900px) 100vw, 55vw"
                        />

                    </div>

                </section>


                {/* =====================================================
            WHAT DROVE THE CHANGE
        ===================================================== */}

                <section className="ucs-drivers">

                    <div className="ucs-section-label">
                        <span>05</span>
                        WHAT DROVE THE CHANGE
                    </div>

                    <div className="ucs-section-heading">

                        <h3>
                            The Numbers Came From
                            <br />
                            <span>A Better Content System.</span>
                        </h3>

                        <p>
                            The first month focused on establishing the
                            foundation required for consistent social media
                            management rather than relying on isolated posts.
                        </p>

                    </div>


                    <div className="ucs-driver-grid">

                        <div>

                            <span>01</span>

                            <strong>
                                STRATEGY
                            </strong>

                            <p>
                                Defined the content direction around the
                                education audience and brand objectives.
                            </p>

                        </div>


                        <div>

                            <span>02</span>

                            <strong>
                                CONSISTENCY
                            </strong>

                            <p>
                                Introduced a structured monthly planning
                                and publishing workflow.
                            </p>

                        </div>


                        <div>

                            <span>03</span>

                            <strong>
                                CONTENT
                            </strong>

                            <p>
                                Created educational, informational,
                                promotional and engagement-focused content.
                            </p>

                        </div>


                        <div>

                            <span>04</span>

                            <strong>
                                OPTIMIZATION
                            </strong>

                            <p>
                                Used platform insights to understand
                                visibility and refine future content.
                            </p>

                        </div>

                    </div>

                </section>


                {/* =====================================================
            FINAL SUMMARY
        ===================================================== */}

                <section className="ucs-summary">

                    <div className="ucs-summary-top">

                        <div className="ucs-summary-brand">

                            <span>
                                UNIQUE SERIES
                            </span>

                            <strong>
                                Social Media Management
                            </strong>

                        </div>

                        <div className="ucs-summary-date">
                             AUGUST — SEPTEMBER 2026
                        </div>

                    </div>


                    <div className="ucs-summary-grid">

                        <div>
                            <span>STARTING INSTAGRAM</span>
                            <strong>19</strong>
                            <small>Followers</small>
                        </div>

                        <div>
                            <span>FACEBOOK VIEWS</span>
                            <strong>2.5K</strong>
                            <small>Current reporting period</small>
                        </div>

                        <div>
                            <span>LINKEDIN IMPRESSIONS</span>
                            <strong>730</strong>
                            <small>Current reporting period</small>
                        </div>

                        <div>
                            <span>YOUTUBE VIEWS</span>
                            <strong>108.8K</strong>
                            <small>August</small>
                        </div>

                    </div>


                    <div className="ucs-summary-bottom">

                        <p>
                            A structured social media system was established
                            across four platforms, with measurable improvements
                            in visibility during the first reporting period.
                        </p>

                        <Link
                            href="/contact?type=social-media"
                            className="ucs-summary-button"
                        >
                            <span>START A SOCIAL MEDIA PROJECT</span>
                            <ArrowRight size={17} />
                        </Link>

                    </div>

                </section>

            </div>

        </section>
    );
}