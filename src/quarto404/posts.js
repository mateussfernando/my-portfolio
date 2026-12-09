import 'server-only'
import fs from 'node:fs'
import path from 'node:path'
import { Marked } from 'marked'

// cada arquivo .md em content/quarto404 é um post; o nome do arquivo vira o endereço
const PASTA = path.join(process.cwd(), 'content/quarto404')

const semAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const ancora = (s) => semAcento(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const escapa = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function data(iso, opcoes) {
  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC', ...opcoes }).format(new Date(iso))
}

function paraHtml(texto) {
  const indice = []
  const marked = new Marked({
    renderer: {
      heading({ tokens, text, depth }) {
        const id = ancora(text)
        if (depth === 2) indice.push({ id, texto: text })
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`
      },
      code({ text }) {
        return `<div class="cod"><button type="button" data-copiar>Copiar</button><pre><code>${escapa(text)}</code></pre></div>\n`
      },
      link({ href, tokens }) {
        const fora = /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ''
        return `<a href="${href}"${fora}>${this.parser.parseInline(tokens)}</a>`
      },
    },
  })
  return { html: marked.parse(texto), indice }
}

function le(arquivo) {
  const bruto = fs.readFileSync(path.join(PASTA, arquivo), 'utf8').replace(/\r\n/g, '\n')
  const [, topo, texto] = bruto.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  const info = Object.fromEntries(
    topo.split('\n').filter(Boolean).map((l) => {
      const i = l.indexOf(':')
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()]
    }),
  )
  const palavras = texto.trim().split(/\s+/).length
  const mes = data(info.data, { month: 'long', year: 'numeric' })
  return {
    ...info,
    slug: arquivo.replace(/\.md$/, ''),
    capa: '/quarto404/capas/' + info.capa,
    minutos: Math.max(1, Math.round(palavras / 200)) + ' min',
    mes: mes[0].toUpperCase() + mes.slice(1),
    dataCurta: data(info.data, { day: 'numeric', month: 'short' }).replace(' de ', ' ').replace('.', ''),
    dataLonga: data(info.data, { day: 'numeric', month: 'long', year: 'numeric' }),
    busca: semAcento([info.titulo, info.resumo, info.tema, texto].join(' ')),
    ...paraHtml(texto),
  }
}

export function listaPosts() {
  return fs
    .readdirSync(PASTA)
    .filter((f) => f.endsWith('.md'))
    .map(le)
    .sort((a, b) => b.data.localeCompare(a.data))
}
