import { routeProtectionHandle } from './route_protection.js';
import { Router } from "express";

const app = Router();
import multer from 'multer';

import upload_profile_image from './upload_profile_image.js';
import upload_cover_image from './upload_cover_image.js';
import { acceptFriendRequestHandler } from './accept.js';
import { getUserChatsHandler } from './chats.js';
import { getFriendRequestsHandler } from './friend_requests.js';
import { getFriendsHandler } from './friends.js';
import { addFriendHandler } from './invite.js';
import { peopleMayKnowHandler } from './people_may_know.js';
import { rejectFriendRequestHandler } from './reject.js';
import { updaetUserHandler } from './update.js';
import { getCurrentUserHandler } from './user.js';

let profile_image = multer({ dest: './uploads/profile_images' });
let cover_image = multer({ dest: './uploads/cover_images' });

app.use('/', routeProtectionHandle);

app.get("/", getCurrentUserHandler);
app.post("/upload_profile_image", profile_image.single('profile_image'), upload_profile_image);
app.post("/upload_cover_image", cover_image.single('cover_image'), upload_cover_image);
app.post("/accept", acceptFriendRequestHandler);
app.get("/chats", getUserChatsHandler);
app.get("/friend_requests", getFriendRequestsHandler);
app.get("/friends", getFriendsHandler);
app.post("/invite", addFriendHandler);
app.post("/reject", rejectFriendRequestHandler);
app.post("/update", updaetUserHandler);
app.get("/people_may_know", peopleMayKnowHandler);


export default app;