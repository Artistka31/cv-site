import React from "react";
import { useState } from "react";
import { motion as Motion } from "framer-motion";

export default function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <Motion.div
      key={project.title}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.5 }}
      whileHover={{ scale: 1.03, rotate: 0 }}
      className="bg-white/5 border border-white/10 hover:border-white/20 backdrop-blur-md rounded-2xl p-6 transition hover:shadow-[0_0_40px_rgba(139,92,246,0.35)]"
    >
      <h3 className="text-xl font-semibold">{project.title}</h3>
      <p className="text-sm text-white/50 mt-1">{project.subtitle}</p>

      <p
        className={`mt-4 text-white/70 text-sm transition-all duration-200 ${
          expanded ? "line-clamp-none" : "line-clamp-1"
        }`}
      >
        {project.description}
      </p>
      {project.description.length > 100 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-1 text-xs text-violet-300 hover:text-violet-400 block"
        >
          {expanded ? "Show Less" : "More..."}
        </button>
      )}

      {project.stack && (
        <div className="mt-4 text-xs text-white/40">
          {project.stack.join(" • ")}
        </div>
      )}

      <div className="flex flex-row mt-4 gap-4">
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            className="text-sm text-violet-400 hover:text-(--red)"
          >
            Live →
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            className="text-sm text-violet-400 hover:text-violet-300"
          >
            Demo Video →
          </a>
        )}
      </div>
    </Motion.div>
  );
}
