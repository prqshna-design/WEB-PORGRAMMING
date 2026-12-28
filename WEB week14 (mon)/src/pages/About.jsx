
import useFetch from "../hooks/useFetch";

function About() {
  const { data: profile, loading, error } = useFetch(
    "https://api.github.com/users/prqshna-design"
  );

  if (loading) return <p className="status">Loading profile...</p>;
  if (error) return <p className="status">Error: {error}</p>;

  return (
    <section className="page-container about-page">
      <p className="eyebrow">GET TO KNOW ME</p>
      <h1>About Me</h1>

      <div className="about-card">
        <img
          src={profile.avatar_url}
          alt="GitHub profile avatar"
          className="profile-avatar"
        />

        <div>
          <h2>{profile.name || profile.login}</h2>
          <p>{profile.bio || "Computer Engineering Student"}</p>

          <div className="profile-stats">
            <p><strong>{profile.followers}</strong> Followers</p>
            <p><strong>{profile.following}</strong> Following</p>
            <p><strong>{profile.public_repos}</strong> Public Repositories</p>
          </div>

          <a href={profile.html_url} target="_blank" rel="noreferrer">
            Visit My GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
