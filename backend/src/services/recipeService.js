const Recipe = require('../models/Recipe')

function createRecipe(recipeData) {
  return Recipe.create(recipeData)
}

function listRecipes() {
  return Recipe.find().sort({ createdAt: -1 })
}

function findRecipeById(id) {
  return Recipe.findById(id)
}

function deleteRecipeById(id) {
  return Recipe.findByIdAndDelete(id)
}

module.exports = {
  createRecipe,
  deleteRecipeById,
  findRecipeById,
  listRecipes,
}
