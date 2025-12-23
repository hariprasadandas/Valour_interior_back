const express = require('express')
const router = express.Router()
const Quote = require('../models/quote')

// GET /api/quotes - list all quotes
router.get('/', async (req, res) => {
  try {
    const quotes = await Quote.find().sort({ createdAt: -1 })
    res.json(quotes)
  } catch (error) {
    console.error('[backend/routes/quotes] Failed to fetch quotes', error)
    res.status(500).json({ message: 'Failed to fetch quotes' })
  }
})

// GET /api/quotes/items - get unique categories or descriptions
router.get('/items', async (req, res) => {
  try {
    const { type, search } = req.query
    const quotes = await Quote.find().select('items')

    if (type === 'categories') {
      // Get unique categories
      const categories = new Set()
      quotes.forEach((quote) => {
        if (quote.items && Array.isArray(quote.items)) {
          quote.items.forEach((item) => {
            if (item.category && item.category.trim()) {
              categories.add(item.category.trim())
            }
          })
        }
      })
      let categoryArray = Array.from(categories).sort()

      // Filter by search term if provided
      if (search && search.trim()) {
        const searchLower = search.toLowerCase()
        categoryArray = categoryArray.filter((cat) =>
          cat.toLowerCase().includes(searchLower),
        )
      }

      return res.json({ items: categoryArray })
    } else if (type === 'descriptions') {
      // Get unique descriptions
      const descriptions = new Set()
      quotes.forEach((quote) => {
        if (quote.items && Array.isArray(quote.items)) {
          quote.items.forEach((item) => {
            if (item.description && item.description.trim()) {
              descriptions.add(item.description.trim())
            }
          })
        }
      })
      let descriptionArray = Array.from(descriptions).sort()

      // Filter by search term if provided
      if (search && search.trim()) {
        const searchLower = search.toLowerCase()
        descriptionArray = descriptionArray.filter((desc) =>
          desc.toLowerCase().includes(searchLower),
        )
      }

      return res.json({ items: descriptionArray })
    }

    res.status(400).json({ message: 'Invalid type parameter. Use "categories" or "descriptions".' })
  } catch (error) {
    console.error('[backend/routes/quotes] Failed to fetch items', error)
    res.status(500).json({ message: 'Failed to fetch items.' })
  }
})

// GET /api/quotes/:id - get a single quote
router.get('/:id', async (req, res) => {
  try {
    const quote = await Quote.findById(req.params.id)
    if (!quote) {
      return res.status(404).json({ message: 'Quotation not found.' })
    }
    res.json(quote)
  } catch (error) {
    console.error('[backend/routes/quotes] Failed to fetch quote', error)
    res.status(500).json({ message: 'Failed to fetch quotation.' })
  }
})

// POST /api/quotes - create a new quote
router.post('/', async (req, res) => {
  try {
    const payload = req.body
    if (!payload.quotationNumber || !payload.customer?.name) {
      return res
        .status(400)
        .json({ message: 'Quotation number and customer name are required.' })
    }

    const existing = await Quote.findOne({
      quotationNumber: payload.quotationNumber,
    })
    if (existing) {
      return res.status(409).json({
        message: 'Quotation number already exists. Please use a unique number.',
      })
    }

    const createdQuote = await Quote.create(payload)
    res.status(201).json(createdQuote)
  } catch (error) {
    console.error('[backend/routes/quotes] Failed to create quote', error)
    res
      .status(500)
      .json({ message: 'Failed to create quotation. Please try again.' })
  }
})

// PUT /api/quotes/:id - update a quote
router.put('/:id', async (req, res) => {
  try {
    const payload = req.body
    const updatedQuote = await Quote.findByIdAndUpdate(
      req.params.id,
      payload,
      { new: true, runValidators: true },
    )

    if (!updatedQuote) {
      return res.status(404).json({ message: 'Quotation not found.' })
    }

    res.json(updatedQuote)
  } catch (error) {
    console.error('[backend/routes/quotes] Failed to update quote', error)
    res.status(500).json({ message: 'Failed to update quotation.' })
  }
})

// DELETE /api/quotes/:id - delete a quote
router.delete('/:id', async (req, res) => {
  try {
    const deletedQuote = await Quote.findByIdAndDelete(req.params.id)

    if (!deletedQuote) {
      return res.status(404).json({ message: 'Quotation not found.' })
    }

    res.json({ message: 'Quotation deleted successfully.' })
  } catch (error) {
    console.error('[backend/routes/quotes] Failed to delete quote', error)
    res.status(500).json({ message: 'Failed to delete quotation.' })
  }
})

// PATCH /api/quotes/:id/status - update quote status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status, deliveredOn } = req.body
    if (!['Created', 'Sent', 'Delivered'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value.' })
    }

    const updatePayload = {
      status,
      deliveredOn: deliveredOn ? new Date(deliveredOn) : null,
    }

    const updatedQuote = await Quote.findByIdAndUpdate(
      req.params.id,
      updatePayload,
      { new: true },
    )

    if (!updatedQuote) {
      return res.status(404).json({ message: 'Quotation not found.' })
    }

    res.json(updatedQuote)
  } catch (error) {
    console.error('[backend/routes/quotes] Failed to update quote status', error)
    res.status(500).json({ message: 'Failed to update quotation status.' })
  }
})

module.exports = router
