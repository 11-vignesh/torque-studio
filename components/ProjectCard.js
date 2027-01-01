import Image from "next/image";

export default function ProjectCard({ title, image, wide }) {
  return (
    <figure className={`group ${wide ? "md:col-span-2" : ""}`}>
      <div className="overflow-hidden rounded-xl border-b-4 border-accent">
        <Image src={image} alt={`${title} thumbnail`} width={600} height={400}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <figcaption className="mt-3 text-lg font-bold">{title}</figcaption>
    </figure>
  );
}
