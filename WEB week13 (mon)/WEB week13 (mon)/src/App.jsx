import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MultiStepRegistration from './MultiStepRegistration'
import { useState } from 'react'
import './App.css'

const initialForm = {
  name: '',
  studentId: '',
  major: '',
  year: '',
  bio: '',
}

function StudentProfile() {
  const [form, setForm] = useState(initialForm)
  const [photo, setPhoto] = useState('')
  const [skills, setSkills] = useState([])
  const [skillInput, setSkillInput] = useState('')
  const [errors, setErrors] = useState({})
  const [profile, setProfile] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const handlePhoto = (e) => {
    const file = e.target.files[0]

    if (file) {
      if (!file.type.startsWith('image/')) {
        setErrors({ ...errors, photo: 'Please upload an image file.' })
        return
      }

      setPhoto(URL.createObjectURL(file))
      setErrors({ ...errors, photo: '' })
    }
  }

  const addSkill = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      const skill = skillInput.trim()

      if (skill && !skills.includes(skill)) {
        setSkills([...skills, skill])
      }

      setSkillInput('')
    }
  }

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter((skill) => skill !== skillToRemove))
  }

  const validate = () => {
    const newErrors = {}

    if (!form.name.trim()) newErrors.name = 'Name is required.'

    if (!/^\d{10}$/.test(form.studentId)) {
      newErrors.studentId = 'Student ID must be exactly 10 digits.'
    }

    if (!form.major) newErrors.major = 'Please select your major.'
    if (!form.year) newErrors.year = 'Please select your year.'
    if (!form.bio.trim()) newErrors.bio = 'Bio is required.'

    if (form.bio.length >= 200) {
      newErrors.bio = 'Bio must be under 200 characters.'
    }

    if (errors.photo) newErrors.photo = errors.photo

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (validate()) {
      setProfile({
        ...form,
        photo,
        skills,
      })
    } else {
      setProfile(null)
    }
  }

  const initials = form.name
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <main className="app">
      <header className="page-header">
        <p className="eyebrow">STUDENT PORTAL ✦</p>
        <h1>Student Profile Editor</h1>
        <p>Create and customize your student profile.</p>
      </header>

      <div className="content-grid">
        <form className="profile-form" onSubmit={handleSubmit} noValidate>
          <h2>Personal Information</h2>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <small>{errors.name}</small>}
          </div>

          <div className="form-group">
            <label>Student ID</label>
            <input
              type="text"
              name="studentId"
              placeholder="Enter your 10-digit ID"
              value={form.studentId}
              onChange={(e) =>
                setForm({ ...form, studentId: e.target.value })
              }
            />
            {errors.studentId && <small>{errors.studentId}</small>}
          </div>

          <div className="form-group">
            <label>Major</label>
            <select name="major" value={form.major} onChange={handleChange}>
              <option value="">Select your major</option>
              <option value="Computer Engineering">Computer Engineering</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Software Engineering">Software Engineering</option>
              <option value="Business Administration">Business Administration</option>
              <option value="Other">Other</option>
            </select>
            {errors.major && <small>{errors.major}</small>}
          </div>

          <div className="form-group">
            <label>Academic Year</label>
            <div className="radio-group">
              {[1, 2, 3, 4].map((year) => (
                <label key={year}>
                  <input
                    type="radio"
                    name="year"
                    value={year}
                    checked={form.year === String(year)}
                    onChange={handleChange}
                  />
                  Year {year}
                </label>
              ))}
            </div>
            {errors.year && <small>{errors.year}</small>}
          </div>

          <div className="form-group">
            <label>Bio</label>
            <textarea
              name="bio"
              placeholder="Tell us about yourself..."
              value={form.bio}
              onChange={handleChange}
              maxLength={200}
              rows={5}
            />
            <div className="character-count">
              {form.bio.length} / 200
            </div>
            {errors.bio && <small>{errors.bio}</small>}
          </div>

          <div className="form-group">
            <label>Profile Photo</label>
            <input type="file" accept="image/*" onChange={handlePhoto} />
            {errors.photo && <small>{errors.photo}</small>}
            {photo && (
              <img className="photo-preview" src={photo} alt="Preview" />
            )}
          </div>

          <div className="form-group">
            <label>Skills</label>
            <input
              type="text"
              placeholder="Type a skill and press Enter"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={addSkill}
            />

            <div className="skill-tags">
              {skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    aria-label={`Remove ${skill}`}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <button className="submit-btn" type="submit">
            Create My Profile →
          </button>
        </form>

        <section className="preview-section">
          <h2>Profile Preview</h2>

          {profile ? (
            <div className="preview-card">
              {profile.photo ? (
                <img src={profile.photo} alt={profile.name} />
              ) : (
                <div className="initials">{initials}</div>
              )}

              <h3>{profile.name}</h3>
              <p className="preview-id">ID: {profile.studentId}</p>
              <p>{profile.major}</p>
              <p>Year {profile.year}</p>

              <div className="preview-bio">
                <h4>About Me</h4>
                <p>{profile.bio}</p>
                <span>{profile.bio.length} / 200 characters</span>
              </div>

              <h4>Skills</h4>
              <div className="skill-tags">
                {profile.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="empty-preview">
              <div className="empty-icon">♡</div>
              <h3>Your profile will appear here</h3>
              <p>Complete the form and submit to see your profile.</p>
            </div>
          )}
        </section>
            </div>


    </main>
  )
}
function App() {
  return (
    <BrowserRouter basename="/WEB-PORGRAMMING/week13-mon">
      <Routes>
        <Route path="/" element={<StudentProfile />} />
        <Route path="/registration" element={<MultiStepRegistration />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App