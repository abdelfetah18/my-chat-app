import userRouter from './user/index.js';
import roomRouter from './room/index.js';
import chatRouter from './chat/index.js';
import assetRouter from './asset/index.js';

import { Router } from 'express';
import { getUserRoomsHandler } from '../../handlers/userHandlers.js';
import { signInHandler, signUpHandler } from '../../handlers/authHandlers.js';
import { authMiddleware } from '../../middlewares/authMiddlewares.js';

const app = Router();

app.post('/sign_in', signInHandler);
app.post('/sign_up', signUpHandler);
app.get('/rooms', authMiddleware, getUserRoomsHandler);
app.use('/user', userRouter);
app.use('/room', roomRouter);
app.use('/chat', chatRouter);
app.use('/asset', assetRouter);

export default app;