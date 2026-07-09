import { useState } from 'react'

const REPLIES = ['Roger That', 'Copy That', 'Affirmative', 'Standing By', 'Acknowledged']

export default function AckModule() {
  const [index, setIndex] = useState(0)
  const [pulses, setPulses] = useState(0)

  const handleClick = () => {
    setIndex((i) => (i + 1) % REPLIES.length)
    setPulses((p) => p + 1)
  }

  return (
    <div className="module">
      <div className="module-header">
        <div>
          <p className="module-tag">FIG. 02 — RADIO ACK</p>
          <h3 className="module-title">Transmission Reply</h3>
        </div>
        <span className={`led ${pulses > 0 ? 'on' : ''}`} />
      </div>

      <div className="module-body" style={{ alignItems: 'center' }}>
        <button className="btn btn-primary" onClick={handleClick}>
          📡 {REPLIES[index]}
        </button>
        <p className="status-line" style={{ textAlign: 'center' }}>
          {pulses > 0 ? `transmissions sent: ${pulses}` : 'awaiting first transmission'}
        </p>
      </div>
    </div>
  )
}
