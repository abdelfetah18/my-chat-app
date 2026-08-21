import route_protection from './route_protection.js';
import user from './user/index.js';
import room from './room/index.js';
import chat from './chat/index.js';
import { Router } from 'express';
import { getRoomsHandler } from './rooms.js';
import { signInHandler } from './sign_in.js';
import { signUpHandler } from './sign_up.js';

const app = Router();

app.use('/', route_protection);
app.get('/rooms', getRoomsHandler);
app.post('/sign_in', signInHandler);
app.post('/sign_up', signUpHandler);
app.use('/user', user);
app.use('/room', room);
app.use('/chat', chat);

export default app;