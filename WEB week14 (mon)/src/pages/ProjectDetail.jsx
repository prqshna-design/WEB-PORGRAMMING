
import { useParams, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function ProjectDetail() {
  const { name } = useParams();
  const repoName = decodeURIComponent(name);

  const { data: repo, loading, error } = useFetch(
    `https://api.github.com/repos/prqshna-design/${encodeURIComponent(repoName)}`
  );

  const {
    data: commits,
    loading: commitsLoading
  } = useFetch(
    `https://api.github.com/repos/prqshna-design/${encodeURIComponent(repoName)}/commits?per_page=3`
  );

  if (loading) return <p className="status">Loading project...</p>;
  if (error) return <p className="status">Error: {error}</p>;

  return (
    <section className="page-container">
      <Link to="/projects" className="back-link">
        ← Back to Projects
      </Link>

      <p className="eyebrow">PROJECT DETAILS</p>
      <h1>{repo.name}</h1>

      <p>{repo.description || "No description available."}</p>

      <div className="detail-info">
        <p><strong>Language:</strong> {repo.language || "Not specified"}</p>
        <p><strong>Stars:</strong> {repo.stargazers_count}</p>
        <p><strong>Forks:</strong> {repo.forks_count}</p>
        <p><strong>Created:</strong> {new Date(repo.created_at).toLocaleDateString()}</p>
        <p><strong>Last updated:</strong> {new Date(repo.updated_at).toLocaleDateString()}</p>
      </div>

      <a href={repo.html_url} target="_blank" rel="noreferrer">
        View on GitHub →
      </a>

      <h2>Latest 3 Commits</h2>

      {commitsLoading ? (
        <p>Loading commits...</p>
      ) : commits && commits.length > 0 ? (
        <div className="commit-list">
          {commits.map((commit) => (
            <article className="commit-card" key={commit.sha}>
              <p>{commit.commit.message}</p>
              <small>
                {commit.commit.author?.name || "Unknown author"} ·{" "}
                {new Date(commit.commit.author?.date).toLocaleDateString()}
              </small>
            </article>
          ))}
        </div>
      ) : (
        <p>No commits available.</p>
      )}
    </section>
  );
}

export default ProjectDetail;
