import { type Response, type Request } from "express";
import { chatsRepository, messagesRepository } from "../repository.js";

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

export const getRecentChatsHandler = async (req: Request, res: Response): Promise<void> => {
    const user_info = req.userSession!;

    let chats = await chatsRepository.getRecentChats(user_info.user_id!);
    chats = chats.filter(c => c.target);

    res.status(200).json({
        status: 'success',
        data: chats
    });
}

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

export const sendImageHandler = async (req: Request, res: Response) => {
    let userSession = req.userSession!;
    let { chat_id } = req.body;

    try {
        let file_path = './' + req.file?.path;

        let message = await messagesRepository.createMessage({
            chat_id: chat_id,
            user_id: userSession.user_id!,
            message_content: '',
            message_type: "image",
        });
        
        await messagesRepository.uploadImage(message._id!, file_path);
        message = await messagesRepository.getById(message._id!);

        res.setHeader('Access-Control-Allow-Origin', '*');
        res.status(200).json({ status: 'success', message: 'Uploaded successfuly!', data: message });
    } catch (error) {
        console.log({ error })
        res.status(200).json({ status: "error", error, message: "Something went wrong!" });
    }
}
