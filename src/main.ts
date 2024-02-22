import "module-alias/register";
import express from "express";
import { ApolloServer } from "@apollo/server";
import dotenv from "dotenv";
import { loadFiles } from "@graphql-tools/load-files";
import { ExpressServer } from "./common/express/ExpressServer";

const port = process.env.PORT || 8001;

const expressServer = new ExpressServer(port);
expressServer.startServer();
