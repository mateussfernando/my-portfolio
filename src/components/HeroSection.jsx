'use client'

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";

const T = {
  role: { pt: "desenvolvedor web", en: "web developer" },
  desc: {
    pt: "Analista e Desenvolvedor de Sistemas, com foco em Desenvolvimento Web, focado em criar soluções tecnológicas que resolvem problemas reais.",
    en: "Systems Analyst and Developer focused on Web Development, building technological solutions that solve real problems."
  },
  projects: { pt: "Ver projetos", en: "See projects" },
  blog: { pt: "Ler o blog", en: "Read the blog" },
};

const WHOAMI = [
  { k: { pt: "nome", en: "name" }, v: { pt: "Mateus Fernando", en: "Mateus Fernando" } },
  { k: { pt: "cargo", en: "role" }, v: { pt: "Desenvolvedor Web · Jogga", en: "Web Developer · Jogga" } },
  { k: { pt: "local", en: "based" }, v: { pt: "Recife, PE", en: "Recife, Brazil" } },
  { k: { pt: "stack", en: "stack" }, v: { pt: "Next.js · Node.js · PostgreSQL", en: "Next.js · Node.js · PostgreSQL" } },
];

// o cargo vai sendo digitado, como num terminal
function Digitando({ texto }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= texto.length) clearInterval(t);
    }, 70);
    return () => clearInterval(t);
  }, [texto]);
  return (
    <>
      {texto.slice(0, n)}
      <span className="inline-block w-[0.6em] h-[1em] -mb-[0.12em] ml-1 bg-green-400 animate-pulse" />
    </>
  );
}

export default function HeroSection({ scale, opacity }) {
  const { lang } = useLanguage();

  return (
    <section
      id="index"
      className="relative min-h-screen flex items-center px-6 pt-28 pb-24 overflow-hidden max-w-7xl mx-auto"
    >
      <motion.div
        style={{ scale, opacity }}
        className="grid lg:grid-cols-[minmax(0,520px)_auto] lg:justify-center items-center gap-14 lg:gap-28 xl:gap-36 z-10 w-full"
      >
        {/* Texto */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
          className="space-y-7"
        >
          <motion.h1
            variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
            className="text-[clamp(2.6rem,5.4vw,4.75rem)] font-bold tracking-tighter uppercase leading-[0.86]"
          >
            <span className="block text-white">Mateus</span>
            <span className="block bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              Fernando
            </span>
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
            className="font-space text-base md:text-lg tracking-wide text-white/90"
          >
            <span className="text-green-400">&gt;</span> <Digitando key={lang} texto={T.role[lang]} />
          </motion.p>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
            className="text-sm md:text-base text-white/50 leading-relaxed max-w-[480px]"
          >
            {T.desc[lang]}
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
            className="flex flex-wrap gap-3"
          >
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-red-500 text-white font-space text-xs font-bold tracking-widest px-7 py-4 uppercase hover:bg-red-600 transition-colors cursor-pointer shadow-[0_10px_30px_rgba(239,68,68,0.25)]"
            >
              {T.projects[lang]}
            </button>
            <Link
              href="/quarto404"
              className="border border-white/30 text-white font-space text-xs font-bold tracking-widest px-7 py-4 uppercase hover:bg-white hover:text-black transition-colors"
            >
              {T.blog[lang]}
            </Link>
          </motion.div>
        </motion.div>

        {/* Foto na moldura em degradê, com o whoami por cima */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative justify-self-start lg:justify-self-auto"
        >
          <div className="absolute -inset-6 bg-gradient-to-br from-red-500/25 via-purple-500/20 to-blue-500/25 blur-3xl" />
          <div className="relative p-[6px] bg-gradient-to-br from-red-500 via-purple-500 to-blue-500 shadow-[0_0_60px_rgba(168,85,247,0.25)]">
            <img
              src="/profile-img.jpg"
              alt="Mateus Fernando"
              className="block w-[220px] h-[220px] md:w-[300px] md:h-[300px] lg:w-[340px] lg:h-[340px] object-cover"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="relative lg:absolute lg:-left-20 lg:-bottom-10 mt-4 lg:mt-0 w-[300px] max-w-full border border-white/15 bg-black/85 backdrop-blur-md font-space text-[11px] leading-6"
          >
            <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10">
              <span className="w-2 h-2 bg-red-500" />
              <span className="w-2 h-2 bg-yellow-400" />
              <span className="w-2 h-2 bg-green-400" />
            </div>
            <div className="px-4 py-3">
              <p><span className="text-green-400">$</span> <span className="text-white/90">whoami</span></p>
              {WHOAMI.map(({ k, v }) => (
                <p key={k.en} className="grid grid-cols-[56px_1fr]">
                  <span className="text-yellow-400/90">{k[lang]}</span>
                  <span className="text-white/75">{v[lang]}</span>
                </p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 opacity-30"
      >
        <span className="font-space text-[10px] tracking-widest uppercase text-white/50">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  )
}
