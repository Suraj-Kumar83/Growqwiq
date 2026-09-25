"use client";

import { ArrowRight } from "lucide-react";

import {
  useProjectInquiry,
} from "./ProjectInquiryProvider";

type StartProjectButtonProps = {
  children?: React.ReactNode;
  className?: string;
};

export default function StartProjectButton({
  children = "Start a Project",
  className = "",
}: StartProjectButtonProps) {
  const {
    openProjectForm,
  } = useProjectInquiry();

  return (
    <button
      type="button"
      className={className}
      onClick={openProjectForm}
    >
      <span>{children}</span>

      <ArrowRight size={17} />
    </button>
  );
}