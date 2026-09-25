"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";

import ProjectInquiryModal from "./ProjectInquiryModal";
import "./ProjectInquiry.css";

type ProjectInquiryContextType = {
  openProjectForm: () => void;
  closeProjectForm: () => void;
};

const ProjectInquiryContext =
  createContext<ProjectInquiryContextType | null>(null);

export function ProjectInquiryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const openProjectForm = useCallback(() => {
    setOpen(true);
  }, []);

  const closeProjectForm = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <ProjectInquiryContext.Provider
      value={{
        openProjectForm,
        closeProjectForm,
      }}
    >
      {children}

      <ProjectInquiryModal
        open={open}
        onClose={closeProjectForm}
      />
    </ProjectInquiryContext.Provider>
  );
}

export function useProjectInquiry() {
  const context = useContext(ProjectInquiryContext);

  if (!context) {
    throw new Error(
      "useProjectInquiry must be used inside ProjectInquiryProvider"
    );
  }

  return context;
}