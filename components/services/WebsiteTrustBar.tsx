import {
  BriefcaseBusiness,
  Clock3,
  UsersRound,
  Headphones,
} from "lucide-react";

import "./WebsiteTrustBar.css";

const trustItems = [
  {
    icon: BriefcaseBusiness,
    value: "23+",
    title: "Projects",
    description: "Delivered",
  },
  {
    icon: Clock3,
    value: "2+",
    title: "Years",
    description: "Experience",
  },
  {
    icon: UsersRound,
    value: "5+",
    title: "Industries",
    description: "Served",
  },
  {
    icon: Headphones,
    value: "",
    title: "Full-Cycle",
    description: "Design to Maintenance",
  },
];

export default function WebsiteTrustBar() {
  return (
    <section className="website-trust-bar">
      <div className="container">

        <div className="website-trust-grid">

          {trustItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                className="website-trust-item"
                key={item.title}
              >

                <div className="website-trust-icon">
                  <Icon size={34} strokeWidth={1.5} />
                </div>

                <div className="website-trust-content">

                  {item.value && (
                    <strong className="website-trust-value">
                      {item.value}
                    </strong>
                  )}

                  <div className="website-trust-text">

                    <strong>
                      {item.title}
                    </strong>

                    <span>
                      {item.description}
                    </span>

                  </div>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}