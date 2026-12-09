'use client'

import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Menu, X } from "lucide-react";

// na mesma ordem das seções da página
const NAV = [
  { id: "index", pt: "Início", en: "Home" },
  { id: "skills", pt: "Tecnologias", en: "Skills" },
  { id: "experience", pt: "Experiência", en: "Experience" },
  { id: "education", pt: "Formação", en: "Education" },
  { id: "projects", pt: "Projetos", en: "Projects" },
  { id: "contact", pt: "Contato", en: "Contact" },
];

function Idioma({ className }) {
  const { lang, setLang } = useLanguage();
  return (
    <div className={`flex items-center gap-1.5 font-space text-[11px] tracking-widest ${className}`}>
      {["pt", "en"].map((l, i) => (
        <span key={l} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-white/20">/</span>}
          <button
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`cursor-pointer uppercase transition-colors ${lang === l ? "text-white" : "text-white/30 hover:text-white/60"}`}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}

const Blog = () => (
  <Link
    href="/quarto404"
    className="border border-white/40 px-4 py-2 font-space text-xs tracking-[0.1em] text-white uppercase hover:bg-white hover:text-black transition-colors"
  >
    Blog
  </Link>
);

export default function NavBar() {
  const { lang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [ativa, setAtiva] = useState("index");

  // marca no menu a seção que está na tela
  useEffect(() => {
    const vistas = new Map();
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => vistas.set(e.target.id, e.isIntersecting));
        const atual = NAV.find(({ id }) => vistas.get(id));
        if (atual) setAtiva(atual.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const ir = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 bg-gradient-to-b from-black/70 to-transparent backdrop-blur-sm">
      <div className="flex justify-between items-center md:justify-center">
        <Idioma className="hidden md:flex md:absolute md:left-6" />

        <div className="hidden md:flex gap-8">
          {NAV.map((item, i) => (
            <motion.button
              key={item.id}
              onClick={() => ir(item.id)}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              aria-current={ativa === item.id ? "true" : undefined}
              className={`relative py-2 font-space text-xs tracking-[0.1em] uppercase cursor-pointer transition-colors ${
                ativa === item.id ? "text-white" : "text-white/50 hover:text-white"
              }`}
            >
              {item[lang]}
              <span
                className={`absolute left-0 -bottom-0.5 h-[2px] bg-red-500 transition-all duration-300 ${
                  ativa === item.id ? "w-full" : "w-0"
                }`}
              />
            </motion.button>
          ))}
        </div>

        <div className="hidden md:block absolute right-6">
          <Blog />
        </div>

        <div className="md:hidden flex items-center w-full justify-between">
          <Idioma />
          <div className="flex items-center gap-5">
            <Blog />
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Menu"
              aria-expanded={isOpen}
              className="text-white hover:text-white/70 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-md border-b border-white/10 py-4"
        >
          <div className="flex flex-col gap-1 px-6">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => ir(item.id)}
                className={`py-2 font-space text-sm tracking-[0.1em] uppercase text-left border-l-2 pl-3 transition-colors ${
                  ativa === item.id ? "text-white border-red-500" : "text-white/60 border-transparent"
                }`}
              >
                {item[lang]}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
