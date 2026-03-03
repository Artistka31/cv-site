import React from "react";

import { motion as Motion } from "framer-motion";

export default function About({ data }) {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center py-16 px-6 md:px-20 text-center lg:text-left"
    >
      <div className="w-full">
        <div className="grid lg:grid-cols-2 gap-16 w-full lg:[@media(min-height:900px)]:grid-cols-1">
          {/* LEFT — TEXT */}
          <Motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 lg:mb-10">
              {data.title}
            </h2>
            <p className="text-lg lg:text-xl text-white/50 leading-snug italic border-l-4 border-(--red) pl-4 md:pl-6 mb-6">
              {data.quote}
            </p>

            <p className="text-white/70 leading-relaxed text-lg">{data.text}</p>
          </Motion.div>

          {/* RIGHT — HIGHLIGHTS */}
          <div className="grid gap-8">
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
                <h3 className="text-2xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm mt-1">{item.text}</p>
              </Motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
