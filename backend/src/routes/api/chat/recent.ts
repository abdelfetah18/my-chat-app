import { type Request, type Response } from "express";
import { chatsRepository } from "../../../repository.js";

export const getRecentChatsHandler = async (req: Request, res: Response): Promise<void> => {
    const user_info = req.userSession!;

    let chats = await chatsRepository.getRecentChats(user_info.user_id!);
    chats = chats.filter(c => c.target);

    res.status(200).json({
        status: 'success',
        data: chats
    });
}