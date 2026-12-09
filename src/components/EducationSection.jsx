'use client'

import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";

export const TITLE = { pt: "Formação", en: "Education" };

export const FORMATION = [
  {
    institution: "Faculdade Senac",
    start: 2024,
    end: 2026,
    kind: "graduacao",
    degree: { pt: "Análise e Desenvolvimento de Sistemas", en: "Systems Analysis and Development" },
    period: "2024 – 2026",
    description: {
      pt: "Graduação com foco em desenvolvimento de sistemas, engenharia de software e soluções tecnológicas aplicadas.",
      en: "Degree focused on systems development, software engineering and applied technological solutions."
    }
  },
  {
    institution: "Escola Estadual Cícero Dias",
    start: 2021,
    end: 2023,
    kind: "tecnico",
    degree: { pt: "Técnico em Programação de Jogos Digitais", en: "Technical Degree in Digital Game Programming" },
    period: "2021 – 2023",
    description: {
      pt: "Formação técnica em lógica de programação, desenvolvimento de jogos e fundamentos de computação.",
      en: "Technical education in programming logic, game development and computing fundamentals."
    }
  },
  {
    institution: "Deloitte Recife",
    start: 2025,
    end: 2025,
    kind: "curso",
    months: 0.5,
    degree: { pt: "Bootcamp Presencial SAP – ABAP", en: "In-person SAP – ABAP Bootcamp" },
    period: "2025",
    description: {
      pt: "Bootcamp intensivo de 2 semanas com foco em programação ABAP e processos SAP em ambiente corporativo.",
      en: "Intensive 2-week bootcamp focused on ABAP programming and SAP processes in a corporate environment."
    }
  },
  {
    institution: "Softex Pernambuco",
    start: 2025,
    end: 2025,
    kind: "curso",
    months: 3,
    degree: { pt: "Bolsa Futuro Digital – Back End (TypeScript, Node.js)", en: "Futuro Digital Scholarship – Back End (TypeScript, Node.js)" },
    period: "2025",
    description: {
      pt: "Formação de 3 meses em desenvolvimento back end com TypeScript e Node.js aplicados a projetos reais.",
      en: "3-month program in back end development with TypeScript and Node.js applied to real projects."
    }
  },
  {
    institution: "Cesar School",
    start: 2024,
    end: 2024,
    kind: "curso",
    months: 3,
    degree: { pt: "Formação Acelerada em TechDesign (FAST) – Front End", en: "Accelerated TechDesign Program (FAST) – Front End" },
    period: "2024",
    description: {
      pt: "Programa de 3 meses com foco em desenvolvimento front end, design de interfaces e metodologias ágeis.",
      en: "3-month program focused on front end development, interface design and agile methodologies."
    }
  },
  {
    institution: "Softex Pernambuco",
    start: 2024,
    end: 2024,
    kind: "curso",
    months: 6,
    degree: { pt: "Formação Acelerada Softex Fap – Front End", en: "Softex Fap Accelerated Program – Front End" },
    period: "2024",
    description: {
      pt: "Formação de 6 meses em desenvolvimento front end com React, Next.js e Tailwind CSS.",
      en: "6-month program in front end development with React, Next.js and Tailwind CSS."
    }
  }
];

const KIND = {
  graduacao: { pt: "Graduação", en: "Degree", bar: "linear-gradient(90deg,#ef4444,#a855f7)" },
  tecnico: { pt: "Técnico", en: "Technical", bar: "linear-gradient(90deg,#a855f7,#3b82f6)" },
};

function duracao(m, lang) {
  if (m < 1) return lang === "pt" ? "2 semanas" : "2 weeks";
  return lang === "pt" ? `${m} meses` : `${m} months`;
}

// graduação e técnico em destaque; os cursos numa tabela, do mais recente para o mais antigo
const PRINCIPAIS = FORMATION.filter((f) => f.kind !== "curso");
const CURSOS = FORMATION.filter((f) => f.kind === "curso").sort((a, b) => b.start - a.start || a.months - b.months);

export default function EducationSection() {
  const { lang } = useLanguage();
  const pt = lang === "pt";

  return (
    <section id="education" className="relative max-w-7xl mx-auto px-6 py-32 space-y-12">
      <header className="space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">{TITLE[lang]}</h2>
      </header>

      <div className="grid md:grid-cols-2 gap-4">
        {PRINCIPAIS.map((f, i) => (
          <motion.article
            key={f.degree.en}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            className="relative border border-white/10 bg-white/[0.02] backdrop-blur-[10px] p-6 md:p-8 space-y-4"
          >
            <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: KIND[f.kind].bar }} />
            <div className="flex items-center justify-between gap-4">
              <span className="font-space text-[10px] tracking-[0.4em] uppercase text-white/50">{KIND[f.kind][lang]}</span>
              <span className="font-space text-[11px] text-white/40">{f.period}</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight leading-tight text-white">{f.degree[lang]}</h3>
            <p className="font-space text-[11px] tracking-wider uppercase text-white/55">{f.institution}</p>
            <p className="text-sm text-white/45 font-light leading-relaxed">{f.description[lang]}</p>
          </motion.article>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        viewport={{ once: true }}
        className="border border-white/10 bg-white/[0.02] backdrop-blur-[10px]"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <span className="font-space text-[10px] tracking-[0.4em] uppercase text-cyan-300/90">{pt ? "Cursos complementares" : "Additional courses"}</span>
          <span className="font-space text-[10px] text-white/45 border border-white/15 px-1.5 py-0.5">{CURSOS.length}</span>
        </div>
        <div className="hidden md:grid grid-cols-[1fr_190px_120px_56px] gap-6 px-5 py-2.5 border-b border-white/[0.06] font-space text-[9px] tracking-widest uppercase text-white/30">
          <span>{pt ? "Curso" : "Course"}</span>
          <span>{pt ? "Instituição" : "Institution"}</span>
          <span>{pt ? "Duração" : "Length"}</span>
          <span className="text-right">{pt ? "Ano" : "Year"}</span>
        </div>
        {CURSOS.map((c) => (
          <div
            key={c.degree.en}
            className="grid md:grid-cols-[1fr_190px_120px_56px] md:items-center gap-x-6 gap-y-2 px-5 py-4 border-b border-white/[0.06] last:border-0 transition-colors hover:bg-white/[0.03]"
          >
            <div className="min-w-0">
              <p className="text-[15px] text-white/90 leading-snug">{c.degree[lang]}</p>
              <p className="text-xs text-white/35 font-light leading-relaxed mt-1">{c.description[lang]}</p>
            </div>
            <span className="hidden md:block font-space text-[11px] text-white/55">{c.institution}</span>
            <span className="hidden md:block">
              <span className="inline-block font-space text-[10px] tracking-wider uppercase text-cyan-300 border border-cyan-400/40 px-2 py-1">{duracao(c.months, lang)}</span>
            </span>
            <span className="hidden md:block font-space text-[11px] text-white/40 text-right">{c.period}</span>
            {/* no celular, duração, instituição e ano numa linha só */}
            <div className="md:hidden flex flex-wrap items-center gap-2 font-space text-[10px] text-white/50">
              <span className="text-cyan-300 border border-cyan-400/40 px-2 py-1 uppercase tracking-wider">{duracao(c.months, lang)}</span>
              <span>{c.institution} · {c.period}</span>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
