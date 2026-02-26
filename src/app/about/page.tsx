export default function About() {
  return (
    <div className="about-container">
      <h1 className="about-title">À propos de moi</h1>
      
      <section className="about-section">
        <h3>Qui suis-je ?</h3>
        <p>
          Je suis <strong>Sihem Bouchnak</strong>, étudiante en développement web à GOMYCODE.
          Passionnée par la technologie et le développement, je suis toujours prête à apprendre
          de nouvelles technologies et à relever de nouveaux défis.
        </p>
      </section>
      
      <section className="about-section">
        <h3>Mon parcours</h3>
        <p>
          J'ai commencé mon parcours dans le développement web avec HTML, CSS et JavaScript.
          Actuellement, je suis en train d'approfondir mes connaissances en React, Next.js et TypeScript.
          Mon objectif est de devenir une développeuse Full Stack qualifié.
        </p>
      </section>
      
      <section className="about-section">
        <h3>Mes compétences</h3>
        <ul className="skills-list">
          <li className="skill-tag">HTML5</li>
          <li className="skill-tag">CSS3</li>
          <li className="skill-tag">JavaScript</li>
          <li className="skill-tag">TypeScript</li>
          <li className="skill-tag">React</li>
          <li className="skill-tag">Next.js</li>
          <li className="skill-tag">Git</li>
          <li className="skill-tag">Responsive Design</li>
        </ul>
      </section>
      
      <section className="about-section">
        <h3>Mes intérêts</h3>
        <p>
          En dehors du développement web, j'aime explorer de nouvelles technologies,
          regarder des films et passer du temps avec ma famille et mes amis.
        </p>
      </section>
    </div>
  )
}
