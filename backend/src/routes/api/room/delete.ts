import { type Response, type Request } from "express";
import { chatMembersRepository, chatsRepository, roomMembersRepository, roomsRepository } from "../../../repository.js";

export const deleteRoomHandler = async (req: Request, res: Response): Promise<void> => {
    const userSession: UserSession = req.userSession!;
    const roomId = req.body.room_id as string;

    let room = await roomsRepository.getRoom(roomId);
    if (room == null) {
        res.status(200).json({ status: 'error', message: 'Room not found' });
        return;
    }

    if ((room.admin as User)._id != userSession.user_id) {
        res.status(200).json({ status: 'error', message: 'You are not the admin' });
        return;
    }

    let chat: Chat = room.chat as Chat;

    // Delete room members
    await roomMembersRepository.deleteRoomMembers(roomId);

    // Delete chat messages
    await chatsRepository.deleteMessages(chat._id!);

    // Delete chat members
    await chatMembersRepository.deleteMembers(chat._id!);

    // Delete room
    await roomsRepository.deleteRoom(roomId);

    // Delete chat
    await chatsRepository.deleteChat(chat._id!);

    res.status(200).json({ status: 'success', message: 'Room deleted successfuly' });
}