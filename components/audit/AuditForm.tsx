"use client";

import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Check,
  Globe2,
  Loader2,
  Share2,
} from "lucide-react";

import "./AuditForm.css";


type AuditType = "website" | "social-media";

interface AuditFormProps {
  initialAuditType?: AuditType;
}

interface FormData {
  firstname: string;
  email: string;
  phone: string;
  company: string;
  auditUrl: string;
  platform: string;
  auditGoal: string;
  message: string;
}

export default function AuditForm({
  initialAuditType = "website",
}: AuditFormProps) {
  const searchParams = useSearchParams();

  const queryType = searchParams.get("type");

  const resolvedType: AuditType =
    queryType === "social-media" || queryType === "website"
      ? queryType
      : initialAuditType;

  const [auditType, setAuditType] =
    useState<AuditType>(resolvedType);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState<FormData>({
    firstname: "",
    email: "",
    phone: "",
    company: "",
    auditUrl: "",
    platform: "",
    auditGoal: "",
    message: "",
  });

  useEffect(() => {
    if (
      queryType === "website" ||
      queryType === "social-media"
    ) {
      setAuditType(queryType);
    }
  }, [queryType]);

  const isWebsiteAudit = auditType === "website";

  const handleAuditTypeChange = (
    type: AuditType
  ) => {
    setAuditType(type);
    setError("");

    setFormData((previous) => ({
      ...previous,
      auditUrl: "",
      platform: "",
      auditGoal: "",
      message: "",
    }));
  };

  const handleChange = (
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement>
      | React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "/api/hubspot/audit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            auditType,
            firstname: formData.firstname,
            email: formData.email,
            phone: formData.phone,
            company: formData.company,
            auditUrl: formData.auditUrl,
            platform: isWebsiteAudit
              ? ""
              : formData.platform,
            auditGoal: formData.auditGoal,
            message: formData.message,
          }),
        }
      );

      let data: {
        success?: boolean;
        message?: string;
      } = {};

      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok) {
        throw new Error(
          data?.message ||
            "Unable to submit your audit request. Please try again."
        );
      }

      window.location.href =
        "/audit/thank-you";
    } catch (error) {
      console.error(
        "Audit submission error:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="audit-form"
      onSubmit={handleSubmit}
    >
      {/* =====================================================
          AUDIT TYPE
      ====================================================== */}

      <div className="audit-choice">
        <div className="audit-choice-header">
          <span className="audit-choice-eyebrow">
            STEP 01
          </span>

          <h3>
            What would you like us to review?
          </h3>

          <p>
            Choose the type of audit that best
            matches what you need help with.
          </p>
        </div>

        <div className="audit-choice-grid">
          {/* WEBSITE */}
          <button
            type="button"
            className={`audit-choice-card ${
              isWebsiteAudit
                ? "is-active"
                : ""
            }`}
            onClick={() =>
              handleAuditTypeChange("website")
            }
            aria-pressed={isWebsiteAudit}
          >
            <div className="audit-choice-card-top">
              <div className="audit-choice-icon">
                <Globe2 size={22} />
              </div>

              {isWebsiteAudit && (
                <span className="audit-choice-check">
                  <Check size={15} />
                </span>
              )}
            </div>

            <div className="audit-choice-content">
              <span className="audit-choice-label">
                WEBSITE AUDIT
              </span>

              <strong>
                Review my website
              </strong>

              <p>
                We&apos;ll look at your design,
                user experience, SEO foundations,
                content and overall digital
                experience.
              </p>
            </div>
          </button>

          {/* SOCIAL MEDIA */}
          <button
            type="button"
            className={`audit-choice-card ${
              !isWebsiteAudit
                ? "is-active"
                : ""
            }`}
            onClick={() =>
              handleAuditTypeChange(
                "social-media"
              )
            }
            aria-pressed={!isWebsiteAudit}
          >
            <div className="audit-choice-card-top">
              <div className="audit-choice-icon">
                <Share2 size={22} />
              </div>

              {!isWebsiteAudit && (
                <span className="audit-choice-check">
                  <Check size={15} />
                </span>
              )}
            </div>

            <div className="audit-choice-content">
              <span className="audit-choice-label">
                SOCIAL MEDIA AUDIT
              </span>

              <strong>
                Review my social presence
              </strong>

              <p>
                We&apos;ll look at your profile,
                content, consistency, positioning
                and opportunities to improve.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* =====================================================
          YOUR DETAILS
      ====================================================== */}

      <div className="audit-details">
        <div className="audit-details-header">
          <div>
            <span className="audit-section-eyebrow">
              STEP 02
            </span>

            <h3>Your details</h3>

            <p>
              Tell us a little about you and
              your business so we can make the
              audit more relevant.
            </p>
          </div>

          <span className="audit-step-count">
            02 / 02
          </span>
        </div>

        <div className="audit-form-grid">
          {/* FULL NAME */}
          <div className="audit-form-field">
            <label htmlFor="audit-firstname">
              Full Name <span>*</span>
            </label>

            <input
              id="audit-firstname"
              name="firstname"
              type="text"
              placeholder="Your full name"
              value={formData.firstname}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </div>

          {/* EMAIL */}
          <div className="audit-form-field">
            <label htmlFor="audit-email">
              Work Email <span>*</span>
            </label>

            <input
              id="audit-email"
              name="email"
              type="email"
              placeholder="you@company.com"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          {/* PHONE */}
          <div className="audit-form-field">
            <label htmlFor="audit-phone">
              Phone Number <span>*</span>
            </label>

            <input
              id="audit-phone"
              name="phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={handleChange}
              autoComplete="tel"
              inputMode="tel"
              required
            />
          </div>

          {/* COMPANY */}
          <div className="audit-form-field">
            <label htmlFor="audit-company">
              Company / Brand <span>*</span>
            </label>

            <input
              id="audit-company"
              name="company"
              type="text"
              placeholder="Your company or brand"
              value={formData.company}
              onChange={handleChange}
              autoComplete="organization"
              required
            />
          </div>

          {/* URL */}
          <div className="audit-form-field audit-form-field-full">
            <label htmlFor="audit-url">
              {isWebsiteAudit
                ? "Website URL"
                : "Social Media Profile URL"}{" "}
              <span>*</span>
            </label>

            <input
              id="audit-url"
              name="auditUrl"
              type="url"
              placeholder={
                isWebsiteAudit
                  ? "https://yourwebsite.com"
                  : "https://instagram.com/yourbrand"
              }
              value={formData.auditUrl}
              onChange={handleChange}
              autoComplete="url"
              required
            />

            <span className="audit-field-hint">
              {isWebsiteAudit
                ? "Enter the website you want us to review."
                : "Enter the social profile you want us to review."}
            </span>
          </div>

          {/* SOCIAL PLATFORM */}
          {!isWebsiteAudit && (
            <div className="audit-form-field">
              <label htmlFor="audit-platform">
                Platform <span>*</span>
              </label>

              <select
                id="audit-platform"
                name="platform"
                value={formData.platform}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select platform
                </option>
                <option value="Instagram">
                  Instagram
                </option>
                <option value="Facebook">
                  Facebook
                </option>
                <option value="LinkedIn">
                  LinkedIn
                </option>
                <option value="YouTube">
                  YouTube
                </option>
                <option value="Multiple Platforms">
                  Multiple Platforms
                </option>
                <option value="Other">
                  Other
                </option>
              </select>
            </div>
          )}

          {/* GOAL */}
          <div
            className={`audit-form-field ${
              isWebsiteAudit
                ? "audit-form-field-full"
                : ""
            }`}
          >
            <label htmlFor="audit-goals">
              What would you like to improve?{" "}
              <span>*</span>
            </label>

            <select
              id="audit-goals"
              name="auditGoal"
              value={formData.auditGoal}
              onChange={handleChange}
              required
            >
              <option value="">
                Select what you need help with
              </option>

              {isWebsiteAudit ? (
                <>
                  <option value="Design & Visual Experience">
                    Design & Visual Experience
                  </option>
                  <option value="User Experience">
                    User Experience
                  </option>
                  <option value="SEO">
                    SEO
                  </option>
                  <option value="Performance">
                    Performance
                  </option>
                  <option value="Conversion & Enquiries">
                    Conversion & Enquiries
                  </option>
                  <option value="Overall Website">
                    Overall Website
                  </option>
                  <option value="Not Sure">
                    Not Sure
                  </option>
                </>
              ) : (
                <>
                  <option value="Content Strategy">
                    Content Strategy
                  </option>
                  <option value="Content Quality">
                    Content Quality
                  </option>
                  <option value="Engagement">
                    Engagement
                  </option>
                  <option value="Reach & Visibility">
                    Reach & Visibility
                  </option>
                  <option value="Brand Positioning">
                    Brand Positioning
                  </option>
                  <option value="Overall Social Presence">
                    Overall Social Presence
                  </option>
                  <option value="Not Sure">
                    Not Sure
                  </option>
                </>
              )}
            </select>
          </div>

          {/* MESSAGE */}
          <div className="audit-form-field audit-form-field-full">
            <label htmlFor="audit-message">
              Anything specific you want us to review?
              <span className="optional-label">
                {" "}
                Optional
              </span>
            </label>

            <textarea
              id="audit-message"
              name="message"
              rows={5}
              placeholder={
                isWebsiteAudit
                  ? "Tell us about any specific website issue, goal or concern..."
                  : "Tell us about any specific social media issue, goal or concern..."
              }
              value={formData.message}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div
            className="audit-form-error"
            role="alert"
          >
            {error}
          </div>
        )}

        {/* SUBMIT */}
        <button
          type="submit"
          className="audit-form-submit"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2
                size={18}
                className="audit-form-spinner"
              />
              Sending Request...
            </>
          ) : (
            <>
              {isWebsiteAudit
                ? "Get My Free Website Audit"
                : "Get My Free Social Audit"}

              <ArrowRight size={18} />
            </>
          )}
        </button>

        <p className="audit-form-note">
          We&apos;ll review the information you
          provide and get back to you with the
          next steps.
        </p>
      </div>
    </form>
  );
}