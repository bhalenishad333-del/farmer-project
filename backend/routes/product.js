const router = require('express').Router()
const Product = require('../models/Product')
const auth = require("../middleware/auth")

// Add product
router.post('/add', async (req, res) => {
  try {
    const product = new Product(req.body)
    await product.save()
    res.json(product)
  } catch (err) {
    res.status(500).json(err)
  }
})
router.delete('/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id)
    res.json({ message: "Deleted" })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Get all products
router.get('/all', async (req, res) => {
  try {
    const products = await Product.find()
    res.json(products)
  } catch (err) {
    res.status(500).json(err)
  }
})

module.exports = router