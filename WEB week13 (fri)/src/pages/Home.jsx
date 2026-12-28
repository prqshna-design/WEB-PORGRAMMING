
import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="hero-section">
      <p className="welcome-text">WELCOME TO MY PORTFOLIO ✦</p>

      <h1>
        Hi, I'm <span>Prashna!</span> ♡
      </h1>

      <h2>Computer Engineering Student</h2>

      <p className="hero-description">
        I'm passionate about programming, technology,
        and creating meaningful digital experiences.
        I'm currently learning web development and
        improving my coding skills through projects.
      </p>

      <div className="hero-buttons">
        <Link to="/projects" className="primary-btn">
          Explore My Projects →
        </Link>

        <Link to="/contact" className="secondary-btn">
          Contact Me
        </Link>
      </div>
    </section>
  )
}

export default Home
