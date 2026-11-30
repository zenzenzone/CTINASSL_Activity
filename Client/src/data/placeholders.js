// Fallback pictures for products that have no image URL yet
function svgUri(svg) {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}

export const discImage = svgUri(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#174ea6'/><stop offset='1' stop-color='#f5c542'/></linearGradient></defs><rect width='200' height='200' fill='#f7f8fc'/><circle cx='100' cy='100' r='82' fill='url(#g)'/><path d='M40 85 A65 65 0 0 1 110 38' stroke='white' stroke-opacity='.5' stroke-width='6' fill='none' stroke-linecap='round'/><circle cx='100' cy='100' r='24' fill='#f7f8fc'/><circle cx='100' cy='100' r='8' fill='#cfd6ea'/></svg>"
)

const ICONS = { Consoles: '🕹️', Controllers: '🎮', Peripherals: '🎧' }

export function placeholderImage(category) {
  if (category === 'Disks') return discImage
  const icon = ICONS[category] || '🎮'
  return svgUri(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><rect width='200' height='200' fill='#eef4ff'/><text x='100' y='125' font-size='90' text-anchor='middle'>" + icon + '</text></svg>'
  )
}

// Use on <img>: if the picture fails to load, show the placeholder instead
export function onImgError(category) {
  return (e) => {
    e.currentTarget.onerror = null
    e.currentTarget.src = placeholderImage(category)
  }
}
