const cors = require('cors')
const express = require('express')
const errorHandler = require('./middleware/errorHandler')
const notFound = require('./middleware/notFound')
const healthRouter = require('./routes/health')
const recipesRouter = require('./routes/recipes')

const app = express()

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
}))
app.use(express.json({ limit: '1mb' }))
app.use('/api/health', healthRouter)
app.use('/api/recipes', recipesRouter)
app.use(notFound)
app.use(errorHandler)

module.exports = app
