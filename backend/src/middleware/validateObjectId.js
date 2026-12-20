const ApiError = require('../utils/ApiError')

const objectIdPattern = /^[a-f\d]{24}$/i

function validateObjectId(req, res, next) {
  if (!objectIdPattern.test(req.params.id)) {
    return next(new ApiError(400, 'INVALID_RECIPE_ID', 'Recipe ID must be a 24-character MongoDB ObjectId'))
  }

  next()
}

module.exports = validateObjectId
