import React from "react";
import { motion as Motion } from "framer-motion";

export default function Education({ data }) {
  return (
    <section
      id="education"
      className="min-h-screen flex items-center py-16 px-6 md:px-20 text-center lg:text-left"
    >
      <div className="w-full">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 lg:mb-10">
          {data.title}
        </h2>

        <div className="grid lg:grid-cols-2 gap-8 lg:[@media(min-height:900px)]:grid-cols-1">
          {data.items.map((item, index) => (
            <Motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07, duration: 0.5 }}
              whileHover={{ scale: 1.03, rotate: 0 }}
              className="bg-white/5 border border-white/10 hover:border-white/20 backdrop-blur-md rounded-2xl p-6 transition hover:shadow-[0_0_40px_rgba(139,92,246,0.35)]"
            >
              {/* subtle glow accent */}
              <div
                className="absolute inset-0 rounded-2xl 
            bg-linear-to-br 
            from-(--red)/10 
            to-transparent 
            opacity-0 hover:opacity-100 
            transition duration-300 pointer-events-none"
              ></div>

              <h3 className="text-lg font-semibold text-white">{item.title}</h3>

              {item.subtitle && (
                <p className="text-white/60 mt-2 text-sm leading-relaxed">
                  {item.subtitle}
                </p>
              )}

              <span className="block mt-4 text-sm text-white/40">
                {item.period}
              </span>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
