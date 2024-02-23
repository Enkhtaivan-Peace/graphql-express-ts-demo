import { ExpressServer } from './common/server/ExpressServer'
const port = process.env.PORT || 4000

async function main() {
    const expressServer = new ExpressServer(port)
    await expressServer.initApolloServer()
    await expressServer.startServer()
}

main()
// graphQLServer(expressServer.getExppressServer(), expressServer.getHttpServer())
