import ContactHero from "@/components/contact/ContactHero";
import ProjectInquiryForm from "@/components/contact/ProjectInquiryForm";
import ContactServices from "@/components/contact/ContactServices";

import "@/components/contact/ProjectInquiry.css";

export default function ContactPage() {
  return (
    <main>
      <ContactHero />

      <section className="contact-project-form-section">
        <div className="contact-project-form-container">
          <ProjectInquiryForm />
        </div>
      </section>

      <ContactServices />
    </main>
  );
}