const mongoose = require('mongoose')

const connectionStates = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
}

function getDatabaseStatus() {
  const readyState = mongoose.connection.readyState

  return {
    status: connectionStates[readyState] || 'unknown',
    connected: readyState === 1,
  }
}

async function connectDatabase() {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error('MONGODB_URI is not configured')
  }

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
    bufferCommands: false,
  })
  console.log('Connected to MongoDB')

  return mongoose.connection
}

module.exports = { connectDatabase, getDatabaseStatus }
