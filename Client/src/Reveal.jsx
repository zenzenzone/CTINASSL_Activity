import { useEffect, useRef, useState } from 'react'

function Reveal({ children }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={'reveal' + (seen ? ' in-view' : '')}>
      {children}
    </div>
  )
}

export default Reveal
