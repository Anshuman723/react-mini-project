import { useEffect, useState } from 'react'
import CounterModule from './components/CounterModule.jsx'
import AckModule from './components/AckModule.jsx'
import GreetingModule from './components/GreetingModule.jsx'
import ThemeModule from './components/ThemeModule.jsx'
import PasswordModule from './components/PasswordModule.jsx'
import RegistrationModule from './components/RegistrationModule.jsx'

export default function App() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return (
    <div className="page">
      <header className="page-header">
        <p className="eyebrow">Spec Sheet No. 004 / React Mini Modules</p>
        <h1 className="page-title">Component Bench</h1>
        <p className="page-sub">
          Six self-contained React modules — state, forms, and toggles — each documented like a
          schematic panel.
        </p>
      </header>

      <div className="grid">
        <CounterModule />
        <AckModule />
        <GreetingModule />
        <ThemeModule theme={theme} onToggle={toggleTheme} />
        <PasswordModule />
        <RegistrationModule />
      </div>

      <p className="footer-note">
        DRAWN IN REACT · ALL MODULES ARE FULLY FUNCTIONAL · LED = ACTIVE STATE INDICATOR
      </p>
    </div>
  )
}
