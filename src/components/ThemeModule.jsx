export default function ThemeModule({ theme, onToggle }) {
  const isLight = theme === 'light'

  return (
    <div className="module">
      <div className="module-header">
        <div>
          <p className="module-tag">FIG. 04 — DISPLAY MODE</p>
          <h3 className="module-title">Theme Toggle</h3>
        </div>
        <span className="led on" />
      </div>

      <div className="module-body">
        <div className="swatch">{isLight ? 'LIGHT MODE' : 'DARK MODE'}</div>
        <button className="btn" onClick={onToggle} style={{ alignSelf: 'center' }}>
          Toggle Theme
        </button>
      </div>
    </div>
  )
}
