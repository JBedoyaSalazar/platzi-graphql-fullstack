import app from './app.js'
import server from './server/apollo.js'
import http from 'node:http'
import { expressMiddleware } from '@as-integrations/express5'

const PORT = process.env.PORT || 3000

const httpServer = http.createServer(app)
await server.start()

app.use('/graphql',expressMiddleware(server, {
  context: async ({req, res}) => ({
    req,
    res
  })
}))

httpServer.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
