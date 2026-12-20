const mongoose = require('mongoose')

const { Schema } = mongoose

const processingStatuses = [
  'uploaded',
  'extracting_audio',
  'transcribing',
  'extracting_frames',
  'analysing_video',
  'generating_recipe',
  'completed',
  'failed',
]

const ingredientSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  amount: { type: String, trim: true, maxlength: 80, default: '' },
  notes: { type: String, trim: true, maxlength: 300, default: '' },
}, { _id: false })

const stepSchema = new Schema({
  order: { type: Number, required: true, min: 1 },
  instruction: { type: String, required: true, trim: true, maxlength: 2000 },
  timestampSeconds: { type: Number, min: 0 },
  visualCheckpoint: { type: String, trim: true, maxlength: 500, default: '' },
}, { _id: false })

const cookingImageSchema = new Schema({
  url: { type: String, required: true, trim: true, maxlength: 2048 },
  timestampSeconds: { type: Number, min: 0 },
  description: { type: String, trim: true, maxlength: 500, default: '' },
}, { _id: false })

const traditionalExpressionSchema = new Schema({
  term: { type: String, required: true, trim: true, maxlength: 120 },
  explanation: { type: String, required: true, trim: true, maxlength: 1000 },
  timestampSeconds: { type: Number, min: 0 },
}, { _id: false })

const recipeSchema = new Schema({
  recipeName: {
    type: String,
    required: true,
    trim: true,
    minlength: 1,
    maxlength: 200,
  },
  originalVideoKey: {
    type: String,
    required: true,
    trim: true,
    minlength: 1,
    maxlength: 1024,
  },
  language: { type: String, trim: true, maxlength: 32, default: 'und' },
  status: { type: String, enum: processingStatuses, default: 'uploaded' },
  transcript: { type: String, trim: true, maxlength: 100000, default: '' },
  ingredients: { type: [ingredientSchema], default: [] },
  steps: { type: [stepSchema], default: [] },
  cookingImages: { type: [cookingImageSchema], default: [] },
  traditionalExpressions: { type: [traditionalExpressionSchema], default: [] },
}, {
  timestamps: true,
  bufferCommands: false,
})

module.exports = mongoose.model('Recipe', recipeSchema)
