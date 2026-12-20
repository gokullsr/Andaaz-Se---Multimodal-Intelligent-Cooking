const ApiError = require('../utils/ApiError')
const recipeService = require('../services/recipeService')

async function createRecipe(req, res) {
  const recipe = await recipeService.createRecipe(req.body)
  res.status(201).json({
    success: true,
    data: recipe,
  })
}

async function listRecipes(req, res) {
  const recipes = await recipeService.listRecipes()
  res.status(200).json({
    success: true,
    data: recipes,
  })
}

async function getRecipe(req, res) {
  const recipe = await recipeService.findRecipeById(req.params.id)

  if (!recipe) {
    throw new ApiError(404, 'RECIPE_NOT_FOUND', 'Recipe was not found')
  }

  res.status(200).json({
    success: true,
    data: recipe,
  })
}

async function deleteRecipe(req, res) {
  const recipe = await recipeService.deleteRecipeById(req.params.id)

  if (!recipe) {
    throw new ApiError(404, 'RECIPE_NOT_FOUND', 'Recipe was not found')
  }

  res.status(200).json({
    success: true,
    data: { id: recipe.id },
    message: 'Recipe deleted successfully',
  })
}

module.exports = {
  createRecipe,
  deleteRecipe,
  getRecipe,
  listRecipes,
}
