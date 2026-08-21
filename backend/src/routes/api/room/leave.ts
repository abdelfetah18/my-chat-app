import { type Response, type Request } from "express";
import { chatMembersRepository, roomMembersRepository, roomsRepository } from "../../../repository.js";

export const leaveRoomHandler = async (req: Request, res: Response): Promise<void> => {
    const userSession = req.userSession!;
    const roomId = req.body.room_id as string;

    let room = await roomsRepository.getRoom(roomId)
    if (room == null) {
        res.status(200).json({ status: 'error', message: 'Room not found' });
        return;
    }

    let chat_member = await chatMembersRepository.removeChatMember((room.chat as Chat)._id!, userSession.user_id!);
    let member = await roomMembersRepository.removeMember(roomId, userSession.user_id!);

    res.status(200).json({ status: 'success', message: 'Leave success', data: { room, member, chat_member } });
}