import {
    acceptFriendRequestHandler,
    addFriendHandler,
    getCurrentUserHandler,
    getUserProfileHandler,
    getFriendRequestsHandler,
    getFriendsHandler,
    getUserChatsHandler,
    peopleMayKnowHandler,
    removeFriendHandler,
    rejectFriendRequestHandler,
    updateUserHandler
} from '../../../handlers/userHandlers.js';

import { Router } from "express";
import { authMiddleware } from "../../../middlewares/authMiddlewares.js";

const app = Router();

app.use('/', authMiddleware);
app.get("/", getCurrentUserHandler);
app.post("/accept", acceptFriendRequestHandler);
app.get("/chats", getUserChatsHandler);
app.get("/friend_requests", getFriendRequestsHandler);
app.get("/friends", getFriendsHandler);
app.post("/invite", addFriendHandler);
app.post("/remove_friend", removeFriendHandler);
app.post("/reject", rejectFriendRequestHandler);
app.post("/update", updateUserHandler);
app.get("/people_may_know", peopleMayKnowHandler);
app.get("/:user_id", getUserProfileHandler);

export default app;
