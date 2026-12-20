const { getDatabaseStatus } = require('../config/database')
const ApiError = require('../utils/ApiError')

function requireDatabase(req, res, next) {
  if (!getDatabaseStatus().connected) {
    return next(new ApiError(
      503,
      'DATABASE_UNAVAILABLE',
      'Recipe storage is temporarily unavailable',
    ))
  }

  next()
}

module.exports = requireDatabase
