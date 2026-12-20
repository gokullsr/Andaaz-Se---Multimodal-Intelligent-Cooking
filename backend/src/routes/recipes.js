const express = require('express')
const recipeController = require('../controllers/recipeController')
const requireDatabase = require('../middleware/requireDatabase')
const validateObjectId = require('../middleware/validateObjectId')
const validateRecipePayload = require('../middleware/validateRecipePayload')

const router = express.Router()

router.post('/', validateRecipePayload, requireDatabase, recipeController.createRecipe)
router.get('/', requireDatabase, recipeController.listRecipes)
router.get('/:id', validateObjectId, requireDatabase, recipeController.getRecipe)
router.delete('/:id', validateObjectId, requireDatabase, recipeController.deleteRecipe)

module.exports = router
