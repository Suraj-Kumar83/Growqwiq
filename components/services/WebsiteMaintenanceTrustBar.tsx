import {
  Building2,
  Clock3,
  Code2,
  Layers3,
} from "lucide-react";

import "./WebsiteMaintenanceTrustBar.css";

const trustItems = [
  {
    icon: Building2,
    value: "10+",
    label: "Companies Supported",
  },
  {
    icon: Clock3,
    value: "Ongoing",
    label: "Website Support",
  },
  {
    icon: Code2,
    value: "3 Platforms",
    label: "Custom · Shopify · WordPress",
  },
  {
    icon: Layers3,
    value: "Full Support",
    label: "Technical · Design · SEO",
  },
];

export default function WebsiteMaintenanceTrustBar() {
  return (
    <section className="website-maintenance-trust">
      <div className="container">

        <div className="website-maintenance-trust-inner">

          {trustItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                className="website-maintenance-trust-item"
                key={item.label}
              >

                <div className="website-maintenance-trust-icon">
                  <Icon size={19} strokeWidth={1.8} />
                </div>

                <div className="website-maintenance-trust-content">

                  <strong>
                    {item.value}
                  </strong>

                  <span>
                    {item.label}
                  </span>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}