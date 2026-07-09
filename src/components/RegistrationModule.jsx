import { useState } from 'react'

export default function RegistrationModule() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [submitted, setSubmitted] = useState(null)

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.password) return
    setSubmitted({ ...form })
  }

  const display = submitted ?? form

  return (
    <div className="module">
      <div className="module-header">
        <div>
          <p className="module-tag">FIG. 06 — INTAKE</p>
          <h3 className="module-title">User Registration</h3>
        </div>
        <span className={`led ${submitted ? 'on' : ''}`} />
      </div>

      <div className="module-body">
        <input
          className="input"
          type="text"
          placeholder="Enter name"
          value={form.name}
          onChange={update('name')}
        />
        <input
          className="input"
          type="email"
          placeholder="Enter email"
          value={form.email}
          onChange={update('email')}
        />
        <input
          className="input"
          type="password"
          placeholder="Enter password"
          value={form.password}
          onChange={update('password')}
        />
        <button className="btn btn-primary" onClick={handleSubmit} style={{ alignSelf: 'flex-start' }}>
          Submit
        </button>

        <hr className="divider" />

        <p className="field-label" style={{ marginBottom: -4 }}>
          Preview {submitted && '· confirmed'}
        </p>
        <div className="preview">
          <div>
            <strong>Name:</strong> <span className={display.name ? 'filled' : ''}>{display.name || '—'}</span>
          </div>
          <div>
            <strong>Email:</strong> <span className={display.email ? 'filled' : ''}>{display.email || '—'}</span>
          </div>
          <div>
            <strong>Password:</strong>{' '}
            <span className={display.password ? 'filled' : ''}>
              {display.password ? '•'.repeat(display.password.length) : '—'}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
