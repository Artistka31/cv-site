import React from "react";
import ExperienceCard from "./ExperienceCard";

export default function Experience({ data }) {
  const leftColumn = data.items.filter((_, i) => i % 2 === 0);
  const rightColumn = data.items.filter((_, i) => i % 2 !== 0);
  return (
    <section
      id="experience"
      className="min-h-screen flex items-center py-16 px-6 md:px-20 text-center lg:text-left bg-white/5"
    >
      <div className="w-full">
        <h2 className="text-3xl lg:text-4xl font-bold mb-6 lg:mb-10">
          {data.title}
        </h2>
        <>
          {/* 📱 MOBILE */}
          <div className="flex flex-col gap-8 md:hidden">
            {data.items.map((item, i) => (
              <ExperienceCard key={i} item={item} delay={i} />
            ))}
          </div>

          {/* 🖥 DESKTOP */}
          <div className="hidden md:grid lg:grid-cols-2 gap-8 lg:[@media(min-height:900px)]:grid-cols-1">
            <div className="flex flex-col gap-8">
              {leftColumn.map((item, i) => (
                <ExperienceCard key={i} item={item} delay={i} />
              ))}
            </div>

            <div className="flex flex-col gap-8">
              {rightColumn.map((item, i) => (
                <ExperienceCard key={i} item={item} delay={i} />
              ))}
            </div>
          </div>
        </>
      </div>
    </section>
  );
}
