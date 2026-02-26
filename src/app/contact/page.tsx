export default function Contact() {
  return (
    <div className="contact-container">
      <h1 className="contact-title">Me Contacter</h1>
      
      <div className="contact-info">
        <div className="contact-item">
          <span className="contact-icon">📧</span>
          <div>
            <p className="contact-label">Email</p>
            <p className="contact-value">sihem.bouchnak@email.com</p>
          </div>
        </div>
        
        <div className="contact-item">
          <span className="contact-icon">📱</span>
          <div>
            <p className="contact-label">Téléphone</p>
            <p className="contact-value">+216 XX XXX XXX</p>
          </div>
        </div>
        
        <div className="contact-item">
          <span className="contact-icon">📍</span>
          <div>
            <p className="contact-label">Localisation</p>
            <p className="contact-value">Tunisie</p>
          </div>
        </div>
        
        <div className="contact-item">
          <span className="contact-icon">🎓</span>
          <div>
            <p className="contact-label">Formation</p>
            <p className="contact-value">GOMYCODE - Développement Web Full Stack</p>
          </div>
        </div>
      </div>
      
      <div style={{ marginTop: '2rem' }}>
        <h3 style={{ color: '#333', marginBottom: '1rem' }}">Réseaux Sociaux</h3>
        <div className="social-links">
          <a href="https://github.com/sihembouchnak" className="social-link" title="GitHub">
            GitHub
          </a>
          <a href="https://linkedin.com" className="social-link" title="LinkedIn">
            LinkedIn
          </a>
          <a href="https://facebook.com" className="social-link" title="Facebook">
            FB
          </a>
          <a href="https://instagram.com" className="social-link" title="Instagram">
            IG
          </a>
        </div>
      </div>
    </div>
  )
}
