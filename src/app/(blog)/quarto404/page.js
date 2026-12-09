/* eslint-disable @next/next/no-img-element */
import Frases from '@/quarto404/Frases'
import Lista from '@/quarto404/Lista'
import { listaPosts } from '@/quarto404/posts'

const L = '/quarto404/letreiro/'

// no celular em pé o letreiro é outro, mais estreito
function Neon({ pasta, nome, className }) {
  return (
    <picture>
      <source media="(max-aspect-ratio:29/40)" srcSet={`${pasta}t_${nome}.png`} />
      <img className={className} src={`${pasta}w_${nome}.png`} alt="" />
    </picture>
  )
}

// o prédio com o letreiro: de noite no tema escuro, de dia no claro
function Arte({ pasta, className }) {
  return (
    <div className={className}>
      <img src={pasta + 'base.png'} alt="" />
      <Neon pasta={pasta} nome="off" />
      <Neon pasta={pasta} nome="a" />
      <Neon pasta={pasta} nome="b" className="n4" />
    </div>
  )
}

export default function Inicio() {
  const posts = listaPosts().map(({ html, indice, ...p }) => p)
  return (
    <>
      <div className="hero">
        <div className="art" aria-hidden="true">
          <Arte pasta={L} className="noite" />
          <Arte pasta={L + 'dia/'} className="dia" />
        </div>
        <h1 className="vh">Quarto 404</h1>
      </div>
      <div className="w in">
        <Frases />
        <Lista posts={posts} />
        <p className="note">Posts e datas de exemplo, só para ver o visual.</p>
      </div>
    </>
  )
}
