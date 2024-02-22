// import "module-alias/register";
import { ExpressServer } from './common/server/ExpressServer'
import { graphQLServer } from './graphql/graphQlRoutes'

const port = process.env.PORT || 8001

const expressServer = new ExpressServer(port)
expressServer.startServer()

graphQLServer(expressServer.getExppressServer(), expressServer.getHttpServer())
