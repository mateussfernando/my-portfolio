'use client'

import { useEffect, useState } from 'react'

const FRASES = [
  'Entra, só não repara nos cabos.',
  'Se você chegou aqui, o erro deu certo.',
  'Pode entrar, a porta tá aberta.',
  'Tudo que eu testo depois da meia-noite.',
  'O que eu aprendo quebrando as coisas.',
]

export default function Frases() {
  const [i, setI] = useState(0)
  const [some, setSome] = useState(false)

  useEffect(() => {
    let troca
    const ciclo = setInterval(() => {
      if (document.hidden) return
      setSome(true)
      troca = setTimeout(() => {
        setI((n) => (n + 1) % FRASES.length)
        setSome(false)
      }, 500)
    }, 6000)
    return () => {
      clearInterval(ciclo)
      clearTimeout(troca)
    }
  }, [])

  return <p className={some ? 'lede sai' : 'lede'}>{FRASES[i]}</p>
}
