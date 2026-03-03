import React from "react";
import { motion as Motion } from "framer-motion";
import { PDFDownloadLink } from "@react-pdf/renderer";
import CVDocument from "./CVDocument";

export default function Hero({ data, content, lang }) {
  return (
    <section id="hero" className="min-h-screen flex px-6 lg:px-20 mx-auto">
      <div
        className="grid lg:grid-cols-2 gap-6 sm:gap-12 w-full mx-auto lg:[@media(min-height:900px)]:grid-cols-1
    lg:[@media(min-height:900px)]:grid-rows-[1fr_auto] lg:[@media(min-height:900px)]:gap-16"
      >
        {/* LEFT */}

        <div className="flex flex-col text-center lg:text-left justify-center pt-14 lg:pt-0 lg:[@media(min-height:900px)]:items-center">
          <Motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xl md:text-3xl lg:text-6xl items-center justify-center font-bold tracking-tight"
          >
            {data.name}
          </Motion.h1>

          <Motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-2 md:mt-4 text-lg md:text-xl lg:text-2xl text-(--lilac) font-medium mx-auto lg:mx-0 "
          >
            {data.role}
          </Motion.p>
          <p className="mt-3 text-white/50 text-sm">{data.city}</p>

          <Motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-2 md:mt-6 text-center lg:text-left lg:[@media(min-height:900px)]:text-center text-white/60"
          >
            {data.subtitle}
          </Motion.p>

          {/* CTA */}
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-4 md:mt-8 flex gap-4 justify-center lg:justify-start"
          >
            <a
              href="#projects"
              className="px-4 md:px-6 py-2 sm:py-3 rounded-xl bg-(--red)
          text-white font-medium hover:scale-105 transition"
            >
              {data.buttons.projects}
            </a>

            <PDFDownloadLink
              document={<CVDocument data={content[lang]} />}
              fileName={`Natalia_Kozlovska_CV_${lang}.pdf`}
              className="px-4 md:px-6 py-2 sm:py-3 rounded-xl border border-white/20 hover:border-white/40 transition"
            >
              {({ loading }) =>
                loading ? "Generating..." : data.buttons.download
              }
            </PDFDownloadLink>
          </Motion.div>

          {/* MINI CONTACTS */}
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-4 md:mt-8 flex gap-6 text-white/60 mx-auto lg:mx-0"
          >
            <a
              href="mailto:nataliviva31@gmail.com"
              className="hover:text-white transition"
            >
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/nataliia-kozlovska-73050b270/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              LinkedIn
            </a>
            <a
              href="https://t.me/nat_ka_art"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Telegram
            </a>
            <a
              href="https://www.instagram.com/natali_neno/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Instagram
            </a>
          </Motion.div>
        </div>

        {/* RIGHT */}
        <div className="flex items-end justify-center lg:[@media(min-height:900px)]:items-end">
          <Motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <img
              src="/photo_2-2.png"
              alt="NK"
              className=" w-52 sm:w-72 lg:w-80 xl:w-96 lg:[@media(min-height:900px)]:w-96"
            />
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
