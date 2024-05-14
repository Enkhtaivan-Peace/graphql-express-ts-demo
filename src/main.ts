import { ExpressServer } from './common/server/ExpressServer';

(async () => {
    const expressServer = new ExpressServer()
    await expressServer.initApolloServer()
    expressServer.middlewares()
    expressServer.allApis()
    expressServer.errorHandlers()
})()
