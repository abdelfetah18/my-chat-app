import api from './api/index.js';
import rooms from './rooms/index.js';
import chat from './chat/index.js';
import route_protection from './route_protection.js';
import user from './user/index.js';
import { Router } from "express";

const app = Router();

app.use('/api/v1', api);
app.use('/rooms', rooms);
app.use('/chat', chat);
app.use('/user', user);
app.use('/', route_protection);

export default app;