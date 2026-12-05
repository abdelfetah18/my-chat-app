import { env } from "./env.js";
import express from 'express';

const port = env.PORT ? parseInt(env.PORT, 10) : 3000;
const dev = env.NODE_ENV !== 'production';

import cookieParser from 'cookie-parser';
import routes from './routes/index.js';
import { createWebSocketStream, WebSocketServer } from "ws";
import { Aedes } from "aedes";
import { authenticateHandler, authorizeForwardHandler, authorizePublishHandler, authorizeSubscribeHandler } from "./handlers/mqttHandlers.js";

console.log("#", dev ? "Running on devlopement" : "Running on production");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use('/', routes);

const aedes = await Aedes.createBroker({
    authenticate: authenticateHandler,
    authorizeSubscribe: authorizeSubscribeHandler,
    authorizePublish: authorizePublishHandler,
    authorizeForward: authorizeForwardHandler,
});

aedes.on('connectionError', (client, error) => {
    console.error('Aedes error:', error);
});

aedes.on('clientError', (client, error) => {
    console.error('Aedes client error:', error);
});

const server = app.listen(port, () => {
    console.log(`> Ready on http://127.0.0.1:${port}`);
});

const ws = new WebSocketServer({
    server,
    path: "/ws"
});

ws.on('error', console.error);
ws.on("connection", (socket, request) => {
    socket.on("error", (err) => console.error("client error:", err));
    aedes.handle(createWebSocketStream(socket), request);
});
