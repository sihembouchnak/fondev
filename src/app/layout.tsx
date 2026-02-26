import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'Portfolio - Sihem Bouchnak',
  description: 'Mon portfolio personnel - Étudiante GOMYCODE',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>
        <header className="header">
          <nav className="nav">
            <div className="logo">
              <span className="logo-icon">💼</span>
              <span className="logo-text">Sihem Bouchnak</span>
            </div>
            <ul className="nav-links">
              <li><Link href="/">Accueil</Link></li>
              <li><Link href="/about">À propos</Link></li>
              <li><Link href="/projects">Projets</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
        </header>
        <main className="main">
          {children}
        </main>
        <footer className="footer">
          <p>© 2024 Sihem Bouchnak - Étudiante GOMYCODE</p>
        </footer>
      </body>
    </html>
  )
}
