"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Loader2,
} from "lucide-react";

type ProjectInquiryFormProps = {
  onSuccess?: () => void;
  compact?: boolean;
};

export default function ProjectInquiryForm({
  onSuccess,
  compact = false,
}: ProjectInquiryFormProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Remove previous error when user starts editing again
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
      "/api/hubspot/submit",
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

    console.log(
      "HubSpot response:",
      response.status,
      data
    );

    if (!response.ok) {
      throw new Error(
        data?.message ||
          "Unable to submit your enquiry. Please try again."
      );
    }

    /*
     * HubSpot accepted the submission.
     */

    console.log(
      "Project enquiry submitted successfully."
    );

    /*
     * Close the modal.
     */

    onSuccess?.();

    /*
     * Redirect to Thank You page.
     */

    router.replace("/thank-you");

  } catch (error) {
    console.error(
      "Project inquiry submission error:",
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
      className={`project-inquiry-form ${
        compact ? "project-inquiry-form-compact" : ""
      }`}
      onSubmit={handleSubmit}
    >
      {/* =========================
          INTRO
      ========================== */}

      <div className="project-form-intro">
        <span className="project-form-eyebrow">
          START A PROJECT
        </span>

        <h2>Tell us what you&apos;re building.</h2>

        <p>
          Share a few details about your project and we&apos;ll get
          back to you with the next steps.
        </p>
      </div>

      {/* =========================
          FORM FIELDS
      ========================== */}

      <div className="project-form-grid">

        {/* First Name */}
        <div className="project-form-field">
          <label htmlFor="firstname">
            First Name <span>*</span>
          </label>

          <input
            id="firstname"
            name="firstname"
            type="text"
            placeholder="Your first name"
            value={formData.firstname}
            onChange={handleChange}
            autoComplete="given-name"
            required
          />
        </div>

        {/* Last Name */}
        <div className="project-form-field">
          <label htmlFor="lastname">
            Last Name
          </label>

          <input
            id="lastname"
            name="lastname"
            type="text"
            placeholder="Your last name"
            value={formData.lastname}
            onChange={handleChange}
            autoComplete="family-name"
          />
        </div>

        {/* Email */}
        <div className="project-form-field">
          <label htmlFor="email">
            Email Address <span>*</span>
          </label>

          <input
            id="email"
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
        <div className="project-form-field">
          <label htmlFor="phone">
            Phone Number <span>*</span>
          </label>

          <input
            id="phone"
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
        <div className="project-form-field project-form-field-full">
          <label htmlFor="company">
            Company / Brand
          </label>

          <input
            id="company"
            name="company"
            type="text"
            placeholder="Your company or brand name"
            value={formData.company}
            onChange={handleChange}
            autoComplete="organization"
          />
        </div>

        {/* Service */}
        <div className="project-form-field">
          <label htmlFor="service">
            What do you need? <span>*</span>
          </label>

          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
          >
            <option value="">
              Select a service
            </option>

            <option value="Website Design & Development">
              Website Design & Development
            </option>

            <option value="Website Maintenance">
              Website Maintenance
            </option>

            <option value="SEO">
              SEO
            </option>

            <option value="Social Media Management">
              Social Media Management
            </option>

            <option value="E-commerce">
              E-commerce
            </option>

            <option value="Multiple Services">
              Multiple Services
            </option>

            <option value="Other">
              Other
            </option>
          </select>
        </div>

        {/* Budget */}
        <div className="project-form-field">
          <label htmlFor="budget">
            Estimated Budget
          </label>

          <select
            id="budget"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
          >
            <option value="">
              Select budget
            </option>

            <option value="Under ₹30,000">
              Under ₹30,000
            </option>

            <option value="₹30,000 – ₹50,000">
              ₹30,000 – ₹50,000
            </option>

            <option value="₹50,000 – ₹1,00,000">
              ₹50,000 – ₹1,00,000
            </option>

            <option value="₹1,00,000 – ₹2,00,000">
              ₹1,00,000 – ₹2,00,000
            </option>

            <option value="₹2,00,000+">
              ₹2,00,000+
            </option>

            <option value="Not sure yet">
              Not sure yet
            </option>
          </select>
        </div>

        {/* Message */}
        <div className="project-form-field project-form-field-full">
          <label htmlFor="message">
            Tell us about your project <span>*</span>
          </label>

          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Tell us about your business, project, goals or what you'd like us to help with..."
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      {/* =========================
          ERROR
      ========================== */}

      {error && (
        <div
          className="project-form-error"
          role="alert"
        >
          {error}
        </div>
      )}

      {/* =========================
          SUBMIT
      ========================== */}

      <button
        type="submit"
        className="project-form-submit"
        disabled={loading}
        aria-disabled={loading}
      >
        {loading ? (
          <>
            <Loader2
              size={18}
              className="project-form-spinner"
            />

            Sending...
          </>
        ) : (
          <>
            Send Project Inquiry

            <ArrowRight size={18} />
          </>
        )}
      </button>

      {/* =========================
          NOTE
      ========================== */}

      <p className="project-form-note">
        By submitting this form, you agree to be contacted regarding
        your project inquiry.
      </p>
    </form>
  );
}