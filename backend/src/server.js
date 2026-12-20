require('dotenv').config()

const app = require('./app')
const { connectDatabase } = require('./config/database')

function startServer() {
  const port = process.env.PORT ? Number(process.env.PORT) : 3000

  const server = app.listen(port, () => {
    const address = server.address()
    const listeningPort = typeof address === 'object' && address ? address.port : port
    console.log(`ANDAAZ SE backend listening on port ${listeningPort}`)
  })

  connectDatabase().catch((error) => {
    console.error(`MongoDB connection failed: ${error.message}`)
  })

  return server
}

if (require.main === module) {
  startServer()
}

module.exports = startServer
