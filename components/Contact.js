import SectionHeading from "./SectionHeading";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-2xl scroll-mt-16 px-6 py-20">
      <SectionHeading title="Start a project" text="Tell us what you want to build." />
      <ContactForm />
    </section>
  );
}
