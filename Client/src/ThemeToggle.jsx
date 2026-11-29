import { useTheme } from './ThemeContext.jsx'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isNight = theme === 'night'

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={isNight ? 'Switch to day mode' : 'Switch to night mode'}
    >
      {isNight ? '🌙 NIGHT' : '☀️ DAY'}
    </button>
  )
}

export default ThemeToggle
