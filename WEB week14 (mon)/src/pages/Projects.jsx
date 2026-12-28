
import { useState } from "react";
import useFetch from "../hooks/useFetch";

function Projects() {
  const { data: repos, loading, error } = useFetch(
    "https://api.github.com/users/prqshna-design/repos?sort=updated&per_page=100"
  );

  const [selectedLanguage, setSelectedLanguage] = useState("All");

  if (loading) return <p className="status">Loading projects...</p>;
  if (error) return <p className="status">Error: {error}</p>;

  const languages = [
    "All",
    ...new Set(repos.map((repo) => repo.language).filter(Boolean))
  ];

  const filteredRepos =
    selectedLanguage === "All"
      ? repos
      : repos.filter((repo) => repo.language === selectedLanguage);

  return (
    <section className="page-container">
      <p className="eyebrow">MY WORK</p>
      <h1>My Projects</h1>
      <p>Explore my GitHub repositories and coding projects.</p>

      <div className="filter-buttons">
        {languages.map((language) => (
          <button
            key={language}
            className={selectedLanguage === language ? "active" : ""}
            onClick={() => setSelectedLanguage(language)}
          >
            {language}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {filteredRepos.map((repo) => (
          <article className="project-card" key={repo.id}>
            <h2>{repo.name}</h2>
            <p>{repo.description || "No description available."}</p>
            <p>Language: {repo.language || "Not specified"}</p>
            <p>⭐ {repo.stargazers_count} Stars</p>

            <a href={`#/projects/${encodeURIComponent(repo.name)}`}>
              View Details →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
