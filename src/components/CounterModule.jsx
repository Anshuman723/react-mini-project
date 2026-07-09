import { useState } from 'react'

export default function CounterModule() {
  const [count, setCount] = useState(0)

  return (
    <div className="module">
      <div className="module-header">
        <div>
          <p className="module-tag">FIG. 01 — COUNTER</p>
          <h3 className="module-title">State Increment</h3>
        </div>
        <span className={`led ${count !== 0 ? 'on' : ''}`} />
      </div>

      <div className="module-body">
        <div className="readout">{count}</div>
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <button className="btn" onClick={() => setCount((c) => c - 1)}>
            − Decrement
          </button>
          <button className="btn" onClick={() => setCount((c) => c + 1)}>
            + Increment
          </button>
        </div>
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <button className="btn" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}
