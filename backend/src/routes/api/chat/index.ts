import route_protection from './route_protection.js';
import { Router } from 'express';
import send_image from './send_image.js';
import multer from 'multer';
import { getChatByIdHandler } from './chat_by_id.js';
import { getRecentChatsHandler } from './recent.js';
import { searchChatsHandler } from './search.js';

const app = Router();

let image = multer({ dest: './uploads/images' });

app.use('/', route_protection);
app.post("/send_image", image.single('image'), send_image);
app.get('/recent', getRecentChatsHandler);
app.get('/search', searchChatsHandler);
app.get('/:chat_id', getChatByIdHandler);

export default app;