const express = require('express')
const { getDatabaseStatus } = require('../config/database')

const router = express.Router()

router.get('/', (req, res) => {
  const database = getDatabaseStatus()
  const status = database.connected ? 'ok' : 'degraded'

  res.status(database.connected ? 200 : 503).json({
    status,
    service: 'backend',
    database,
  })
})

module.exports = router
