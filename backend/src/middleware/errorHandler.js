const mongoose = require('mongoose')
const ApiError = require('../utils/ApiError')

function getDatabaseError(error) {
  return [
    'MongoNetworkError',
    'MongoServerSelectionError',
    'MongoNotConnectedError',
    'MongooseServerSelectionError',
  ].includes(error.name)
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error)
  }

  let statusCode = 500
  let code = 'INTERNAL_SERVER_ERROR'
  let message = 'An unexpected error occurred'
  let details

  if (error instanceof ApiError) {
    statusCode = error.statusCode
    code = error.code
    message = error.message
    details = error.details
  } else if (error instanceof mongoose.Error.ValidationError) {
    statusCode = 400
    code = 'VALIDATION_ERROR'
    message = 'Recipe data failed validation'
    details = Object.values(error.errors).map(({ path, message: detail }) => ({ path, message: detail }))
  } else if (error instanceof mongoose.Error.CastError) {
    statusCode = 400
    code = 'VALIDATION_ERROR'
    message = 'Recipe data contains an invalid value'
    details = [{ path: error.path, message: error.message }]
  } else if (error.code === 11000) {
    statusCode = 409
    code = 'DUPLICATE_RESOURCE'
    message = 'A recipe with the same unique value already exists'
  } else if (getDatabaseError(error)) {
    statusCode = 503
    code = 'DATABASE_UNAVAILABLE'
    message = 'Recipe storage is temporarily unavailable'
  } else if (error.type === 'entity.parse.failed') {
    statusCode = 400
    code = 'INVALID_JSON'
    message = 'Request body contains invalid JSON'
  } else if (error.status === 413) {
    statusCode = 413
    code = 'PAYLOAD_TOO_LARGE'
    message = 'Request body exceeds the allowed size'
  }

  if (statusCode >= 500 && code !== 'DATABASE_UNAVAILABLE') {
    console.error('Unhandled API error:', error)
  }

  const responseError = { code, message }
  if (details) {
    responseError.details = details
  }

  res.status(statusCode).json({ success: false, error: responseError })
}

module.exports = errorHandler
