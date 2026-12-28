
import { useEffect, useState } from "react";

const exercises = [
  {
    title: "Exercise 1",
    heading: "Why can't the useEffect callback itself be async?",
    description:
      "An async function returns a Promise, but useEffect may only return a cleanup function. Put the async work inside the effect instead.",
    code: `useEffect(() => {
  const controller = new AbortController();

  async function loadPost() {
    const response = await fetch(url, {
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(\`HTTP \${response.status}\`);
    }

    const result = await response.json();

    if (!controller.signal.aborted) {
      setPost(result);
    }
  }

  loadPost();

  return () => controller.abort();
}, [url]);`,
  },
  {
    title: "Exercise 2",
    heading: "Fetch post #1 when the page loads",
    description:
      "Use fetch() inside useEffect to request the first post from the JSONPlaceholder API.",
    code: `useEffect(() => {
  async function fetchPost() {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1"
    );

    const data = await response.json();
    setPost(data);
  }

  fetchPost();
}, []);`,
  },
  {
    title: "Exercise 3",
    heading: "JSON.parse(text) vs. response.json()",
    description:
      "response.json() asynchronously reads and parses a response body. JSON.parse() synchronously parses text already in memory.",
    code: `// Parse text already in memory
const text = '{"name":"Prashna"}';
const data = JSON.parse(text);

// Parse a fetch response
const response = await fetch(url);
const result = await response.json();`,
  },
  {
    title: "Exercise 4",
    heading: "Check the HTTP status and Content-Type",
    description:
      "A 404 response does not automatically throw an error. Check response.ok before reading the data.",
    code: `const response = await fetch(url);

console.log(response.status);
console.log(response.headers.get("content-type"));

if (!response.ok) {
  throw new Error(\`HTTP \${response.status}\`);
}

const data = await response.json();`,
  },
];

export default function Exercises() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function fetchPost() {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts/1"
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      setPost(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPost();
  }, []);

  async function testStatus(url) {
    setMessage("Loading...");

    try {
      const response = await fetch(url);
      const contentType = response.headers.get("content-type");

      setMessage(
        `Status: ${response.status}\nContent-Type: ${contentType}\nresponse.ok: ${response.ok}`
      );
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="exercises-page">
      <section className="exercises-header">
        <p>WEEK 14 · PRACTICE</p>
        <h1>API Integration Exercises</h1>
        <p>
          Practice fetching data, working with JSON, and handling API
          responses.
        </p>
      </section>

      <nav className="exercise-navigation">
        {exercises.map((exercise, index) => (
          <a key={index} href={`#exercise-${index + 1}`}>
            {exercise.title}
          </a>
        ))}
      </nav>

      {exercises.map((exercise, index) => (
        <section
          className="exercise-card"
          id={`exercise-${index + 1}`}
          key={index}
        >
          <p className="exercise-label">{exercise.title}</p>
          <h2>{exercise.heading}</h2>
          <p>{exercise.description}</p>

          <pre>
            <code>{exercise.code}</code>
          </pre>

          {index === 0 && (
            <p className="exercise-note">
              Cleanup functions help cancel requests when a component
              unmounts.
            </p>
          )}

          {index === 1 && (
            <div className="exercise-result">
              {loading ? (
                <p>Loading post...</p>
              ) : post ? (
                <>
                  <h3>{post.title}</h3>
                  <p>{post.body}</p>
                  <small>Post {post.id} · User {post.userId}</small>
                </>
              ) : (
                <p>{message || "No post loaded yet."}</p>
              )}

              <button onClick={fetchPost}>
                Fetch post again
              </button>
            </div>
          )}

          {index === 2 && (
            <div className="exercise-result">
              <button
                onClick={() => {
                  const text = '{"name":"Prashna"}';
                  const parsed = JSON.parse(text);
                  setMessage(JSON.stringify(parsed, null, 2));
                }}
              >
                Compare both methods
              </button>
              {message && <pre>{message}</pre>}
            </div>
          )}

          {index === 3 && (
            <div className="exercise-result">
              <button
                onClick={() =>
                  testStatus(
                    "https://jsonplaceholder.typicode.com/posts/1"
                  )
                }
              >
                Test valid JSON (200)
              </button>

              <button
                onClick={() =>
                  testStatus(
                    "https://jsonplaceholder.typicode.com/posts/999999"
                  )
                }
              >
                Test missing resource (404)
              </button>

              {message && <pre>{message}</pre>}
            </div>
          )}
        </section>
      ))}
    </main>
  );
}
