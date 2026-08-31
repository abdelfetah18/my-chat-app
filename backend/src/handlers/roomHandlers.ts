import { type Response, type Request } from "express";
import { chatMembersRepository, chatsRepository, roomMembersRepository, roomsRepository } from "../repository.js";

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


export const exploreRoomsHandler = async (req: Request, res: Response): Promise<void> => {
    const userSession = req.userSession!;
    const rooms = await roomsRepository.getExploreRooms(userSession.user_id!);

    res.status(200).json({ status: 'success', data: rooms });
}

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

export const getRoomMemebersHandler = async (req: Request, res: Response): Promise<void> => {
    const roomId = req.params.room_id as string;

    let roomMembers = await roomMembersRepository.getMembersByRoomId(roomId);
    if (!roomMembers) {
        res.status(200).json({ status: 'error', message: 'Room does not exist' });
    }

    res.status(200).json({
        status: 'success',
        data: roomMembers,
    });
}

export const getRoomByIdHandler = async (req: Request, res: Response): Promise<void> => {
    const roomId = req.params.room_id as string;

    let room = await roomsRepository.getRoom(roomId);
    if (!room) {
        res.status(200).json({ status: 'error', message: 'Room does not exist' });
    }

    res.status(200).json({
        status: 'success',
        data: room,
    });
}

export const updateRoomHandler = async (req: Request, res: Response): Promise<void> => {
    let _room: Room = req.body;

    let room = await roomsRepository.updateRoom(_room._id!, { name: _room.name, bio: _room.bio, is_public: _room.is_public });

    res.status(200).json({ status: 'success', message: 'user info updated successfuly!', data: room });
}


export const uploadRoomProfileImageHandler = async (req: Request, res: Response) => {
    let { room_id } = req.body;

    try {
        let file_path = './' + req.file?.path;

        let asset = await roomsRepository.uploadProfileImage(room_id, file_path);

        res.setHeader('Access-Control-Allow-Origin', '*');
        res.status(200).json({ status: 'success', message: 'Uploaded successfuly!', data: asset });
    } catch (error) {
        console.log({ error })
        res.status(200).json({ status: "error", error, message: "Something went wrong!" });
    }
}

export const uploadRoomCoverImageHandler = async (req: Request, res: Response) => {
    let { room_id } = req.body;

    try {
        let file_path = './' + req.file?.path;

        let asset = await roomsRepository.uploadCoverImage(room_id, file_path);

        res.setHeader('Access-Control-Allow-Origin', '*');
        res.status(200).json({ status: 'success', message: 'Uploaded successfuly!', data: asset });
    } catch (error) {
        console.log({ error })
        res.status(200).json({ status: "error", error, message: "Something went wrong!" });
    }
}