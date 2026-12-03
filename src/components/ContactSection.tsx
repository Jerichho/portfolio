import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="portfolio-section contact-section">
      <div>
        <SectionHeading id="contact-heading" title="Get in touch" />
        <a href="https://www.linkedin.com/in/jericho-guiang/" className="ink-link">Message me on LinkedIn</a>
      </div>
      <ContactForm />
    </section>
  );
}
