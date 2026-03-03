import React from "react";
import ProjectCard from "./ProjectCard";

export default function Projects({ data }) {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center py-16 px-6 md:px-20 text-center lg:text-left"
    >
      <div className="w-full">
        <h2 className="text-3xl lg:text-4xl font-bold mb-6 lg:mb-10">
          {data.title}
        </h2>

        <div className="grid lg:grid-cols-2 gap-8 lg:[@media(min-height:900px)]:grid-cols-1">
          {data.items.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
