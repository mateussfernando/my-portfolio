'use client'
/* eslint-disable @next/next/no-img-element */

import { useState } from 'react'
import Link from 'next/link'

const semAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export default function Lista({ posts }) {
  const [tema, setTema] = useState('')
  const [texto, setTexto] = useState('')
  if (!posts.length) return <p id="nada">Nenhum post ainda.</p>

  const temas = [...new Set(posts.map((p) => p.tema))].sort()
  const palavras = semAcento(texto.trim()).split(/\s+/)
  const livre = !tema && !texto.trim()
  const [destaque, ...resto] = posts
  const achados = livre ? resto : posts.filter((p) => (!tema || p.tema === tema) && palavras.every((w) => p.busca.includes(w)))
  const meses = [...new Set(achados.map((p) => p.mes))]

  return (
    <>
      <div className="filtro">
        <div id="temas" role="group" aria-label="Filtrar por tema">
          {['', ...temas].map((t) => (
            <button key={t} type="button" aria-pressed={tema === t} onClick={() => setTema(t)}>{t || 'Todos'}</button>
          ))}
        </div>
        <input id="busca" type="search" placeholder="Buscar nos posts" aria-label="Buscar nos posts" value={texto} onChange={(e) => setTexto(e.target.value)} />
      </div>

      {livre && (
        <Link className="dest" href={'/quarto404/' + destaque.slug}>
          <img src={destaque.capa} alt={destaque.alt} />
          <div>
            <p className="meta">
              <time dateTime={destaque.data}>{destaque.dataCurta} {destaque.data.slice(0, 4)}</time>
              <span>{destaque.tema}</span>
              <span>{destaque.minutos}</span>
            </p>
            <h2>{destaque.titulo}</h2>
            <p>{destaque.destaque || destaque.resumo}</p>
            <span className="ler">Ler o post</span>
          </div>
        </Link>
      )}

      {meses.map((mes) => (
        <section className="mes" key={mes}>
          <h2>{mes}</h2>
          <ul>
            {achados.filter((p) => p.mes === mes).map((p) => (
              <li key={p.slug}>
                <Link href={'/quarto404/' + p.slug}>
                  <div>
                    <h3>{p.titulo}</h3>
                    <p>{p.resumo}</p>
                    <p className="meta">
                      <time dateTime={p.data}>{p.dataCurta}</time>
                      <span>{p.tema}</span>
                      <span>{p.minutos}</span>
                    </p>
                  </div>
                  <img src={p.capa} alt="" loading="lazy" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!livre && !achados.length && <p id="nada">Nenhum post com isso. Tente outra palavra ou outro tema.</p>}
    </>
  )
}
