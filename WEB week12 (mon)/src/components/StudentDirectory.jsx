import "./StudentDirectory.css";

const students = [
  {
    name: "Rai Prashna",
    studentId: "202539489",
    major: "Computer Engineering",
    year: 2,
    gpa: "4.3",
  },
  {
    name: "Sabhyata Chhetri",
    studentId: "202539478",
    major: "Computer Engineering",
    year: 2,
    gpa: "4.3",
  },
  {
    name: "Vision Prajuli",
    studentId: "202539446",
    major: "Computer Engineering",
    year: 2,
    gpa: "4.3",
  },
];

function StudentProfileCard({ name, studentId, major, year, gpa }) {
  return (
    <article className="directory-card">
      <h3>{name}</h3>
      <span className="directory-id">ID: {studentId}</span>
      <p><strong>Major:</strong> {major}</p>
      <p><strong>Year:</strong> {year}</p>
      <p><strong>GPA:</strong> {gpa}</p>
    </article>
  );
}

function StudentDirectory() {
  return (
    <section className="student-directory" id="students">
      <div className="directory-heading">
        <span className="section-label">02 / OUR STUDENTS</span>
        <h2>Student <span>Directory.</span></h2>
        <p>Meet our students and explore their academic profiles.</p>
      </div>

      <div className="directory-grid">
        {students.map((student) => (
          <StudentProfileCard
            key={student.studentId}
            {...student}
          />
        ))}
      </div>
    </section>
  );
}

export default StudentDirectory;