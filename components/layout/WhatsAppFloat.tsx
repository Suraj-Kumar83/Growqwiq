"use client";

import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { ArrowUpRight, X } from "lucide-react";
import "./WhatsAppFloat.css";

// Replace this with your real WhatsApp number.
// Use country code + number, without +, spaces, or dashes.
const WHATSAPP_NUMBER = "918506051013";

const WHATSAPP_MESSAGE =
  "Hi Growqwiq! I'd like to discuss a project for my business.";

export default function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

  return (
    <div className="whatsapp-float">
      {isOpen && (
        <div className="whatsapp-float-card">
          <div className="whatsapp-card-header">
            <div className="whatsapp-card-brand">
              <span className="whatsapp-card-icon">
                <FaWhatsapp size={22} aria-hidden="true" />
              </span>

              <div className="whatsapp-card-heading">
                <strong>Let's talk growth.</strong>
                <span>
                  <span className="whatsapp-online-dot" />
                  Typically replies soon
                </span>
              </div>
            </div>

            <button
              type="button"
              className="whatsapp-card-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp contact card"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="whatsapp-card-body">
            <span className="whatsapp-card-eyebrow">
              YOUR NEXT BIG IDEA STARTS HERE
            </span>

            <p>
              Have a project in mind? Let's build a digital presence that
              helps your business grow.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-card-cta"
            >
              Chat with our team
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>

            <span className="whatsapp-card-note">
              Website development · SEO · Digital growth
            </span>
          </div>

          <span
            className="whatsapp-card-accent"
            aria-hidden="true"
          />
        </div>
      )}

      <button
        type="button"
        className={`whatsapp-float-button ${
          isOpen ? "is-active" : ""
        }`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={
          isOpen ? "Close WhatsApp contact card" : "Chat with Growqwiq on WhatsApp"
        }
        aria-expanded={isOpen}
      >
        <span className="whatsapp-button-ring" aria-hidden="true" />

        <span className="whatsapp-button-icon">
          {isOpen ? (
            <X size={27} aria-hidden="true" />
          ) : (
            <FaWhatsapp size={32} aria-hidden="true" />
          )}
        </span>

        <span className="whatsapp-button-tooltip">
          Let's talk growth
          <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}