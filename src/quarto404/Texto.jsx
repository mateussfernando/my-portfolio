'use client'

// corpo do post, já em HTML; cuida só do botão de copiar código
export default function Texto({ html }) {
  async function copiar(e) {
    const b = e.target.closest('[data-copiar]')
    if (!b) return
    try {
      await navigator.clipboard.writeText(b.parentNode.querySelector('code').textContent)
      b.textContent = 'Copiado'
    } catch {
      b.textContent = 'Não deu para copiar'
    }
    setTimeout(() => (b.textContent = 'Copiar'), 1600)
  }
  return <div className="txt" onClick={copiar} dangerouslySetInnerHTML={{ __html: html }} />
}
