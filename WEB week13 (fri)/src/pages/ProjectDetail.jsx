
import { useParams, Link } from 'react-router-dom'
import { projects } from '../data'

function ProjectDetail() {
  const { id } = useParams()

  const project = projects.find((item) => item.id === id)

  if (!project) {
    return (
      <section className="project-detail not-found">
        <h1>Project Not Found ♡</h1>
        <p>Sorry, we couldn't find the project you're looking for.</p>
        <Link to="/projects" className="primary-btn">
          Back to Projects
        </Link>
      </section>
    )
  }

  return (
    <section className="project-detail">
      <p className="welcome-text">PROJECT DETAILS ✦</p>

      <h1>{project.title}</h1>

      <p className="detail-description">
        {project.description}
      </p>

      <div className="detail-card">
        <h2>About This Project</h2>
        <p>{project.details || project.description}</p>

        <h2>Technologies Used</h2>
        <p>{project.technologies}</p>
      </div>

      <Link to="/projects" className="secondary-btn">
        ← Back to Projects
      </Link>
    </section>
  )
}

export default ProjectDetail
