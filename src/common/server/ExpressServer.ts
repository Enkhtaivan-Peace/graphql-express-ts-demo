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
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default'
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer'
import { expressMiddleware as apolloExpressMiddleware } from '@apollo/server/express4'

// import { graphQLRoutes } from "../../graphql/graphQlRoutes";

export class ExpressServer {
    private app: Express
    private httpServer: HttpServer
    private port: number | string
    private apolloServer: ApolloServer | undefined
    constructor(port: number | string) {
        this.app = express()
        this.httpServer = http.createServer(this.app!)
        this.port = port
        this.middlewares()
        this.allApis()
        this.errorHandlers()
    }

    public getHttpServer(): HttpServer {
        return this.httpServer
    }
    public getExppressServer(): Express {
        return this.app
    }

    public async startServer(): Promise<void> {
        void start(this.httpServer, this.port)
    }

    public async initApolloServer() {
        const instance = new ApolloServer({
            typeDefs: await loadFiles('src/**/*.graphql'),
            resolvers: resolvers,
            plugins: [
                ApolloServerPluginLandingPageLocalDefault(),
                ApolloServerPluginDrainHttpServer({ httpServer: this.httpServer }),
            ],
        })
        this.apolloServer = instance
        await instance.start()
        this.app.use('/graphql', apolloExpressMiddleware(instance))
    }

    public middlewares() {
    // cache()
        file(this.app, express)
        logger(this.app)
        globalCors(this.app)
        request(this.app)
        cookie(this.app)
        securities(this.app)
    }

    public allApis() {
        todoRoutes(this.app)
        categoryRoutes(this.app)
        courseRoutes(this.app)
        userRoutes(this.app)
        adminRoutes(this.app)
    // graphQLRoutes(this.app, this.httpServer);
    }

    public errorHandlers() {
    //errors
    // apis - ийн дараа error middleware - ийг тавьж өгөх хэрэгтэй
        error(this.app)
    }
}
