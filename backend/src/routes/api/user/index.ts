import { Router } from "express";
import multer from 'multer';
import { acceptFriendRequestHandler, addFriendHandler, getCurrentUserHandler, getFriendRequestsHandler, getFriendsHandler, getUserChatsHandler, peopleMayKnowHandler, rejectFriendRequestHandler, updateUserHandler, uploadUserCoverImageHandler, uploadUserProfileImageHandler, } from '../../../handlers/userHandlers.js';
import { authMiddleware } from "../../../middlewares/authMiddlewares.js";

const app = Router();

let profile_image = multer({ dest: './uploads/profile_images' });
let cover_image = multer({ dest: './uploads/cover_images' });

app.use('/', authMiddleware);
app.get("/", getCurrentUserHandler);
app.post("/upload_profile_image", profile_image.single('profile_image'), uploadUserProfileImageHandler);
app.post("/upload_cover_image", cover_image.single('cover_image'), uploadUserCoverImageHandler);
app.post("/accept", acceptFriendRequestHandler);
app.get("/chats", getUserChatsHandler);
app.get("/friend_requests", getFriendRequestsHandler);
app.get("/friends", getFriendsHandler);
app.post("/invite", addFriendHandler);
app.post("/reject", rejectFriendRequestHandler);
app.post("/update", updateUserHandler);
app.get("/people_may_know", peopleMayKnowHandler);

export default app;
