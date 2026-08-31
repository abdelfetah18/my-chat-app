import { Router } from 'express';
import multer from 'multer';
import { getChatByIdHandler, getRecentChatsHandler, searchChatsHandler, sendImageHandler } from '../../../handlers/chatHandlers.js';
import { authMiddleware } from '../../../middlewares/authMiddlewares.js';

const app = Router();

let image = multer({ dest: './uploads/images' });

app.use('/', authMiddleware);
app.post("/send_image", image.single('image'), sendImageHandler);
app.get('/recent', getRecentChatsHandler);
app.get('/search', searchChatsHandler);
app.get('/:chat_id', getChatByIdHandler);

export default app;