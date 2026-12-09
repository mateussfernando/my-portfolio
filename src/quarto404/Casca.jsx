'use client'

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import Abertura from './Abertura'

// a abertura passa uma vez por visita, e só para quem chega pela página inicial
let jaPassou = false

// tema claro ou escuro; a escolha fica guardada no navegador
const ouvintes = new Set()
function assina(f) {
  ouvintes.add(f)
  return () => ouvintes.delete(f)
}
const temaAtual = () => (document.documentElement.dataset.tema === 'claro' ? 'claro' : 'escuro')
function trocaTema() {
  const novo = temaAtual() === 'claro' ? 'escuro' : 'claro'
  document.documentElement.dataset.tema = novo
  try {
    localStorage.setItem('q404-tema', novo)
  } catch {}
  ouvintes.forEach((f) => f())
}

function Sol() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
      <rect x="5" y="5" width="6" height="6" /><rect x="7" y="0" width="2" height="3" /><rect x="7" y="13" width="2" height="3" />
      <rect x="0" y="7" width="3" height="2" /><rect x="13" y="7" width="3" height="2" /><rect x="2" y="2" width="2" height="2" />
      <rect x="12" y="2" width="2" height="2" /><rect x="2" y="12" width="2" height="2" /><rect x="12" y="12" width="2" height="2" />
    </svg>
  )
}

function Lua() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
      <rect x="6" y="1" width="5" height="2" /><rect x="4" y="3" width="5" height="2" /><rect x="3" y="5" width="4" height="6" />
      <rect x="4" y="11" width="5" height="2" /><rect x="6" y="13" width="5" height="2" />
    </svg>
  )
}

export default function Casca({ children, rodape }) {
  const inicio = usePathname().replace(/\/$/, '') === '/quarto404'
  return <Pagina key={inicio ? 'inicio' : 'post'} inicio={inicio} rodape={rodape}>{children}</Pagina>
}

function Pagina({ inicio, rodape, children }) {
  const router = useRouter()
  // abrindo: animação na tela | chegando: animação some, letreiro ainda inteiro | saindo: letreiro encolhe | pronto
  const [fase, setFase] = useState(() => (inicio && !jaPassou ? 'abrindo' : 'pronto'))
  const tema = useSyncExternalStore(assina, temaAtual, () => 'escuro')

  useEffect(() => {
    jaPassou = true
  }, [])

  useEffect(() => {
    if (fase !== 'chegando' && fase !== 'saindo') return
    const t = setTimeout(() => setFase(fase === 'chegando' ? 'saindo' : 'pronto'), fase === 'chegando' ? 700 : 1000)
    return () => clearTimeout(t)
  }, [fase])

  const aoFim = useCallback((rapido) => setFase((f) => (f === 'abrindo' ? (rapido ? 'saindo' : 'chegando') : f)), [])

  function rever() {
    if (inicio) {
      scrollTo(0, 0)
      setFase('abrindo')
    } else {
      jaPassou = false
      router.push('/quarto404')
    }
  }

  const inteiro = fase === 'abrindo' || fase === 'chegando'
  return (
    <div className={['casca', fase === 'abrindo' && 'lock', inteiro && 'arr'].filter(Boolean).join(' ')}>
      {fase !== 'pronto' && <Abertura some={fase !== 'abrindo'} aoFim={aoFim} />}
      <header id="nav">
        <div className="w">
          <Link className="nm" href="/quarto404">Quarto 404</Link>
          <nav aria-label="Menu">
            <Link href="/quarto404" aria-current={inicio ? 'page' : 'true'}>Blog</Link>
            <Link href="/">Portfólio</Link>
          </nav>
          <button id="tema" type="button" onClick={trocaTema} aria-label={tema === 'claro' ? 'Usar tema escuro' : 'Usar tema claro'}>
            {tema === 'claro' ? <Lua /> : <Sol />}
            <span>{tema === 'claro' ? 'Escuro' : 'Claro'}</span>
          </button>
        </div>
      </header>
      <main>{children}</main>
      <footer className="in">
        <div className="w">
          {rodape}
          <button id="again" type="button" onClick={rever}>Rever a entrada</button>
        </div>
      </footer>
    </div>
  )
}
