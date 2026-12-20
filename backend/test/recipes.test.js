const assert = require('node:assert/strict')
const { once } = require('node:events')
const { test } = require('node:test')

require('dotenv').config()

process.env.MONGODB_URI = process.env.MONGODB_TEST_URI
  || 'mongodb://127.0.0.1:27017/andaaz_se_test'
process.env.PORT = '0'

const mongoose = require('mongoose')
const { connectDatabase } = require('../src/config/database')
const Recipe = require('../src/models/Recipe')
const startServer = require('../src/server')

test('recipe API CRUD, validation, and database failure behavior', async () => {
  const server = startServer()
  await once(server, 'listening')

  if (mongoose.connection.readyState !== 1) {
    await once(mongoose.connection, 'connected')
  }

  await Recipe.deleteMany({})

  const address = server.address()
  const baseUrl = `http://127.0.0.1:${address.port}`

  async function request(path, options) {
    const response = await fetch(`${baseUrl}${path}`, options)
    return { response, body: await response.json() }
  }

  try {
    const health = await request('/api/health')
    assert.equal(health.response.status, 200)
    assert.equal(health.body.status, 'ok')
    assert.equal(health.body.database.connected, true)

    const emptyList = await request('/api/recipes')
    assert.equal(emptyList.response.status, 200)
    assert.deepEqual(emptyList.body.data, [])

    const invalidPayload = await request('/api/recipes', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ recipeName: 'Missing video key' }),
    })
    assert.equal(invalidPayload.response.status, 400)
    assert.equal(invalidPayload.body.error.code, 'VALIDATION_ERROR')

    const invalidStatus = await request('/api/recipes', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        recipeName: 'Invalid status',
        originalVideoKey: 'test-videos/invalid.mp4',
        status: 'processing',
      }),
    })
    assert.equal(invalidStatus.response.status, 400)
    assert.equal(invalidStatus.body.error.code, 'VALIDATION_ERROR')

    const created = await request('/api/recipes', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        recipeName: 'Test recipe',
        originalVideoKey: 'test-videos/recipe.mp4',
        language: 'hi',
        transcript: 'Add the grated carrots to the pan.',
        ingredients: [{ name: 'Carrots', amount: '2 medium' }],
        steps: [{
          order: 1,
          instruction: 'Grate the carrots.',
          timestampSeconds: 12,
          visualCheckpoint: 'Carrots should be finely grated.',
        }],
        cookingImages: [{
          url: 'https://example.test/frame.jpg',
          timestampSeconds: 12,
          description: 'Grated carrots',
        }],
        traditionalExpressions: [{
          term: 'slow cook',
          explanation: 'Cook gently over low heat.',
          timestampSeconds: 20,
        }],
      }),
    })
    assert.equal(created.response.status, 201)
    assert.equal(created.body.success, true)
    assert.equal(created.body.data.status, 'uploaded')
    assert.ok(created.body.data.createdAt)
    assert.ok(created.body.data.updatedAt)
    const recipeId = created.body.data._id

    const listed = await request('/api/recipes')
    assert.equal(listed.response.status, 200)
    assert.equal(listed.body.data.length, 1)

    const retrieved = await request(`/api/recipes/${recipeId}`)
    assert.equal(retrieved.response.status, 200)
    assert.equal(retrieved.body.data.recipeName, 'Test recipe')
    assert.equal(retrieved.body.data.ingredients[0].name, 'Carrots')

    const invalidId = await request('/api/recipes/not-an-object-id')
    assert.equal(invalidId.response.status, 400)
    assert.equal(invalidId.body.error.code, 'INVALID_RECIPE_ID')

    const missingId = new mongoose.Types.ObjectId().toString()
    const missingRecipe = await request(`/api/recipes/${missingId}`)
    assert.equal(missingRecipe.response.status, 404)
    assert.equal(missingRecipe.body.error.code, 'RECIPE_NOT_FOUND')

    const deleted = await request(`/api/recipes/${recipeId}`, { method: 'DELETE' })
    assert.equal(deleted.response.status, 200)
    assert.equal(deleted.body.data.id, recipeId)

    const missingAfterDelete = await request(`/api/recipes/${recipeId}`)
    assert.equal(missingAfterDelete.response.status, 404)

    await Recipe.deleteMany({})
    await mongoose.disconnect()
    process.env.MONGODB_URI = 'mongodb://127.0.0.1:1/andaaz_se_test'
    await assert.rejects(connectDatabase())

    const unavailableHealth = await request('/api/health')
    assert.equal(unavailableHealth.response.status, 503)
    assert.equal(unavailableHealth.body.status, 'degraded')
    assert.equal(unavailableHealth.body.database.connected, false)

    const unavailableRecipes = await request('/api/recipes')
    assert.equal(unavailableRecipes.response.status, 503)
    assert.equal(unavailableRecipes.body.error.code, 'DATABASE_UNAVAILABLE')
  } finally {
    if (mongoose.connection.readyState === 1) {
      await Recipe.deleteMany({})
    }

    await mongoose.disconnect()
    server.close()
    await once(server, 'close')
  }
})
