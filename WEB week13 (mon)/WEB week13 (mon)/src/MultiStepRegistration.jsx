
import { useState } from 'react'

const initialForm = {
  name: '',
  email: '',
  username: '',
  password: '',
  confirmPassword: '',
  role: '',
  newsletter: false,
}

function MultiStepRegistration() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const updateField = (e) => {
    const { name, value, type, checked } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const errors = {
    name:
      form.name.trim().length < 2
        ? 'Name must be at least 2 characters.'
        : '',
    email:
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
        ? 'Please enter a valid email address.'
        : '',
    username:
      form.username.length < 3 || /\s/.test(form.username)
        ? 'Username needs at least 3 characters and no spaces.'
        : '',
    password:
      form.password.length < 8
        ? 'Password must be at least 8 characters.'
        : '',
    confirmPassword:
      form.confirmPassword !== form.password
        ? 'Passwords do not match.'
        : '',
    role: !form.role ? 'Please select a role.' : '',
  }

  const stepIsValid = () => {
    if (step === 1) {
      return !errors.name && !errors.email
    }

    if (step === 2) {
      return (
        !errors.username &&
        !errors.password &&
        !errors.confirmPassword
      )
    }

    return !errors.role
  }

  const nextStep = () => {
    if (stepIsValid()) {
      setStep((prev) => Math.min(prev + 1, 3))
    }
  }

  const previousStep = () => {
    setStep((prev) => Math.max(prev - 1, 1))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!stepIsValid()) return

    console.log(form)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="wizard-card">
        <h2>Registration Complete! ♡</h2>
        <p>Your information has been submitted successfully.</p>
        <button
          type="button"
          className="wizard-btn"
          onClick={() => {
            setForm(initialForm)
            setStep(1)
            setSubmitted(false)
          }}
        >
          Register Another Account
        </button>
      </section>
    )
  }

  return (
    <section className="wizard-card">
      <div className="wizard-heading">
        <p className="eyebrow">JOIN OUR COMMUNITY ✦</p>
        <h2>Registration Wizard</h2>
        <p>Complete the three steps to register.</p>
      </div>

      <div className="wizard-progress">
        <span>Step {step} of 3</span>
        <div className="progress-segments">
          {[1, 2, 3].map((number) => (
            <div
              key={number}
              className={step >= number ? 'segment active' : 'segment'}
            />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {step === 1 && (
          <div className="wizard-fields">
            <h3>Step 1 — Personal Information</h3>

            <div className="form-group">
              <label htmlFor="wizard-name">Full Name</label>
              <input
                id="wizard-name"
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder="Enter your name"
                className={form.name && errors.name ? 'invalid' : ''}
              />
              {form.name && errors.name && <small>{errors.name}</small>}
            </div>

            <div className="form-group">
              <label htmlFor="wizard-email">Email Address</label>
              <input
                id="wizard-email"
                type="email"
                name="email"
                value={form.email}
                onChange={updateField}
                placeholder="Enter your email"
                className={form.email && errors.email ? 'invalid' : ''}
              />
              {form.email && errors.email && <small>{errors.email}</small>}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="wizard-fields">
            <h3>Step 2 — Account Setup</h3>

            <div className="form-group">
              <label htmlFor="wizard-username">Username</label>
              <input
                id="wizard-username"
                name="username"
                value={form.username}
                onChange={updateField}
                placeholder="Choose a username"
                className={form.username && errors.username ? 'invalid' : ''}
              />
              {form.username && errors.username && (
                <small>{errors.username}</small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="wizard-password">Password</label>
              <input
                id="wizard-password"
                type="password"
                name="password"
                value={form.password}
                onChange={updateField}
                placeholder="At least 8 characters"
                className={form.password && errors.password ? 'invalid' : ''}
              />
              {form.password && errors.password && (
                <small>{errors.password}</small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="wizard-confirm">Confirm Password</label>
              <input
                id="wizard-confirm"
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={updateField}
                placeholder="Enter your password again"
                className={
                  form.confirmPassword && errors.confirmPassword
                    ? 'invalid'
                    : ''
                }
              />
              {form.confirmPassword && errors.confirmPassword && (
                <small>{errors.confirmPassword}</small>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="wizard-fields">
            <h3>Step 3 — Preferences</h3>

            <div className="form-group">
              <label>Select Your Role</label>

              <div className="wizard-options">
                {['Student', 'TA', 'Instructor'].map((role) => (
                  <label key={role}>
                    <input
                      type="radio"
                      name="role"
                      value={role}
                      checked={form.role === role}
                      onChange={updateField}
                    />
                    {role}
                  </label>
                ))}
              </div>

              {errors.role && <small>{errors.role}</small>}
            </div>

            <div className="form-group">
              <label className="newsletter-option">
                <input
                  type="checkbox"
                  name="newsletter"
                  checked={form.newsletter}
                  onChange={updateField}
                />
                Subscribe to newsletter
              </label>
            </div>

            <div className="review-summary">
              <h3>Review Your Information</h3>

              <div><strong>Name:</strong> {form.name}</div>
              <div><strong>Email:</strong> {form.email}</div>
              <div><strong>Username:</strong> {form.username}</div>
              <div><strong>Password:</strong> {'•'.repeat(form.password.length)}</div>
              <div><strong>Role:</strong> {form.role || 'Not selected'}</div>
              <div>
                <strong>Newsletter:</strong>{' '}
                {form.newsletter ? 'Subscribed' : 'Not subscribed'}
              </div>
            </div>
          </div>
        )}

        <div className="wizard-navigation">
          {step > 1 && (
            <button
              type="button"
              className="wizard-btn secondary"
              onClick={previousStep}
            >
              ← Previous
            </button>
          )}

          {step < 3 ? (
            <button
              type="button"
              className="wizard-btn"
              onClick={nextStep}
              disabled={!stepIsValid()}
            >
              Next →
            </button>
          ) : (
            <button
              type="submit"
              className="wizard-btn"
              disabled={!stepIsValid()}
            >
              Submit Registration ♡
            </button>
          )}
        </div>
      </form>
    </section>
  )
}

export default MultiStepRegistration
