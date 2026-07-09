import { ApolloServer } from "@apollo/server"

import typeDefs from "../graphql/schema.js"
import resolvers from "../graphql/resolvers.js"

const server = new ApolloServer({
  typeDefs,
  resolvers
})

export default server
