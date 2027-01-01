import { projects } from "@/data/content";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";

export default function Portfolio() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-20">
      <SectionHeading title="On the showroom floor" text="Concept projects for the automotive world." />
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
