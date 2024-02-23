import { ExpressServer } from './common/server/ExpressServer'

async function main() {
    const expressServer = new ExpressServer()
    await expressServer.initApolloServer()
    expressServer.middlewares()
    expressServer.allApis()
    expressServer.errorHandlers()
    // await expressServer.startServer()
}

main()
// graphQLServer(expressServer.getExppressServer(), expressServer.getHttpServer())
