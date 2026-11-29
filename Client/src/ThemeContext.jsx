import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

function loadTheme() {
  try {
    return localStorage.getItem('gamehub-theme') || 'night'
  } catch {
    return 'night'
  }
}

// apply saved theme immediately so there is no flash of the wrong mode
document.documentElement.dataset.theme = loadTheme()

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(loadTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('gamehub-theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  function toggleTheme() {
    setTheme((t) => (t === 'night' ? 'day' : 'night'))
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  return useContext(ThemeContext)
}
