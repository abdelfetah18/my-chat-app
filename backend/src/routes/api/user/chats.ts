import { type Response, type Request } from "express";
import { chatsRepository } from "../../../repository.js";

export const getUserChatsHandler = async (req: Request, res: Response): Promise<void> => {
    let userSession: UserSession = req.userSession!;
    let chats = await chatsRepository.getRecentChats(userSession.user_id!);

    res.status(200).json({
        status: 'success',
        data: chats
    });
}