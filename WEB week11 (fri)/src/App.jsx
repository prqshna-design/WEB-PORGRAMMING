
import "./App.css";

// ProductCard Component
function ProductCard({ name, price, rating, inStock, image }) {
  return (
    <div className="card product-card">
      <div className="product-image-container">
        <img src={image} alt={name} className="product-image" />
      </div>
      <h3>{name}</h3>
      <p className="price">{price}</p>
      <p className="rating">⭐ {rating} / 5</p>
      <span className={`badge ${inStock ? "in" : "out"}`}>
        {inStock ? "In Stock" : "Out of Stock"}
      </span>
    </div>
  );
}

// CourseCard Component
function CourseCard({ name, type, credits, icon }) {
  return (
    <div className="card course-card">
      <div className="course-icon">{icon}</div>
      <h3>{name}</h3>
      <span className="badge">{type}</span>
      <span className="badge">{credits} Credits</span>
    </div>
  );
}

// ProfileCard with default avatar
function ProfileCard({
  name,
  role,
  avatar = "https://placehold.co/120x120/e9dafa/8060a4?text=Profile"
}) {
  return (
    <div className="profile-card">
      <img src={avatar} alt={`${name}'s profile`} />
      <div>
        <h3>{name}</h3>
        <p>{role}</p>
      </div>
    </div>
  );
}

// Notification List
function NotificationList({ notifications }) {
  return (
    <div className="notification-list">
      {notifications.map((notification) => (
        <div className="notification" key={notification.id}>
          <span>🔔</span>
          <p>{notification.message}</p>
        </div>
      ))}
    </div>
  );
}

// Card Component using props.children
function Card({ title, children }) {
  return (
    <div className="exercise-card">
      <h3>{title}</h3>
      <div className="card-content">{children}</div>
    </div>
  );
}

function App() {
  const courses = [
    {
      id: 1,
      name: "Web Programming",
      type: "Required",
      credits: 3,
      icon: "💻"
    },
    {
      id: 2,
      name: "Database Systems",
      type: "Required",
      credits: 3,
      icon: "🗄️"
    },
    {
      id: 3,
      name: "Mobile App Development",
      type: "Elective",
      credits: 2,
      icon: "📱"
    }
  ];

  const notifications = [
    { id: 1, message: "Your Web Programming assignment is due soon." },
    { id: 2, message: "A new course announcement is available." },
    { id: 3, message: "Your weekly study reminder is here!" }
  ];

  return (
    <>
      <header className="hero">
        <div className="hero-content">
          <p className="eyebrow">WEB PROGRAMMING · COURSEWORK</p>
          <h1>WEEK 12 FRIDAY</h1>
          <h2>React Components & Props</h2>
          <p>Building reusable and dynamic React components</p>
          <div className="hero-line"></div>
        </div>
      </header>

      <main>
        {/* ProductCard Challenge */}
        <section>
          <div className="section-heading">
            <span className="section-number">01 / PRODUCT CHALLENGE</span>
            <h2>ProductCard Challenge</h2>
            <p>Create reusable product cards using React props.</p>
          </div>

          <div className="product-grid">
            <ProductCard
              name="Wireless Earbuds"
              price="₩89,000"
              rating="4.5"
              inStock={true}
              image="https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800"
            />

            <ProductCard
              name="Travel Speaker"
              price="₩65,000"
              rating="4.2"
              inStock={false}
              image="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800"
            />
          </div>
        </section>

        {/* Course Catalog */}
        <section>
          <div className="section-heading">
            <span className="section-number">02 / COURSE CATALOG</span>
            <h2>Course Catalog</h2>
            <p>Display course information using reusable components.</p>
          </div>

          <div className="course-grid">
            {courses.map((course) => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>
        </section>

        {/* Friday Study Guide */}
        <section>
          <div className="section-heading">
            <span className="section-number">03 / FRIDAY STUDY GUIDE</span>
            <h2>Friday Study Guide</h2>
            <p>Practice default props, lists, and component composition.</p>
          </div>

          <div className="exercise-list">
            <Card title="Exercise 1 · ProfileCard">
              <p className="exercise-description">
                Create a ProfileCard with a default avatar when no image is provided.
              </p>
              <ProfileCard
                name="Prashna Rai"
                role="Computer Engineering Student"
              />
            </Card>

            <Card title="Exercise 2 · Notification List">
              <p className="exercise-description">
                Display multiple notifications using reusable components.
              </p>
              <NotificationList notifications={notifications} />
            </Card>

            <Card title="Exercise 3 · Card Composition">
              <p className="exercise-description">
                Use props.children to display content inside a reusable Card component.
              </p>
              <div className="demo-content">
                <span>✨</span>
                <p>This content is passed as children inside the Card component.</p>
              </div>
            </Card>
          </div>
        </section>

        <div className="closing-note">
          <p>LEARN · BUILD · REUSE</p>
          <h2>Small components, bigger possibilities.</h2>
        </div>
      </main>

      <footer>
        <p>WEB PROGRAMMING COURSEWORK</p>
        <p>Week 12 Friday · React Components & Props</p>
      </footer>
    </>
  );
}

export default App;
