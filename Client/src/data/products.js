import headset from '../assets/headset.jpg'
import keyboard from '../assets/keyboard.jpg'
import mouse from '../assets/mouse.jpg'
import controller from '../assets/controller.jpg'
import consoleImg from '../assets/console.jpg'
import categoryHeadset from '../assets/category-headset.jpg'
import categoryKeyboard from '../assets/category-keyboard.jpg'
import categoryAccessories from '../assets/category-accessories.jpg'

// Placeholder disc art (swap for real cover images later)
function disc(c1, c2) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${c1}'/><stop offset='1' stop-color='${c2}'/></linearGradient></defs><rect width='200' height='200' fill='#f7f8fc'/><circle cx='100' cy='100' r='82' fill='url(#g)'/><path d='M40 85 A65 65 0 0 1 110 38' stroke='white' stroke-opacity='.5' stroke-width='6' fill='none' stroke-linecap='round'/><circle cx='100' cy='100' r='24' fill='#f7f8fc'/><circle cx='100' cy='100' r='8' fill='#cfd6ea'/></svg>`
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}

export const discImage = disc('#174ea6', '#f5c542')

// Temporary local data. Later this gets replaced by a fetch to the Express API.
const products = [
  { id: 1, name: 'Gaming Headset', category: 'Peripherals', price: 1499, image: headset, tag: 'BEST SELLER', description: 'Immersive gaming audio with a comfortable fit for long sessions.' },
  { id: 2, name: 'Mechanical Keyboard', category: 'Peripherals', price: 2499, image: keyboard, tag: 'POPULAR', description: 'Tactile mechanical switches built for fast, accurate typing and gaming.' },
  { id: 3, name: 'Gaming Mouse', category: 'Peripherals', price: 999, image: mouse, tag: 'NEW', description: 'Precise sensor and comfortable grip for competitive play.' },
  { id: 4, name: 'Gaming Controller', category: 'Controllers', price: 1899, image: controller, tag: 'FEATURED', description: 'Responsive controller with a great feel for any game.' },
  { id: 5, name: 'Gaming Console', category: 'Consoles', price: 24999, image: consoleImg, description: 'Everything you need to start playing right out of the box.' },
  { id: 6, name: 'Gaming Headset Pro', category: 'Peripherals', price: 2999, image: categoryHeadset, description: 'Upgraded drivers and a noise-cancelling mic for clear comms.' },
  { id: 7, name: 'RGB Keyboard', category: 'Peripherals', price: 3299, image: categoryKeyboard, description: 'Per-key RGB lighting with a sturdy build.' },
  { id: 8, name: 'Gaming Accessories', category: 'Peripherals', price: 1299, image: categoryAccessories, description: 'Handy add-ons to complete your setup.' },
  { id: 9, name: 'Pro Wireless Controller', category: 'Controllers', price: 3499, image: controller, tag: 'NEW', description: 'Low-latency wireless controller with a long battery life.' },
  { id: 10, name: 'Action Adventure Disc', category: 'Disks', price: 2499, image: disc('#174ea6', '#f5c542'), description: 'A big open-world adventure on disc.' },
  { id: 11, name: 'Racing Collection Disc', category: 'Disks', price: 1999, image: disc('#c0392b', '#f5c542'), description: 'Fast cars, tight tracks, and online races.' },
  { id: 12, name: 'Sports Season Disc', category: 'Disks', price: 2299, image: disc('#1e8449', '#174ea6'), description: 'The full season with updated rosters.' },
]

export default products
