import React, { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import MobileMenu from "./MobileMenu";
import LanguageToggle from "./LanguageToggle";

export default function Navbar({ data, lang, setLang }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <nav className="fixed h-14 top-0 left-0 w-full backdrop-blur-md bg-black/40 z-50">
        <div className="xl:mx-auto px-6 h-full flex items-center justify-center relative">
          {/* LEFT (mobile burger) */}
          <div className="md:hidden absolute left-6">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white text-2xl"
              aria-label="Toggle menu"
            >
              {isOpen ? "✕" : "☰"}
            </button>
          </div>

          {/* CENTER (desktop nav) */}
          <div className="hidden md:flex gap-4 lg:gap-8 text-white/80">
            {data.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="relative group transition"
              >
                {link.label}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-(--red) transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* RIGHT (language toggle) */}
          <div className="absolute right-6 flex items-center">
            <LanguageToggle lang={lang} setLang={setLang} />
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence mode="wait">
        {isOpen && <MobileMenu data={data} onClose={() => setIsOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
