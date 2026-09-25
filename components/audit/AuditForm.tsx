"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Loader2,
} from "lucide-react";

import "./AuditForm.css";

export default function AuditForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    firstname: "",
    email: "",
    phone: "",
    company: "",
    website: "",
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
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
          body: JSON.stringify(formData),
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

      router.replace("/audit/thank-you");
    } catch (error) {
      console.error(
        "Website audit submission error:",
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
      <div className="audit-form-grid">

        {/* Full Name */}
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

        {/* Email */}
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

        {/* Phone */}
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

        {/* Company */}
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

        {/* Website */}
        <div className="audit-form-field audit-form-field-full">
          <label htmlFor="audit-website">
            Website URL <span>*</span>
          </label>

          <input
            id="audit-website"
            name="website"
            type="url"
            placeholder="https://yourwebsite.com"
            value={formData.website}
            onChange={handleChange}
            autoComplete="url"
            required
          />
        </div>

      </div>

      {/* Error */}
      {error && (
        <div
          className="audit-form-error"
          role="alert"
        >
          {error}
        </div>
      )}

      {/* Submit */}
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

            Requesting Audit...
          </>
        ) : (
          <>
            Get My Free Audit
            <ArrowRight size={18} />
          </>
        )}
      </button>

      <p className="audit-form-note">
        We&apos;ll review your website and share the audit
        with you after submission.
      </p>
    </form>
  );
}