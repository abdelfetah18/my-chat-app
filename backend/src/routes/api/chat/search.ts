import { type Request, type Response } from "express";
import { chatsRepository } from "../../../repository.js";

export const searchChatsHandler = async (req: Request, res: Response): Promise<void> => {
    let user_info = req.userSession!;
    let query = req.query.q as string;

    let chats = await chatsRepository.getChatsByName(query, user_info.user_id!);
    chats = chats.filter(c => c.target);

    res.status(200).json({
        status: 'success',
        message: 'your chat list!',
        data: chats
    });
}