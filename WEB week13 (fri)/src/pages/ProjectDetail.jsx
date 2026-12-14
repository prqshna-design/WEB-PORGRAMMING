
import { useParams, Link } from 'react-router-dom'
import { projects } from '../data'

function ProjectDetail() {
  const { id } = useParams()

  const project = projects.find((item) => item.id === id)

  if (!project) {
    return <h2>Project not found</h2>
  }

  return (
    <section>
      <h1>{project.title}</h1>

      <p>{project.description}</p>

      <p>
        <strong>Technologies:</strong> {project.technologies}
      </p>

      <Link to="/projects">Back to Projects</Link>
    </section>
  )
}

export default ProjectDetail
