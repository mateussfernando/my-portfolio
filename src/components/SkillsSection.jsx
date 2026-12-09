'use client'

import { motion } from "motion/react";
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs,
  FaBootstrap, FaPython, FaGitAlt, FaGithub, FaDocker, FaLinux
} from "react-icons/fa";
import {
  SiTypescript, SiNextdotjs, SiTailwindcss, SiExpress,
  SiPostgresql, SiMongodb, SiSap, SiBruno, SiVercel
} from "react-icons/si";
import { TbBrandVscode, TbBrandAzure } from "react-icons/tb";
import { useLanguage } from "@/context/LanguageContext";

const TITLE = { pt: "Tecnologias e Ferramentas usadas", en: "Technologies & Tools used" };

// a pilha, de cima (interface) para baixo (infra)
const LAYERS = [
  {
    name: { pt: "Interface", en: "Interface" },
    color: "#ef4444",
    tools: [
      { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Bootstrap", icon: FaBootstrap, color: "#7952B3" },
    ],
  },
  {
    name: { pt: "Front-end", en: "Front-end" },
    color: "#d946ef",
    tools: [
      { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "React", icon: FaReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
    ],
  },
  {
    name: { pt: "Back-end", en: "Back-end" },
    color: "#8b5cf6",
    tools: [
      { name: "Node.js", icon: FaNodeJs, color: "#5FA04E" },
      { name: "Express", icon: SiExpress, color: "#FFFFFF" },
      { name: "Python", icon: FaPython, color: "#3776AB" },
      { name: "SAP ABAP", icon: SiSap, color: "#0FAAFF" },
    ],
  },
  {
    name: { pt: "Dados", en: "Data" },
    color: "#3b82f6",
    tools: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    ],
  },
  {
    name: { pt: "Infra e ferramentas", en: "Infra & tools" },
    color: "#22c55e",
    tools: [
      { name: "Git", icon: FaGitAlt, color: "#F05032" },
      { name: "GitHub", icon: FaGithub, color: "#FFFFFF" },
      { name: "Docker", icon: FaDocker, color: "#2496ED" },
      { name: "Linux", icon: FaLinux, color: "#FCC624" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Azure", icon: TbBrandAzure, color: "#0078D4" },
      { name: "VS Code", icon: TbBrandVscode, color: "#007ACC" },
      { name: "Bruno", icon: SiBruno, color: "#F4AA41" },
    ],
  },
];

export default function SkillsSection() {
  const { lang } = useLanguage();

  return (
    <section id="skills" className="relative max-w-7xl mx-auto px-6 py-32 space-y-12">
      <header className="space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">{TITLE[lang]}</h2>
      </header>

      <div className="relative">
        {/* barramento que liga as camadas */}
        <div className="absolute left-[7px] top-4 bottom-4 w-px bg-gradient-to-b from-red-500 via-violet-500 to-green-500 opacity-50 hidden md:block" />

        <div className="space-y-3">
          {LAYERS.map((layer, i) => (
            <motion.div
              key={layer.name.en}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              viewport={{ once: true }}
              className="group relative md:pl-8"
            >
              <span
                className="absolute left-0 top-1/2 -translate-y-1/2 w-[15px] h-[15px] border-2 bg-black hidden md:block"
                style={{ borderColor: layer.color }}
              />
              <div
                className="grid md:grid-cols-[200px_1fr] gap-5 border border-white/10 bg-white/[0.02] backdrop-blur-[10px] p-5 transition-colors duration-300 group-hover:bg-white/[0.04] group-hover:border-white/20"
                style={{ boxShadow: `inset 3px 0 0 ${layer.color}` }}
              >
                <div className="flex md:flex-col items-baseline md:items-start md:justify-center gap-3 md:gap-1 pl-2">
                  <span className="font-space text-[11px] tracking-[0.3em]" style={{ color: layer.color }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-bold text-white uppercase tracking-tight">{layer.name[lang]}</h3>
                </div>

                <ul className="grid grid-cols-4 sm:flex sm:flex-wrap gap-2">
                  {layer.tools.map(({ name, icon: Icon, color }) => (
                    <li
                      key={name}
                      className="aspect-square sm:aspect-auto sm:w-[88px] sm:h-[80px] flex flex-col items-center justify-center gap-2 border border-white/10 bg-black/40 transition-colors duration-200 hover:bg-white/[0.06]"
                      onMouseEnter={(e) => (e.currentTarget.style.borderColor = color)}
                      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "")}
                    >
                      <Icon size={24} style={{ color }} />
                      <span className="font-space text-[9px] tracking-wider uppercase text-white/70 text-center leading-tight px-1">{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
