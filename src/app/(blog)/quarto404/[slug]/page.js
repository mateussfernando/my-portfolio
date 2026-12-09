/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Texto from '@/quarto404/Texto'
import { listaPosts } from '@/quarto404/posts'

export const dynamicParams = false

export function generateStaticParams() {
  return listaPosts().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = listaPosts().find((p) => p.slug === slug)
  return post ? { title: post.titulo, description: post.resumo } : {}
}

export default async function Post({ params }) {
  const { slug } = await params
  const posts = listaPosts()
  const n = posts.findIndex((p) => p.slug === slug)
  if (n < 0) notFound()
  const post = posts[n]
  const outros = [...posts.slice(n + 1), ...posts.slice(0, n)].slice(0, 2)

  return (
    <article className="post">
      <div className="w">
        <p className="meta">
          <time dateTime={post.data}>{post.dataLonga}</time>
          <span>{post.tema}</span>
          <span>{post.minutos} de leitura</span>
        </p>
        <h1 className="t">{post.titulo}</h1>
        <img className="capa" src={post.capa} alt={post.alt} />
        <div className="corpo">
          <Texto html={post.html} />
          {post.indice.length > 1 && (
            <aside className="toc" aria-label="Índice">
              <p>Neste post</p>
              {post.indice.map((h) => <a key={h.id} href={'#' + h.id}>{h.texto}</a>)}
            </aside>
          )}
        </div>
        <p className="ass">Escrito por <Link href="/">Mateus Fernando</Link>, desenvolvedor web no Recife.</p>
        {outros.length > 0 && (
          <section className="sec">
            <h2>Leia também</h2>
            <div className="g2">
              {outros.map((p) => (
                <Link key={p.slug} href={'/quarto404/' + p.slug}>
                  <img src={p.capa} alt="" loading="lazy" />
                  <strong>{p.titulo}</strong>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  )
}
