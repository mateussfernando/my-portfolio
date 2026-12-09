'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import Abertura from './Abertura'

// a abertura passa uma vez por visita, e só para quem chega pela página inicial
let jaPassou = false

export default function Casca({ children, rodape }) {
  const inicio = usePathname().replace(/\/$/, '') === '/quarto404'
  return <Pagina key={inicio ? 'inicio' : 'post'} inicio={inicio} rodape={rodape}>{children}</Pagina>
}

function Pagina({ inicio, rodape, children }) {
  const router = useRouter()
  // abrindo: animação na tela | chegando: animação some, letreiro ainda inteiro | saindo: letreiro encolhe | pronto
  const [fase, setFase] = useState(() => (inicio && !jaPassou ? 'abrindo' : 'pronto'))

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
