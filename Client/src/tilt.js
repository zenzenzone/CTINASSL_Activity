// Spread onto a card: <div className="tilt" {...tiltProps}>
export const tiltProps = {
  onMouseMove(e) {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg')
    el.style.setProperty('--rx', (-y * 14).toFixed(2) + 'deg')
  },
  onMouseLeave(e) {
    e.currentTarget.style.setProperty('--rx', '0deg')
    e.currentTarget.style.setProperty('--ry', '0deg')
  },
}
