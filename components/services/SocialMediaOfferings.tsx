import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Megaphone,
  PenTool,
  Sparkles,
  Target,
} from "lucide-react";

import "./SocialMediaOfferings.css";

const offerings = [
  {
    number: "01",
    title: "Social Media Strategy & Planning",
    description:
      "We build a clear social media direction around your business goals, audience, content pillars and platform requirements.",
    icon: Target,
  },
  {
    number: "02",
    title: "Brand Positioning",
    description:
      "We help shape how your brand communicates online through consistent messaging, visual direction and content positioning.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Content Creation & Posting",
    description:
      "We create engaging posts, carousels, reels, stories and other social content designed around your brand and audience.",
    icon: PenTool,
  },
  {
    number: "04",
    title: "Campaign Management & Optimization",
    description:
      "We plan and manage social campaigns around launches, promotions, events and other important business objectives.",
    icon: Megaphone,
  },
  {
    number: "05",
    title: "Influencer Marketing",
    description:
      "We can help identify relevant creators and coordinate influencer-led campaigns that align with your brand and audience.",
    icon: CalendarDays,
  },
  {
    number: "06",
    title: "Analysis & Reporting",
    description:
      "We review relevant performance data to understand what is working, identify patterns and improve future content decisions.",
    icon: BarChart3,
  },
];

export default function SocialMediaOfferings() {
  return (
    <section className="social-offerings">

      <div className="container">

        {/* =========================
            SECTION HEADER
        ========================= */}

        <div className="social-offerings-header">

          <div className="social-offerings-eyebrow">
            <span />
            WHAT WE OFFER
          </div>

          <h2>
            Social Media Built Around
            <br />
            <span>Your Brand.</span>
          </h2>

          <p>
            From strategy and content creation to campaign management
            and performance analysis, we help build a social media
            presence that stays consistent and connected to your
            business goals.
          </p>

        </div>


        {/* =========================
            OFFERING GRID
        ========================= */}

        <div className="social-offerings-grid">

          {offerings.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="social-offering-card"
                key={item.number}
              >

                <div className="social-offering-card-top">

                  <span className="social-offering-number">
                    {item.number}
                  </span>

                  <div className="social-offering-icon">
                    <Icon size={30} strokeWidth={1.5} />
                  </div>

                </div>


                <div className="social-offering-content">

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </div>


                <div className="social-offering-arrow">
                  <ArrowUpRight size={18} />
                </div>

              </article>
            );
          })}

        </div>


      </div>

    </section>
  );
}