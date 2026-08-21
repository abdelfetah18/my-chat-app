import { type Response, type Request } from "express";
import { chatsRepository } from "../../../repository.js";

export const getChatByIdHandler = async (req: Request, res: Response): Promise<void> => {
    const userSession = req.userSession!;

    const chatId = req.params["chat_id"] as string;
    const offset = req.query["offset"] as string;

    let chat = await chatsRepository.getById(chatId, parseInt(offset), userSession.user_id!);
    if (!chat) {
        res.status(200).json({ status: 'error', message: 'Chat does not exist' });
    }

    res.status(200).json({
        status: 'success',
        message: 'your chat list!',
        data: chat
    });
}