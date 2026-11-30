// Run with: npm run seed
// WARNING: this wipes the products collection and reloads the list below.
require('dotenv').config()
const mongoose = require('mongoose')
const Product = require('./models/Product')

// image paths point to files in Client/public/images (we set that up in the next step)
const products = [
  { name: 'Gaming Headset', category: 'Peripherals', price: 1499, image: '/images/headset.jpg', tag: 'BEST SELLER', description: 'Immersive gaming audio with a comfortable fit for long sessions.' },
  { name: 'Mechanical Keyboard', category: 'Peripherals', price: 2499, image: '/images/keyboard.jpg', tag: 'POPULAR', description: 'Tactile mechanical switches built for fast, accurate typing and gaming.' },
  { name: 'Gaming Mouse', category: 'Peripherals', price: 999, image: '/images/mouse.jpg', tag: 'NEW', description: 'Precise sensor and comfortable grip for competitive play.' },
  { name: 'Gaming Controller', category: 'Controllers', price: 1899, image: '/images/controller.jpg', tag: 'FEATURED', description: 'Responsive controller with a great feel for any game.' },
  { name: 'Gaming Console', category: 'Consoles', price: 24999, image: '/images/console.jpg', description: 'Everything you need to start playing right out of the box.' },
  { name: 'Gaming Headset Pro', category: 'Peripherals', price: 2999, image: '/images/category-headset.jpg', description: 'Upgraded drivers and a noise-cancelling mic for clear comms.' },
  { name: 'RGB Keyboard', category: 'Peripherals', price: 3299, image: '/images/category-keyboard.jpg', description: 'Per-key RGB lighting with a sturdy build.' },
  { name: 'Gaming Accessories', category: 'Peripherals', price: 1299, image: '/images/category-accessories.jpg', description: 'Handy add-ons to complete your setup.' },
  { name: 'Pro Wireless Controller', category: 'Controllers', price: 3499, image: '/images/controller.jpg', tag: 'NEW', description: 'Low-latency wireless controller with a long battery life.' },
  { name: 'Action Adventure Disc', category: 'Disks', price: 2499, description: 'A big open-world adventure on disc.' },
  { name: 'Racing Collection Disc', category: 'Disks', price: 1999, description: 'Fast cars, tight tracks, and online races.' },
  { name: 'Sports Season Disc', category: 'Disks', price: 2299, description: 'The full season with updated rosters.' },
]

async function seed() {
  await mongoose.connect(process.env.MONGO_URI)
  await Product.deleteMany({})
  await Product.insertMany(products)
  console.log('Seeded ' + products.length + ' products')
  await mongoose.disconnect()
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
