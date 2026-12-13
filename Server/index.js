require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
// Add this near your other route imports
const userRoutes = require('./routes/userRoutes');

const app = express()

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/health', (req, res) => res.json({ ok: true }))
app.use('/api/products', require('./routes/products'))

app.use('/api/users', userRoutes);

// unknown route
app.use((req, res) => res.status(404).json({ message: 'Route not found' }))

// any error that slips through
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ message: 'Server error' })
})

const PORT = process.env.PORT || 5000

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected')
    app.listen(PORT, () => console.log('Server running on http://localhost:' + PORT))
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message)
    process.exit(1)
  })
