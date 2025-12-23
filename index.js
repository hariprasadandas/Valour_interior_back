require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const authRoutes = require('./routes/auth')
const quotesRoutes = require('./routes/quotes')

const app = express()
const PORT = process.env.SERVER_PORT || 5000
const mongoUri = process.env.MONGODB_URI

if (!mongoUri) {
  console.warn(
    '[backend] Missing MONGODB_URI in environment. Please add it to your .env file.',
  )
}

app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/quotes', quotesRoutes)

const startServer = async () => {
  try {
    if (!mongoUri) {
      throw new Error('MONGODB_URI not configured.')
    }

    const mongooseOptions = {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 10000,
    }

    console.log('[backend] Attempting to connect to MongoDB Atlas...')
    await mongoose.connect(mongoUri, mongooseOptions)
    console.log('[backend] ✅ Successfully connected to MongoDB Atlas')

    app.listen(PORT, () => {
      console.log(`[backend] Listening on http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('[backend] ❌ Failed to start server')
    console.error('[backend] Error details:', error.message)

    if (error.name === 'MongooseServerSelectionError') {
      console.error('\n[backend] 🔧 Troubleshooting steps:')
      console.error('1. Check your IP whitelist in MongoDB Atlas:')
      console.error('   - Go to: https://cloud.mongodb.com/')
      console.error('   - Navigate to: Network Access → IP Access List')
      console.error('   - Add your current IP address (or use 0.0.0.0/0 for development)')
      console.error('2. Verify your MONGODB_URI in .env file is correct')
      console.error('3. Check if your MongoDB Atlas cluster is running')
      console.error('4. Ensure your connection string includes proper authentication')
    }

    process.exit(1)
  }
}

startServer()
