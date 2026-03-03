import React from "react";
import "./App.css";
import { useState } from "react";
import { content } from "./data/content";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import LanguageToggle from "./components/LanguageToggle";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Navbar from "./components/Navbar";
import Education from "./components/Education";
import AdditionalInformation from "./components/AdditionalInformation";
import About from "./components/About";

export default function App() {
  const [lang, setLang] = useState("en");

  return (
    <>
      <Navbar data={content[lang].navbar} lang={lang} setLang={setLang} />
      <Hero data={content[lang].hero} content={content} lang={lang} />
      <Skills data={content[lang].skills} />
      <Projects data={content[lang].projects} />
      <Experience data={content[lang].experience} />
      <Education data={content[lang].education} />
      <AdditionalInformation data={content[lang].additional} />
      <About data={content[lang].about} />
    </>
  );
}
