import { createRoomHandler, createRoomInviteHandler, deleteRoomHandler, exploreRoomsHandler, getRoomByIdHandler, getRoomInvitesHandler, getRoomMemebersHandler, joinRoomByInviteHandler, joinRoomHandler, leaveRoomHandler, revokeRoomInviteHandler, updateRoomHandler, uploadRoomCoverImageHandler, uploadRoomProfileImageHandler } from '../../../handlers/roomHandlers.js';
import { authMiddleware } from '../../../middlewares/authMiddlewares.js';
import { Router } from 'express';
import multer from "multer";

const app = Router();

let upload_room_image = multer({ dest: './uploads/profile_images' });
let upload_room_cover_image = multer({ dest: './uploads/cover_images' });

app.use('/', authMiddleware);
app.post('/upload_profile_image', upload_room_image.single('profile_image'), uploadRoomProfileImageHandler);
app.post('/upload_cover_image', upload_room_cover_image.single('cover_image'), uploadRoomCoverImageHandler);
app.get('/explore', exploreRoomsHandler);
app.post('/create', createRoomHandler);
app.post('/update', updateRoomHandler);
app.post('/delete', deleteRoomHandler);
app.post('/join', joinRoomHandler)
app.post('/join-invite', joinRoomByInviteHandler);
app.get('/:room_id/invites', getRoomInvitesHandler);
app.delete('/:room_id/invites/:invite_id', revokeRoomInviteHandler);
app.post('/:room_id/invite', createRoomInviteHandler);
app.post('/leave', leaveRoomHandler);
app.get('/:room_id/members', getRoomMemebersHandler);
app.get('/:room_id', getRoomByIdHandler);

export default app;
