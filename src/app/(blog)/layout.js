import '@/quarto404/quarto404.css'
import Casca from '@/quarto404/Casca'

export const metadata = {
  title: { default: 'Quarto 404', template: '%s - Quarto 404' },
  description: 'Blog do Mateus Fernando sobre projetos, estudos e IA.',
}

export default function BlogLayout({ children }) {
  const rodape = (
    <>
      <p>© 2026 Mateus Fernando</p>
      <a href="https://github.com/mateussfernando" target="_blank" rel="noopener">GitHub</a>
    </>
  )
  return (
    <html lang="pt-BR">
      <body>
        <Casca rodape={rodape}>{children}</Casca>
      </body>
    </html>
  )
}
