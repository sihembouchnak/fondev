import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="home-container">
      <Image
        src="/profile.jpg"
        alt="Photo de profil - Sihem Bouchnak"
        width={200}
        height={200}
        className="profile-image"
        style={{ objectFit: 'cover', borderRadius: '50%' }}
      />
      <h1 className="home-title">Sihem Bouchnak</h1>
      <p className="home-subtitle">Étudiante en Développement Web</p>
      <p className="home-description">
        Bienvenue sur mon portfolio ! Je suis étudiante à GOMYCODE et passionnée par le développement web.
        Ce portfolio présente mes compétences, mes projets et mes coordonnées.
      </p>
      <Link href="/projects" className="cta-button">
        Voir mes projets
      </Link>
    </div>
  )
}
