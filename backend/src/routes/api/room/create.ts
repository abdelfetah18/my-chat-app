import { type Response, type Request } from "express";
import { chatMembersRepository, chatsRepository, roomMembersRepository, roomsRepository } from "../../../repository.js";

export const createRoomHandler = async (req: Request, res: Response): Promise<void> => {
    const userSession: UserSession = req.userSession!;
    let room = req.body.room;

    const roomDoc = await roomsRepository.createRoom(room, userSession.user_id!);
    const chat = await chatsRepository.createChat();

    room = await roomsRepository.updateRoom(roomDoc._id!, { chat: { _type: "reference", _ref: chat._id! }, name: roomDoc.name, bio: roomDoc.bio, is_public: roomDoc.is_public });
    await roomMembersRepository.addMember(roomDoc._id!, userSession.user_id!, "admin");
    await chatMembersRepository.addChatMember(chat._id!, userSession.user_id!);

    res.status(200).json({ status: 'success', message: 'room created successfuly!', data: room });
}