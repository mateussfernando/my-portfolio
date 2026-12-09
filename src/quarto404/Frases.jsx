'use client'

import { useSyncExternalStore } from 'react'

const FRASES = [
  'Entra, só não repara nos cabos.',
  'Se você chegou aqui, o erro deu certo.',
  'Pode entrar, a porta tá aberta.',
  'Tudo que eu testo depois da meia-noite.',
  'O que eu aprendo quebrando as coisas.',
]

// sorteada uma vez a cada visita
let sorteio = null
const escolhe = () => (sorteio ??= Math.floor(Math.random() * FRASES.length))
const nada = () => () => {}

export default function Frases() {
  const i = useSyncExternalStore(nada, escolhe, () => null)
  return <p className={i === null ? 'lede sai' : 'lede'}>{i === null ? FRASES[0] : FRASES[i]}</p>
}
