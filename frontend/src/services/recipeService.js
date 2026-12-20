import apiClient from './apiClient'

export async function createRecipe(recipeData) {
  const { data } = await apiClient.post('/recipes', recipeData)
  return data.data
}

export async function getRecipes() {
  const { data } = await apiClient.get('/recipes')
  return data.data
}

export async function getRecipe(recipeId) {
  const { data } = await apiClient.get(`/recipes/${encodeURIComponent(recipeId)}`)
  return data.data
}

export async function deleteRecipe(recipeId) {
  const { data } = await apiClient.delete(`/recipes/${encodeURIComponent(recipeId)}`)
  return data.data
}
