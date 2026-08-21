import { type Response, type Request } from "express";
import { chatMembersRepository, roomMembersRepository, roomsRepository } from "../../../repository.js";

export const joinRoomHandler = async (req: Request, res: Response): Promise<void> => {
    const userSession = req.userSession!;
    const roomId = req.body.room_id as string;

    let room = await roomsRepository.getRoom(roomId)
    if (room == null) {
        res.status(200).json({ status: 'error', message: 'Room not found' });
        return;
    }

    let chat_member = await chatMembersRepository.addChatMember((room.chat as Chat)._id!, userSession.user_id!);
    let member = await roomMembersRepository.addMember(roomId, userSession.user_id!, "member");

    res.status(200).json({ status: 'success', message: 'Request sent successfuly', data: { room, member, chat_member } });
}