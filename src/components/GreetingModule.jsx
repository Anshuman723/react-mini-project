import { useState } from 'react'

export default function GreetingModule() {
  const [name, setName] = useState('')

  return (
    <div className="module">
      <div className="module-header">
        <div>
          <p className="module-tag">FIG. 03 — IDENTITY</p>
          <h3 className="module-title">Operator Handle</h3>
        </div>
        <span className={`led ${name.trim() ? 'on' : ''}`} />
      </div>

      <div className="module-body">
        <label className="field-label">Enter name</label>
        <input
          className="input"
          type="text"
          placeholder="e.g. Ada"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <p className="status-line">
          {name.trim() ? `> welcome aboard, ${name.trim()}` : '> no operator identified'}
        </p>
      </div>
    </div>
  )
}
