import { useState } from 'react'

export default function PasswordModule() {
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)

  return (
    <div className="module">
      <div className="module-header">
        <div>
          <p className="module-tag">FIG. 05 — ACCESS CODE</p>
          <h3 className="module-title">Show / Hide Password</h3>
        </div>
        <span className={`led ${password ? 'on' : ''}`} />
      </div>

      <div className="module-body">
        <label className="field-label">Enter password</label>
        <div className="input-with-action">
          <input
            className="input"
            type={visible ? 'text' : 'password'}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button className="btn" onClick={() => setVisible((v) => !v)} style={{ alignSelf: 'center' }}>
          {visible ? 'Hide Password' : 'Show Password'}
        </button>
      </div>
    </div>
  )
}
