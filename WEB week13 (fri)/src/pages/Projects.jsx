
import { Link } from 'react-router-dom'
import { projects } from '../data'

function Projects() {
  return (
    <section>
      <h1>My Projects</h1>
      <p>Here are some projects I have worked on.</p>

      <div className="project-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>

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
