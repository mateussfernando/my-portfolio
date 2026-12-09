import '@/quarto404/quarto404.css'
import Casca from '@/quarto404/Casca'

export const metadata = {
  title: { default: 'Quarto 404', template: '%s - Quarto 404' },
  description: 'Blog do Mateus Fernando sobre projetos, estudos e IA.',
  icons: { icon: [{ url: '/quarto404/favicon.ico', sizes: 'any' }, { url: '/quarto404/icon.png', type: 'image/png' }], apple: '/quarto404/apple-icon.png' },
}

const TEMA = "try{if(localStorage.getItem('q404-tema')==='claro')document.documentElement.dataset.tema='claro'}catch(e){}"

export default function BlogLayout({ children }) {
  const rodape = (
    <>
      <p>© 2026 Mateus Fernando</p>
      <a href="https://github.com/mateussfernando" target="_blank" rel="noopener">GitHub</a>
    </>
  )
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* aplica o tema escolhido antes de desenhar a página, para não piscar */}
        <script dangerouslySetInnerHTML={{ __html: TEMA }} />
      </head>
      <body>
        <Casca rodape={rodape}>{children}</Casca>
      </body>
    </html>
  )
}
