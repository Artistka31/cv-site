import React from "react";
import { motion as Motion } from "framer-motion";

export default function Skills({ data }) {
  if (!data) return null;

  return (
    <section
      id="skills"
      className="min-h-screen flex items-center py-16 px-6 md:px-20 text-center lg:text-left bg-white/5"
    >
      <div className="w-full">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 lg:mb-10">
          {data.title}
        </h2>

        <div className="grid lg:grid-cols-2 gap-8 text-white/70 lg:[@media(min-height:900px)]:grid-cols-1">
          {data.items.map((item, i) => (
            <Motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              whileHover={{ scale: 1.03, rotate: 0 }}
              className="bg-white/5 border border-white/10 hover:border-white/20 backdrop-blur-md rounded-2xl p-6 transition hover:shadow-[0_0_40px_rgba(139,92,246,0.35)]"
            >
              <div
                key={i}
                /*  className="p-4 border border-white/20  bg-white/5 rounded-xl hover:scale-105 transition" */
              >
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="mt-2 text-sm">{item.items.join(", ")}</p>
              </div>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
