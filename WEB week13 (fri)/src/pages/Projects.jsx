
import { Link } from 'react-router-dom'
import { projects } from '../data'

function Projects() {
  return (
    <section className="projects-section">
      <p className="welcome-text">MY WORK ✦</p>

      <h1>My Projects</h1>

      <p className="section-description">
        Here are some projects I have worked on and
        developed while learning programming.
      </p>

      <div className="project-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <p className="project-number">
              PROJECT {project.id.padStart(2, '0')}
            </p>

            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <p className="project-technologies">
              {project.technologies}
            </p>

            <Link to={`/projects/${project.id}`}>
              View Details →
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
