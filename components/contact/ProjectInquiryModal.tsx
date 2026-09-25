"use client";

import { useEffect } from "react";

import ProjectInquiryForm from "./ProjectInquiryForm";

type ProjectInquiryModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function ProjectInquiryModal({
  open,
  onClose,
}: ProjectInquiryModalProps) {
  useEffect(() => {
    if (!open) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener(
      "keydown",
      handleEscape
    );

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );

      document.body.style.overflow =
        previousOverflow;
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="project-inquiry-modal-backdrop"
      onMouseDown={(event) => {
        if (
          event.target === event.currentTarget
        ) {
          onClose();
        }
      }}
    >
      <div
        className="project-inquiry-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-inquiry-title"
      >
        <button
          type="button"
          className="project-inquiry-modal-close"
          onClick={onClose}
          aria-label="Close project inquiry form"
        >
          ×
        </button>

        <ProjectInquiryForm
          onSuccess={onClose}
        />
      </div>
    </div>
  );
}