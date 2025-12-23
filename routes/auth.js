const express = require('express')
const router = express.Router()
const Admin = require('../models/admin')

router.post('/login', async (req, res) => {
  try {
    const { name, password } = req.body
    if (!name?.trim() || !password?.trim()) {
      return res
        .status(400)
        .json({ message: 'Name and password are required to login.' })
    }

    const admin = await Admin.findOne({ name: name.trim() })
    if (!admin || admin.password !== password) {
      return res.status(401).json({ message: 'Invalid credentials.' })
    }

    res.json({
      user: {
        id: admin._id.toString(),
        name: admin.name,
        role: admin.role,
      },
    })
  } catch (error) {
    console.error('[backend/routes/auth] Login failed', error)
    res.status(500).json({ message: 'Unable to login right now.' })
  }
})

module.exports = router
