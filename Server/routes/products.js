const router = require('express').Router()
const mongoose = require('mongoose')
const Product = require('../models/Product')

// small helper so errors in async routes reach the error handler
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)

const SORTS = {
  'price-low': { price: 1 },
  'price-high': { price: -1 },
  name: { name: 1 },
}

// GET /api/products?category=Disks&search=race&sort=price-low
router.get(
  '/',
  wrap(async (req, res) => {
    const { category, search, sort } = req.query
    const filter = {}
    if (category) filter.category = category
    if (search) filter.name = { $regex: search, $options: 'i' }

    const products = await Product.find(filter).sort(SORTS[sort] || { createdAt: 1 })
    res.json(products)
  })
)

// GET /api/products/:id
router.get(
  '/:id',
  wrap(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Product not found' })
    }
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json(product)
  })
)

// NOTE: create/update/delete are open for now.
// When login is real, we protect these so only an admin can use them.
router.post(
  '/',
  wrap(async (req, res) => {
    try {
      const product = await Product.create(req.body)
      res.status(201).json(product)
    } catch (err) {
      if (err.name === 'ValidationError') return res.status(400).json({ message: err.message })
      throw err
    }
  })
)

router.put(
  '/:id',
  wrap(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Product not found' })
    }
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json(product)
  })
)

router.delete(
  '/:id',
  wrap(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Product not found' })
    }
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json({ message: 'Deleted' })
  })
)

module.exports = router
