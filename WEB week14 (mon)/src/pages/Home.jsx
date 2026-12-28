
function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <p className="eyebrow">HELLO, WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Prashna Rai</span>.
        </h1>

        <h2>Computer Engineering Student</h2>

        <p className="hero-description">
          I'm learning programming and building projects
          while exploring web development and technology.
        </p>

        <div className="hero-buttons">
          <a href="#/projects" className="primary-button">
            View My Projects
          </a>

          <a href="#/about" className="secondary-button">
            About Me
          </a>
        </div>
      </section>
    </div>
  );
}

export default Home;
