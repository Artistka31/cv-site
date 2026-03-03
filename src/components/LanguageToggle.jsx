import React from "react";

export default function LanguageToggle({ lang, setLang }) {
  return (
    <div className="relative">
      <div
        className="relative flex bg-white/10 backdrop-blur-md 
                      rounded-full p-1 text-xs sm:text-sm"
      >
        <span
          className="absolute top-1 bottom-1 rounded-full 
                     bg-(--red) transition-all duration-300"
          style={{
            width: "50%",
            left: lang === "en" ? "4px" : "50%",
          }}
        />

        <button
          onClick={() => setLang("en")}
          className={`relative z-10 px-3 py-1 rounded-full
            ${lang === "en" ? "text-white" : "text-white/60"}`}
        >
          EN
        </button>

        <button
          onClick={() => setLang("ua")}
          className={`relative z-10 px-3 py-1 rounded-full
            ${lang === "ua" ? "text-white" : "text-white/60"}`}
        >
          UA
        </button>
      </div>
    </div>
  );
}
