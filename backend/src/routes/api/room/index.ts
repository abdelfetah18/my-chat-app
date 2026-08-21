import { createRoomHandler } from './create.js';
import { deleteRoomHandler } from './delete.js';
import { exploreRoomsHandler } from './explore.js';
import { joinRoomHandler } from './join.js';
import { leaveRoomHandler } from './leave.js';
import { getRoomMemebersHandler } from './members.js';
import { getRoomByIdHandler } from './room_by_id.js';
import route_protection from './route_protection.js';
import { updateRoomHandler } from './update.js';
import upload_cover_image from './upload_cover_image.js'
import upload_profile_image from './upload_profile_image.js';
import { Router } from 'express';
import multer from "multer";

const app = Router();

let upload_room_image = multer({ dest: './uploads/profile_images' });
let upload_room_cover_image = multer({ dest: './uploads/cover_images' });

app.use('/', route_protection);
app.post('/upload_profile_image', upload_room_image.single('profile_image'), upload_profile_image);
app.post('/upload_cover_image', upload_room_cover_image.single('cover_image'), upload_cover_image);
app.get('/explore', exploreRoomsHandler);
app.post('/create', createRoomHandler);
app.post('/update', updateRoomHandler);
app.post('/delete', deleteRoomHandler);
app.post('/join', joinRoomHandler)
app.post('/leave', leaveRoomHandler);
app.get('/:room_id/members', getRoomMemebersHandler);
app.get('/:room_id', getRoomByIdHandler);

export default app;