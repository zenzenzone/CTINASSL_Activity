import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Intro.css'

const BOOT_LINES = [
  '> INITIALIZING GAMEHUB...',
  '> LOADING INVENTORY...',
  '> CONNECTING TO STORE...',
  '> PLAYER 1 READY',
]

const OPTIONS = [
  { key: 'Consoles', icon: '🕹️', sub: 'Start your setup' },
  { key: 'Controllers', icon: '🎮', sub: 'Wired and wireless' },
  { key: 'Disks', icon: '💿', sub: 'Games on disc' },
  { key: 'Peripherals', icon: '🎧', sub: 'Headsets, keyboards, mice' },
]

function Intro() {
  const navigate = useNavigate()
  const [phase, setPhase] = useState('boot')
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (phase !== 'boot') return
    const id = setInterval(() => setShown((n) => Math.min(n + 1, BOOT_LINES.length)), 650)
    return () => clearInterval(id)
  }, [phase])

  useEffect(() => {
    if (phase === 'boot' && shown >= BOOT_LINES.length) {
      const t = setTimeout(() => setPhase('select'), 800)
      return () => clearTimeout(t)
    }
  }, [shown, phase])

  return (
    <div className="intro">
      <div className="intro-grid" />
      <div className="intro-scan" />

      {phase === 'boot' ? (
        <div className="intro-boot">
          <h1 className="intro-logo">GAME<span>HUB</span></h1>
          <div className="intro-lines">
            {BOOT_LINES.slice(0, shown).map((line) => (
              <p key={line}>{line}</p>
            ))}
            <span className="intro-caret">_</span>
          </div>
          <div className="intro-bar">
            <div style={{ width: (shown / BOOT_LINES.length) * 100 + '%' }} />
          </div>
          <button className="intro-skip" onClick={() => setPhase('select')}>SKIP ›</button>
        </div>
      ) : (
        <div className="intro-select">
          <span className="intro-small">SELECT YOUR LOADOUT</span>
          <h1>WHAT ARE YOU <span>LOOKING FOR?</span></h1>

          <div className="intro-options">
            {OPTIONS.map((opt, i) => (
              <button
                key={opt.key}
                className="intro-card"
                style={{ '--i': i }}
                onClick={() => navigate('/shop?category=' + opt.key)}
              >
                <span className="intro-icon">{opt.icon}</span>
                <strong>{opt.key}</strong>
                <small>{opt.sub}</small>
              </button>
            ))}
          </div>

          <div className="intro-links">
            <button onClick={() => navigate('/shop')}>Browse everything</button>
            <button onClick={() => navigate('/home')}>Go to home page</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Intro
