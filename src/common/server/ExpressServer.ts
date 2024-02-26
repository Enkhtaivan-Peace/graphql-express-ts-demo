import express, { Express } from 'express'
import http, { Server as HttpServer } from 'http'
import { start } from './core'
// import { cache } from '../cache/redis'
import file from '../file/file'
import logger from '../logger/morgan'
import globalCors from '../cors/cors'
import request from '../request/request'
import cookie from '../cookie/cookie'
import securities from '../security/security'
import { categoryRoutes } from '../../entities/category/category.routes'
import { courseRoutes } from '../../entities/course/course.routes'
import { userRoutes } from '../../entities/user/user.routes'
import { adminRoutes } from '../../entities/admin/admin.routes'
import { error } from '../error/error'
import { todoRoutes } from '../../entities/todo/todo.routes'
import { ApolloServer } from '@apollo/server'
import { loadFiles } from '@graphql-tools/load-files'
import { resolvers } from '../../graphql/resolvers'
// import { ApolloServerPluginDrainHttpServer } from "@apollo/server/dist/esm/plugin/drainHttpServer";
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer'
import { expressMiddleware } from '@apollo/server/express4'
// import { graphQLRoutes } from "../../graphql/graphQlRoutes";
interface MyContext {
  token?: string;
}

const port = process.env.PORT || 8001

export class ExpressServer {
    private app: Express | undefined
    private httpServer: HttpServer | undefined
    private apolloServer: ApolloServer | undefined

    public getHttpServer(): HttpServer {
        return this.httpServer!
    }
    public getExppressServer(): Express {
        return this.app!
    }

    public async startServer(): Promise<void> {
        void start(this.httpServer!, port)
    }

    public async initApolloServer() {
        this.app = express()
        const httpServer = http.createServer(this.app)
        const server = new ApolloServer<MyContext>({
            typeDefs: await loadFiles('src/**/*.graphql'),
            resolvers: resolvers,
            plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
        })
        await server.start()
    this.app!.use(
        '/graphql',
        //   cors<cors.CorsRequest>(),
        express.json(),
        expressMiddleware(server)
    )

    await new Promise<void>((resolve) => httpServer.listen({ port }, resolve))
    console.log('🚀 Rest Server ready at http://localhost:' + port + '/api/v1')
    console.log(
        '🚀 GraphQl server ready at http://localhost:' + port + '/graphql'
    )
    }

    public middlewares() {
    // cache()
        file(this.app!, express)
        logger(this.app!)
        globalCors(this.app!)
        request(this.app!)
        cookie(this.app!)
        securities(this.app!)
    }

    public allApis() {
        todoRoutes(this.app!)
        categoryRoutes(this.app!)
        courseRoutes(this.app!)
        userRoutes(this.app!)
        adminRoutes(this.app!)
    // graphQLRoutes(this.app, this.httpServer);
    }

    public errorHandlers() {
    //errors
    // apis - ийн дараа error middleware - ийг тавьж өгөх хэрэгтэй
        error(this.app!)
    }
}
