import React from "react";
import { motion as Motion } from "framer-motion";

export default function AdditionalInformation({ data }) {
  console.log("AdditionalInformation data:", data);
  if (!data) return null;

  return (
    <section
      id="additional"
      className="min-h-screen flex items-center py-16 px-6 md:px-20 text-center lg:text-left bg-white/5"
    >
      <div className="mx-auto w-full">
        <Motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-6 lg:mb-10"
        >
          {data.title}
        </Motion.h2>

        <div className="grid lg:grid-cols-3 gap-8 lg:[@media(min-height:900px)]:grid-cols-1">
          <Motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.07, duration: 0.5 }}
            whileHover={{ scale: 1.03, rotate: 0 }}
            className="lg:col-span-2 bg-white/5 border border-white/10 hover:border-white/20 backdrop-blur-md rounded-2xl p-6 transition hover:shadow-[0_0_40px_rgba(139,92,246,0.35)]"
          >
            <h2 className="text-3xl lg:text-4xl font-semibold mb-8">
              {data.languages.title}
            </h2>

            <div className="grid sm:grid-cols-2 gap-6">
              {data.languages.items.map((lang, index) => (
                <Motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07 }}
                  className="flex justify-between items-center border-b border-white/10 pb-3"
                >
                  <span className="font-medium">{lang.name}</span>
                  <span className="text-white/60 text-sm">{lang.level}</span>
                </Motion.div>
              ))}
            </div>
          </Motion.div>

          {/* Right column */}
          <div className="flex flex-col gap-8">
            {/* References */}
            <Motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.07, duration: 0.5 }}
              whileHover={{ scale: 1.03, rotate: 0 }}
              className="bg-white/5 border border-white/10 hover:border-white/20 backdrop-blur-md rounded-2xl p-6 transition hover:shadow-[0_0_40px_rgba(139,92,246,0.35)]"
            >
              <h3 className="text-xl font-semibold mb-6">
                {data.references.title}
              </h3>

              {data.references.items.map((ref, index) => (
                <Motion.a
                  key={index}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="block text-white/70 hover:text-white transition"
                >
                  {ref.name}
                </Motion.a>
              ))}
            </Motion.div>

            {/* Hobby */}
            <Motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.07, duration: 0.5 }}
              whileHover={{ scale: 1.03, rotate: 0 }}
              className="bg-white/5 border border-white/10 hover:border-white/20 backdrop-blur-md rounded-2xl p-6 transition hover:shadow-[0_0_40px_rgba(139,92,246,0.35)]"
            >
              <h3 className="text-xl font-semibold mb-6">{data.hobby.title}</h3>

              <div className="flex flex-wrap gap-3">
                {data.hobby.items.map((item, index) => (
                  <Motion.span
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="px-3 py-1 text-sm rounded-full bg-white/10 hover:bg-white/20"
                  >
                    {item}
                  </Motion.span>
                ))}
              </div>
            </Motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
