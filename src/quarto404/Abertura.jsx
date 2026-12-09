'use client'

import { useEffect, useRef } from 'react'

// o letreiro do blog, que aparece na tela do monitor no fim da animação
async function letreiro() {
  const c = document.createElement('canvas')
  c.width = 712
  c.height = 400
  const x = c.getContext('2d')
  // usa a arte do tema que está na tela: de noite ou de dia
  const qual = document.documentElement.dataset.tema === 'claro' ? '.dia' : '.noite'
  for (const img of document.querySelectorAll(`.art ${qual} img`)) {
    await img.decode().catch(() => {})
    x.drawImage(img, 0, 0, 712, 400)
  }
  return c
}

export default function Abertura({ some, aoFim }) {
  const caixa = useRef(null)
  const aviso = useRef(null)

  useEffect(() => {
    let vivo = true
    let cena = null
    const canvas = document.createElement('canvas')
    const raiz = caixa.current
    raiz.prepend(canvas)

    async function roda() {
      const [{ createIntro, DUR }, tela] = await Promise.all([
        import('./abertura3d'),
        letreiro(),
        document.fonts.load('40px VT323'),
        document.fonts.load('10px "IBM Plex Mono"'),
      ])
      if (!vivo) return
      const feita = await createIntro(canvas, tela, (p) => {
        const n = Math.round(p * 12)
        aviso.current?.querySelectorAll('i').forEach((b, i) => b.classList.toggle('on', i < n))
        aviso.current?.setAttribute('aria-valuenow', Math.round(p * 100))
      })
      if (!vivo) return feita.destroy()
      cena = feita
      if (aviso.current) aviso.current.hidden = true

      let t = 0, antes = performance.now(), acabou = false
      let quadros = 0, soma = 0, qualidade = 1
      const quadro = (agora) => {
        if (!vivo) return
        const dt = agora - antes
        antes = agora
        t += Math.min(0.1, dt / 1000)
        // se o aparelho não acompanha, diminui a resolução
        if (t > 0.4 && t < 8 && qualidade > 0.5) {
          soma += dt
          if (++quadros === 20) {
            if (soma / 20 > 40) qualidade = cena.leve()
            quadros = soma = 0
          }
        }
        cena.render(Math.min(t, DUR))
        if (t >= DUR && !acabou) {
          acabou = true
          aoFim(false)
        }
        requestAnimationFrame(quadro)
      }
      requestAnimationFrame(quadro)
    }
    roda().catch((e) => {
      console.error(e)
      if (vivo) aoFim(true)
    })

    const tecla = (e) => {
      if (!['Escape', 'Enter', ' '].includes(e.key)) return
      e.preventDefault()
      aoFim(true)
    }
    addEventListener('keydown', tecla)
    return () => {
      vivo = false
      removeEventListener('keydown', tecla)
      cena?.destroy()
      canvas.remove()
    }
  }, [aoFim])

  return (
    <div id="intro" className={some ? 'out' : ''} ref={caixa}>
      <noscript><style>{'#intro{display:none}.casca.arr #nav{margin:0}.casca.arr .in{opacity:1}.casca.arr .hero{height:var(--hh)}body:has(.lock){overflow:auto;height:auto}'}</style></noscript>
      <div id="load" ref={aviso} role="progressbar" aria-label="Carregando o quarto" aria-valuemin={0} aria-valuemax={100}>
        <span className="barra">
          {Array.from({ length: 12 }, (_, i) => <i key={i} />)}
        </span>
      </div>
      <button id="skip" type="button" onClick={() => aoFim(true)}>Pular entrada</button>
    </div>
  )
}
