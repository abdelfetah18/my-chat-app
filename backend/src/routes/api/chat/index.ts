import { Router } from 'express';
import { getChatByIdHandler, getRecentChatsHandler, searchChatsHandler } from '../../../handlers/chatHandlers.js';
import { authMiddleware } from '../../../middlewares/authMiddlewares.js';

const app = Router();

app.use('/', authMiddleware);
app.get('/recent', getRecentChatsHandler);
app.get('/search', searchChatsHandler);
app.get('/:chat_id', getChatByIdHandler);

export default app;