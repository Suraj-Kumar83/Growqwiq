"use client";

import "./ClientMarquee.css";

const clients = [
  {
    name: "Client 01",
    logo: "/clients/logo1.png",
  },
  {
    name: "Client 02",
    logo: "/clients/logo2.png",
  },
  {
    name: "Client 03",
    logo: "/clients/logo3.webp",
  },
  {
    name: "Client 04",
    logo: "/clients/logo4.avif",
  },
  {
    name: "Client 05",
    logo: "/clients/logo5.webp",
  },
  {
    name: "Client 06",
    logo: "/clients/logo6.png",
  },
  {
    name: "Client 07",
    logo: "/clients/logo7.png",
  },
  {
    name: "Client 08",
    logo: "/clients/logo8.png",
  },
  {
    name: "Client 09",
    logo: "/clients/logo9.png",
  },
  {
    name: "Client 10",
    logo: "/clients/logo10.svg",
  },
  {
    name: "Client 11",
    logo: "/clients/logo11.png",
  },
  {
    name: "Client 12",
    logo: "/clients/logo12.png",
  },
  {
    name: "Client 13",
    logo: "/clients/logo13.png",
  },
  {
    name: "Client 14",
    logo: "/clients/logo14.png",
  },
  {
    name: "Client 15",
    logo: "/clients/logo15.png",
  },
  {
    name: "Client 16",
    logo: "/clients/logo16.svg",
  },
  {
    name: "Client 17",
    logo: "/clients/logo17.png",
  },
  {
    name: "Client 18",
    logo: "/clients/logo18.png",
  },
];

// Split 18 clients into two balanced rows.
const rowOne = clients.slice(0, 9);
const rowTwo = clients.slice(9, 18);

export default function ClientMarquee() {
  return (
    <section
      className="client-marquee-section"
      aria-labelledby="client-marquee-title"
    >
      <div className="client-marquee-container">

        {/* Section Header */}
        <div className="client-marquee-header">
          <span className="client-marquee-label">
            OUR CLIENTS
          </span>

          <h2 id="client-marquee-title">
            Businesses we&apos;ve
            <br />
            worked with.
          </h2>

          <p>
            A selection of businesses and brands we&apos;ve helped
            build their digital presence.
          </p>
        </div>

      </div>

      {/* Row 01 — Left to Right */}
      <div
        className="marquee-wrapper"
        aria-label="Client logos"
      >
        <div className="marquee-track marquee-left-to-right">

          {/* Original */}
          {rowOne.map((client, index) => (
            <div
              className="client-marquee-card"
              key={`row1-${client.name}-${index}`}
            >
              <img
                src={client.logo}
                alt={`${client.name} logo`}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}

          {/* Duplicate for seamless animation */}
          {rowOne.map((client, index) => (
            <div
              className="client-marquee-card"
              key={`row1-copy-${client.name}-${index}`}
              aria-hidden="true"
            >
              <img
                src={client.logo}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}

        </div>
      </div>

      {/* Center Divider */}
      <div
        className="client-marquee-divider"
        aria-hidden="true"
      >
        <span />

        <p>
          REAL BUSINESSES
          <b>•</b>
          REAL PROJECTS
          <b>•</b>
          LASTING RELATIONSHIPS
        </p>

        <span />
      </div>

      {/* Row 02 — Right to Left */}
      <div
        className="marquee-wrapper"
        aria-label="Client logos"
      >
        <div className="marquee-track marquee-right-to-left">

          {/* Original */}
          {rowTwo.map((client, index) => (
            <div
              className="client-marquee-card"
              key={`row2-${client.name}-${index}`}
            >
              <img
                src={client.logo}
                alt={`${client.name} logo`}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}

          {/* Duplicate for seamless animation */}
          {rowTwo.map((client, index) => (
            <div
              className="client-marquee-card"
              key={`row2-copy-${client.name}-${index}`}
              aria-hidden="true"
            >
              <img
                src={client.logo}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}