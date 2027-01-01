import { services } from "@/data/content";
import SectionHeading from "./SectionHeading";
import ServiceCard from "./ServiceCard";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-20">
      <SectionHeading title="What we do" text="Four services, one team, from first sketch to launch." />
      <div className="grid overflow-hidden rounded-[2.5rem] sm:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}
