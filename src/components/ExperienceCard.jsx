/* import React from "react";

import { motion as Motion } from "framer-motion";

export default function ExperienceCard({ item, delay }) {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: delay * 0.07, duration: 0.5 }}
      whileHover={{ scale: 1.03, rotate: 0 }}
      className="bg-white/5 border border-white/10 hover:border-white/20 backdrop-blur-md rounded-2xl p-6 transition hover:shadow-[0_0_40px_rgba(139,92,246,0.35)] h-full"
    >
      <h3 className="text-xl font-semibold">{item.role}</h3>
      <p className="text-white/60">{item.period}</p>
      <div className="mt-3 text-white/70 leading-relaxed">
        {(Array.isArray(item.description)
          ? item.description
          : [item.description]
        ).map((line, idx) => (
          <p key={idx} className="mb-2">
            {line}
          </p>
        ))}
      </div>
    </Motion.div>
  );
}
 */
import React from "react";
import { motion as Motion } from "framer-motion";

export default function ExperienceCard({ item, delay, className = "" }) {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: delay * 0.07, duration: 0.5 }}
      whileHover={{ scale: 1.03, rotate: 0 }}
      className={`bg-white/5 border border-white/10 hover:border-white/20 backdrop-blur-md rounded-2xl p-6 transition hover:shadow-[0_0_40px_rgba(139,92,246,0.35)] h-full ${className}`}
    >
      <h3 className="text-xl font-semibold">{item.role}</h3>
      <p className="text-white/60">{item.period}</p>

      <div className="mt-3 text-white/70 leading-relaxed">
        {(Array.isArray(item.description)
          ? item.description
          : [item.description]
        ).map((line, idx) => (
          <p key={idx} className="mb-2">
            {line}
          </p>
        ))}
      </div>
    </Motion.div>
  );
}
