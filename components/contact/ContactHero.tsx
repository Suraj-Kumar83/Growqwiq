"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowRight,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import "./ContactHero.css";

export default function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="contact-hero-noise" />

      <div className="container contact-hero-container">

    

        {/* Main */}
        <div className="contact-hero-main">

          {/* Left Content */}
          <div className="contact-hero-content">

            <div className="contact-hero-small-label">
              HAVE SOMETHING IN MIND?
            </div>

            <h1 className="contact-hero-title">
              Let's build
              <br />
              something
              <br />
              <span>meaningful.</span>
            </h1>

            <p className="contact-hero-description">
              Whether you need a new website, ongoing support, better search
              visibility or a stronger social presence — tell us what you're
              working on and we'll help you figure out the next step.
            </p>

            <div className="contact-hero-actions">
              <Link
                href="#project-enquiry"
                className="contact-hero-primary"
              >
                Start a Conversation
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/services/website-design-development"
                className="contact-hero-secondary"
              >
                Explore Services
              </Link>
            </div>

            {/* Bottom Contact */}
            <div className="contact-hero-contact">

              <a
                href="mailto:hello@growqwiq.com"
                className="contact-hero-contact-item"
              >
                <span className="contact-hero-contact-icon">
                  <Mail size={17} />
                </span>

                <span>
                  <small>EMAIL</small>
                  <strong>growqwiq10926@gmail.com</strong>
                </span>
              </a>

              <div className="contact-hero-contact-divider" />

              <a
                href="#project-enquiry"
                className="contact-hero-contact-item"
              >
                <span className="contact-hero-contact-icon">
                  <MessageCircle size={17} />
                </span>

                <span>
                  <small>START A PROJECT</small>
                  <strong>Tell us what you need</strong>
                </span>
              </a>

            </div>
          </div>

          {/* Right Visual */}
          <div className="contact-hero-visual">

            {/* Large background number */}
            <div className="contact-hero-number">
              01
            </div>

            {/* Main card */}
            <div className="contact-hero-card">

              <div className="contact-hero-card-top">
                <span>START HERE</span>

                <div className="contact-hero-card-icon">
                  <ArrowDownRight size={19} />
                </div>
              </div>

              <div className="contact-hero-card-middle">

                <div className="contact-hero-logo">
                  <Image
                    src="/circular-logo.png"
                    alt="Growqwiq"
                    width={76}
                    height={76}
                    priority
                  />
                </div>

                <div>
                  <span>GROWQWIQ</span>

                  <strong>
                    Your next
                    <br />
                    digital move.
                  </strong>
                </div>

              </div>

              {/* Services */}
              <div className="contact-hero-services">

                <div className="contact-hero-service">
                  <span>01</span>
                  <strong>WEBSITE</strong>
                  <small>Build</small>
                </div>

                <div className="contact-hero-service">
                  <span>02</span>
                  <strong>SEO</strong>
                  <small>Reach</small>
                </div>

                <div className="contact-hero-service">
                  <span>03</span>
                  <strong>SOCIAL</strong>
                  <small>Connect</small>
                </div>

                <div className="contact-hero-service">
                  <span>04</span>
                  <strong>SUPPORT</strong>
                  <small>Grow</small>
                </div>

              </div>

              {/* Card Footer */}
              <div className="contact-hero-card-footer">
                <span>
                  <Sparkles size={15} />
                  LET'S MAKE IT HAPPEN
                </span>

                <ArrowRight size={17} />
              </div>

            </div>

            {/* Floating message */}
            <div className="contact-hero-floating">

              <div className="contact-hero-floating-dot" />

              <div>
                <span>YOUR IDEA</span>
                <strong>STARTS WITH A MESSAGE.</strong>
              </div>

            </div>

            {/* Decorative text */}
            <div className="contact-hero-side-text">
              BUILD · REACH · GROW
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}