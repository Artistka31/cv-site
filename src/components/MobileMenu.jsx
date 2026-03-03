import React from "react";
import { motion as Motion } from "framer-motion";
import { createPortal } from "react-dom";

export default function MobileMenu({ data, onClose }) {
  return createPortal(
    <>
      {/* Overlay */}
      <Motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 z-40"
      />

      {/* Drawer */}
      <Motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className="fixed top-0 right-0 h-full w-64 bg-(--bg) text-white z-50"
      >
        {/*   <button
          onClick={onClose}
          className="absolute top-4 right-8 text-2xl hover:opacity-70 transition"
        >
          ✕
        </button> */}

        <nav className="flex flex-col items-center mt-16 gap-6 px-6 text-lg">
          {data.map((link, i) => (
            <Motion.a
              key={link.id}
              href={`#${link.id}`}
              onClick={onClose}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 + 0.2, duration: 0.4 }}
              className="relative text-white hover:text-(--text) transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-(--text) after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </Motion.a>
          ))}
        </nav>
      </Motion.div>
    </>,
    document.body,
  );
}
