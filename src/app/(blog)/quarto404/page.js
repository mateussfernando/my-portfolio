/* eslint-disable @next/next/no-img-element */
import Frases from '@/quarto404/Frases'
import Lista from '@/quarto404/Lista'
import { listaPosts } from '@/quarto404/posts'

const L = '/quarto404/letreiro/'

// no celular em pé o letreiro é outro, mais estreito
function Neon({ nome, className }) {
  return (
    <picture>
      <source media="(max-aspect-ratio:29/40)" srcSet={`${L}t_${nome}.png`} />
      <img className={className} src={`${L}w_${nome}.png`} alt="" />
    </picture>
  )
}

export default function Inicio() {
  const posts = listaPosts().map(({ html, indice, ...p }) => p)
  return (
    <>
      <div className="hero">
        <div className="art" aria-hidden="true">
          <img src={L + 'base.png'} alt="" />
          <Neon nome="off" />
          <Neon nome="a" />
          <Neon nome="b" className="n4" />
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
