import { Express } from 'express'
import { ApolloServer } from '@apollo/server'
import { expressMiddleware as apolloExpressMiddleware } from '@apollo/server/express4'
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer'
import { Server as HttpServer } from 'http'
import { loadFiles } from '@graphql-tools/load-files'
import { resolvers } from './resolvers'

export async function graphQLServer(app: Express, httpServer: HttpServer) {
    const apolloServer = new ApolloServer({
        typeDefs: await loadFiles('src/**/*.graphql'),
        resolvers: resolvers,
        plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
    })
    await apolloServer.start()
    app.use(apolloExpressMiddleware(apolloServer))
}
