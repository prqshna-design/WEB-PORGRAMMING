
import { HashRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import About from "./pages/About";
import Exercises from "./pages/Exercises";
import "./App.css";

function App() {
  return (
    <HashRouter>
      <div className="app">
        <header className="navbar">
          <NavLink to="/" className="logo">
            PR.
          </NavLink>

          <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/exercises">Exercises</NavLink>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:name" element={<ProjectDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/exercises" element={<Exercises />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2026 Prashna Rai. Built with React.</p>
          <a
            href="https://github.com/prqshna-design"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </footer>
      </div>
    </HashRouter>
  );
}

export default App;
