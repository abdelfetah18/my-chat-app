import { env } from "./env.js";
import express from 'express';

const port = env.PORT ? parseInt(env.PORT, 10) : 3000;
const dev = env.NODE_ENV !== 'production';

import cookieParser from 'cookie-parser';
import routes from './routes/index.js';
import { WSServer } from './websocket/WSServer.js';

console.log("#", dev ? "Running on devlopement" : "Running on production");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use('/', routes);

const server = app.listen(port, () => {
    console.log(`> Ready on http://127.0.0.1:${port}`);
});

const wsServer = new WSServer({ server }, () => console.log(`> Websocket server Ready on ws://127.0.0.1:${port}`));
wsServer.on("connection", wsServer.handleConnection);