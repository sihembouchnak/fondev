export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "TypeScript Fundamentals",
      description: "Projet d'apprentissage des fondamentaux de TypeScript avec des interfaces et des classes. Ce projet démontre la compréhension des types, des interfaces et de la programmation orientée objet.",
      technologies: ["TypeScript", "React", "Vite"],
      link: "#"
    },
    {
      id: 2,
      title: "Shopping Cart - DOM Project",
      description: "Un panier d'achat interactif créé avec JavaScript Vanilla. Incluye la gestion des quantités, la suppression d'articles, les favoris et le calcul du total avec TVA.",
      technologies: ["HTML", "CSS", "JavaScript"],
      link: "#"
    },
    {
      id: 3,
      title: "Portfolio Next.js",
      description: "Ce portfolio personnel créé avec Next.js. Il présente mes compétences, mes projets et mes informations de contact.",
      technologies: ["Next.js", "TypeScript", "CSS"],
      link: "#"
    }
  ];

  return (
    <div className="projects-container">
      <h1 className="projects-title">Mes Projets</h1>
      
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div style={{ marginBottom: '1rem' }}>
              {project.technologies.map((tech, index) => (
                <span 
                  key={index} 
                  style={{ 
                    display: 'inline-block',
                    background: '#f0f0f0',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '5px',
                    fontSize: '0.8rem',
                    marginRight: '0.5rem',
                    marginBottom: '0.25rem'
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
            <a href={project.link} className="project-link">
              Voir le projet →
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
