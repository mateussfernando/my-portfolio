'use client'

import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";

export const TITLE = { pt: "Experiência", en: "Experience" };

export const EXPERIENCES = [
  {
    role: { pt: 'Desenvolvedor Web', en: 'Web Developer' },
    company: 'Jogga Digital Performance',
    period: '2025 — Presente',
    tag: { pt: 'Full Stack', en: 'Full Stack' },
    current: true,
    bullets: {
      pt: [
        'Desenvolvimento, teste e integração de landing pages e CRMs personalizados com JavaScript e Next.js.',
        'Consumo e criação de APIs RESTful.',
        'Modelagem e operação de bancos de dados PostgreSQL.',
        'Manutenção e implementação de novas funcionalidades em aplicações web com Node.js.',
        'Versionamento de código e revisões no GitHub.',
      ],
      en: [
        'Development, testing and integration of landing pages and custom CRMs with JavaScript and Next.js.',
        'Consumption and creation of RESTful APIs.',
        'Modeling and operation of PostgreSQL databases.',
        'Maintenance and implementation of new features in web applications with Node.js.',
        'Code versioning and reviews on GitHub.',
      ],
    },
  },
  {
    role: {
      pt: 'Residência Tecnológica - SAP MM Delloite',
      en: 'Technology Residency - SAP MM Delloite',
    },
    company: 'Porto Digital',
    period: '2024 — 2026',
    tag: { pt: 'SAP MM · Deloitte', en: 'SAP MM · Deloitte' },
    current: false,
    bullets: {
      pt: [
        'Vivência prática no módulo de Materiais (SAP MM) em ambiente corporativo de grande porte.',
        'Atuação em todo o ciclo de compras: requisição, pedido, MIGO e MIRO.',
        'Compreensão sólida dos fluxos de compras, gestão de estoque e processos logísticos integrados.',
      ],
      en: [
        'Hands-on experience with the Materials module (SAP MM) in a large-scale corporate environment.',
        'Involvement in the full procurement cycle: requisition, purchase order, MIGO and MIRO.',
        'Solid understanding of procurement flows, inventory management and integrated logistics processes.',
      ],
    },
  },
  {
    role: {
      pt: 'Residência Tecnológica - Testes de Qualidade (QA)',
      en: 'Technology Residency - Quality Assurance (QA)',
    },
    company: 'CESAR School',
    period: '2024',
    tag: { pt: 'Projeto Prático', en: 'Practical Project' },
    current: false,
    bullets: {
      pt: [
        'Aplicação de testes funcionais e não funcionais em projeto prático.',
        'Documentação de bugs e elaboração de casos de teste.',
        'Uso de boas práticas de QA ao longo do ciclo de desenvolvimento.',
      ],
      en: [
        'Application of functional and non-functional testing in a practical project.',
        'Bug documentation and test case design.',
        'Use of QA best practices throughout the development cycle.',
      ],
    },
  },
]

const ACCENT = ["#ef4444", "#8b5cf6", "#3b82f6"];

// quadro kanban: o trabalho atual em "Fazendo", os anteriores em "Feito"
export default function ExperienceSection() {
  const { lang } = useLanguage();
  const pt = lang === "pt";
  const items = EXPERIENCES.map((e, i) => [e, i]);
  const cols = [
    { id: "todo", name: pt ? "A fazer" : "To do", color: "rgba(255,255,255,0.3)", order: "order-3 md:order-1", items: [] },
    { id: "doing", name: pt ? "Fazendo" : "Doing", color: "#ef4444", order: "order-1 md:order-2", items: items.filter(([e]) => e.current) },
    { id: "done", name: pt ? "Feito" : "Done", color: "#22c55e", order: "order-2 md:order-3", items: items.filter(([e]) => !e.current) },
  ];

  return (
    <section id="experience" className="relative max-w-7xl mx-auto px-6 py-32 space-y-12">
      <header className="space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">{TITLE[lang]}</h2>
      </header>

      <div className="grid md:grid-cols-3 gap-4 items-start">
        {cols.map((col, ci) => (
          <motion.div
            key={col.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: ci * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            className={`${col.order} border border-white/10 bg-white/[0.02] backdrop-blur-[10px] p-3 space-y-3`}
          >
            <div className="flex items-center justify-between px-1 pb-3 border-b-2" style={{ borderColor: col.color }}>
              <span className="font-space text-[11px] tracking-[0.3em] uppercase text-white/85">{col.name}</span>
              <span className="font-space text-[10px] text-white/45 border border-white/15 px-1.5 py-0.5">{col.id === "todo" ? "?" : col.items.length}</span>
            </div>

            {col.id === "todo" && (
              <div className="border border-dashed border-white/20 p-5 space-y-3">
                <p className="text-lg font-bold uppercase tracking-tight text-white">{pt ? "Novo projeto?" : "New project?"}</p>
                <p className="text-sm text-white/45 font-light leading-relaxed">
                  {pt ? "Tem uma ideia ou uma vaga? Esse card pode ser seu." : "Got an idea or an opening? This card could be yours."}
                </p>
                <button
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="font-space text-[10px] tracking-widest uppercase px-4 py-2.5 border border-white/25 text-white/80 hover:bg-white hover:text-black transition-colors cursor-pointer"
                >
                  {pt ? "Falar comigo →" : "Get in touch →"}
                </button>
              </div>
            )}

            {col.items.map(([e, i]) => (
              <article key={e.company} className="border border-white/10 bg-black/60 p-4 space-y-3 transition-colors hover:border-white/25">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-space text-[10px] tracking-widest uppercase text-white/35">MF-{String(EXPERIENCES.length - i).padStart(2, "0")}</span>
                  <span className="font-space text-[9px] tracking-widest uppercase px-2 py-1 border" style={{ borderColor: ACCENT[i], color: ACCENT[i] }}>
                    {e.tag[lang]}
                  </span>
                </div>
                <h3 className="text-lg font-bold uppercase tracking-tight text-white leading-snug">{e.role[lang]}</h3>
                <p className="font-space text-[11px] tracking-wider uppercase text-white/50">{e.company}</p>
                <ul className="space-y-1.5">
                  {e.bullets[lang].map((b, j) => (
                    <li key={j} className="grid grid-cols-[16px_1fr] text-[13px] leading-relaxed text-white/55">
                      <span className={e.current ? "text-white/30" : "text-green-400"}>{e.current ? "□" : "✓"}</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
                  <span className="flex items-center gap-2 font-space text-[10px] text-white/45">
                    {e.current && <span className="w-1.5 h-1.5 bg-red-500 animate-pulse" />}
                    {e.period}
                  </span>
                  <span className="w-6 h-6 grid place-items-center bg-gradient-to-br from-red-500 via-purple-500 to-blue-500 font-space text-[9px] font-bold text-white">MF</span>
                </div>
              </article>
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
