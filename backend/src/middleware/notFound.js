const ApiError = require('../utils/ApiError')

function notFound(req, res, next) {
  next(new ApiError(404, 'NOT_FOUND', 'The requested API resource was not found'))
}

module.exports = notFound
