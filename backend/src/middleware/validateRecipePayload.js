const ApiError = require('../utils/ApiError')

const allowedFields = new Set([
  'recipeName',
  'originalVideoKey',
  'language',
  'status',
  'transcript',
  'ingredients',
  'steps',
  'cookingImages',
  'traditionalExpressions',
])

function validateRecipePayload(req, res, next) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return next(new ApiError(400, 'INVALID_REQUEST', 'Request body must be a JSON object'))
  }

  const unsupportedFields = Object.keys(req.body).filter((field) => !allowedFields.has(field))

  if (unsupportedFields.length > 0) {
    return next(new ApiError(
      400,
      'INVALID_REQUEST',
      'Request contains unsupported fields',
      unsupportedFields,
    ))
  }

  next()
}

module.exports = validateRecipePayload
